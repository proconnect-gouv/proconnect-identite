//

import { FRANCECONNECT_CITIZENS } from "#src/api/data/franceconnect";
import { zValidator } from "@hono/zod-validator";
import {
  FranceConnectUserInfoResponseSchema,
  type FranceConnectUserInfoResponse,
} from "@proconnect-gouv/proconnect.identite/types";
import { Hono } from "hono";
import { CompactSign, generateKeyPair } from "jose";
import { z } from "zod";
import LogoutPage from "./logout.page.js";
import SelectPage from "./select.page.js";
import wellKnown from "./well-known.js";

//

export interface FranceConnectBindings {
  ISSUER: string;
}

//

const CODE_MAP_CAPACITY = 1_000;
const CODE_MAP = new Map<
  string,
  {
    client_id: string;
    nonce: string;
    state: string;
    redirect_uri: string;
    userinfo?: FranceConnectUserInfoResponse;
  }
>();

const SUB_VALUE = "🎭 FranceConnect Sub";
const DEFAULT_USERINFO: FranceConnectUserInfoResponse = {
  birthcountry: "99100",
  birthdate: new Date("2001-01-01"),
  birthplace: "Internet",
  family_name: "Dupont",
  gender: "male",
  given_name: "Jean",
  preferred_username: "Dulac",
  sub: SUB_VALUE,
};

const CodeParamSchema = z.object({
  code: z.string().min(1, "Authorization code is required"),
  grant_type: z.string(),
  redirect_uri: z.string(),
});

const AuthorizationEndpointQueryParams = z.object({
  acr_values: z.literal("eidas1"),
  claims: z.string().optional(),
  client_id: z.string(),
  nonce: z.string().min(22),
  prompt: z.string().default("login"),
  redirect_uri: z.url({ protocol: /^https?$/ }),
  response_type: z.string(),
  scope: z.string(),
  state: z.string().min(22),
});

//

function sameHostUrl(uri: string, request_url: string) {
  const url = new URL(uri);
  return url.host === new URL(request_url).host ? url : null;
}

//

export const TestingOidcFranceConnectRouter = new Hono<{
  Bindings: FranceConnectBindings;
}>()
  .get("/healthz", ({ text }) => text("ok"))
  .get(
    "/api/v2/.well-known/openid-configuration",
    ({ json, env: { ISSUER } }) => json(wellKnown(ISSUER)),
  )
  .get(
    "/api/v2/authorize",
    zValidator("query", AuthorizationEndpointQueryParams),
    async ({ req, redirect, text }) => {
      const { client_id, redirect_uri, state, nonce } = req.valid("query");
      if (!sameHostUrl(redirect_uri, req.url))
        return text("redirect_uri must be on this host", 400);

      const codeValue = crypto.randomUUID();
      CODE_MAP.set(codeValue, { client_id, nonce, redirect_uri, state });
      if (CODE_MAP.size > CODE_MAP_CAPACITY)
        CODE_MAP.delete(CODE_MAP.keys().next().value ?? "");

      return redirect(`../../interaction/${codeValue}/login`);
    },
  )
  .get(
    "/api/v2/session/end",
    zValidator(
      "query",
      z.object({
        id_token_hint: z.string(),
        post_logout_redirect_uri: z.url({ protocol: /^https?$/ }),
        state: z.string(),
      }),
    ),
    ({ req, text }) => {
      const { post_logout_redirect_uri, state } = req.valid("query");

      const redirect_url = sameHostUrl(post_logout_redirect_uri, req.url);
      if (!redirect_url)
        return text("post_logout_redirect_uri must be on this host", 400);
      redirect_url.searchParams.set("state", state);

      const html = new TextEncoder().encode(
        LogoutPage({
          redirect_url: redirect_url.href,
        }),
      );

      const stream = new ReadableStream({
        async start(controller) {
          controller.enqueue(html);
          await new Promise((resolve) => setTimeout(resolve, 1_111));
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Transfer-Encoding": "chunked",
        },
        status: 303,
      });
    },
  )
  .post(
    "/api/v2/token",
    zValidator("form", CodeParamSchema),
    async ({ env: { ISSUER }, json, req }) => {
      const form = req.valid("form");
      const { code } = form;

      const codeObj = CODE_MAP.get(code);
      if (!codeObj?.userinfo || codeObj.redirect_uri !== form.redirect_uri)
        return json({ error: "invalid_grant" }, 400);
      CODE_MAP.delete(code);

      const { client_id, nonce, userinfo } = codeObj;

      const { privateKey } = await generateKeyPair("ES256");

      const id_token = await new CompactSign(
        Buffer.from(
          JSON.stringify({
            iss: ISSUER,
            aud: client_id,
            exp: Math.floor(Date.now() / 1000) + 3600,
            iat: Math.floor(Date.now() / 1000),
            nonce,
            sub: SUB_VALUE,
          }),
        ),
      )
        .setProtectedHeader({
          alg: "ES256",
          typ: "JWT",
        })
        .sign(privateKey);

      return json({
        access_token: Buffer.from(JSON.stringify(userinfo)).toString(
          "base64url",
        ),
        token_type: "bearer",
        expires_in: 3600,
        id_token,
        refresh_token: "==MOCK_FC_REFRESH_TOKEN==",
        scope: Object.keys(DEFAULT_USERINFO).join(" "),
      });
    },
  )
  .get("/api/v2/userinfo", ({ json, req, text }) => {
    const access_token = req
      .header("authorization")
      ?.match(/^Bearer (.+)$/)?.[1];
    if (!access_token) return text("Unauthorized", 401);
    try {
      return json(
        JSON.parse(Buffer.from(access_token, "base64url").toString()),
      );
    } catch {
      return text("Unauthorized", 401);
    }
  })
  .get(
    "/interaction/:code/login",
    zValidator("param", z.object({ code: z.string() })),
    async ({ env: { ISSUER }, html, req, text }) => {
      const { code } = req.valid("param");
      const codeObj = CODE_MAP.get(code);
      if (!codeObj) throw new Error("Invalid authorization code");

      const redirect_to_sp_url = sameHostUrl(codeObj.redirect_uri, req.url);
      if (!redirect_to_sp_url)
        return text("redirect_uri must be on this host", 400);
      redirect_to_sp_url.search = new URLSearchParams({
        error: "access_denied",
        error_description: "User auth aborted",
        iss: ISSUER,
        state: codeObj.state,
      }).toString();
      return html(
        SelectPage({
          citizens: Array.from(FRANCECONNECT_CITIZENS.values()),
          redirect_to_sp_url: redirect_to_sp_url.href,
        }),
      );
    },
  )
  .post(
    "/interaction/:code/login",
    zValidator("param", z.object({ code: z.string() })),
    zValidator("form", FranceConnectUserInfoResponseSchema),
    async ({ env: { ISSUER }, req, redirect, text }) => {
      const { code } = req.valid("param");
      const codeObj = CODE_MAP.get(code);
      if (!codeObj) throw new Error("Invalid authorization code");

      const redirect_url = sameHostUrl(codeObj.redirect_uri, req.url);
      if (!redirect_url) return text("redirect_uri must be on this host", 400);

      CODE_MAP.set(code, {
        ...codeObj,
        userinfo: { ...DEFAULT_USERINFO, ...req.valid("form"), sub: SUB_VALUE },
      });

      redirect_url.search = new URLSearchParams({
        code,
        iss: ISSUER,
        state: codeObj.state,
      }).toString();
      return redirect(redirect_url.href);
    },
  );
