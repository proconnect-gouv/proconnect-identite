//

import { createTestingHandler } from "#src/api";
import { FRANCECONNECT_CITIZENS } from "#src/api/data/franceconnect";
import { FranceConnectUserInfoResponseSchema } from "@proconnect-gouv/proconnect.identite/types";
import { createServer, type Server } from "http";
import type { AddressInfo } from "net";
import { deepEqual, equal, ok } from "node:assert/strict";
import { describe, it } from "node:test";
import { join } from "path";
import { z } from "zod";

//
async function HttpTestingServer() {
  const basePath = "/___";
  const { promise, resolve, reject } = Promise.withResolvers<Server>();
  const server = createServer(
    createTestingHandler(basePath, {
      ISSUER: "oidc.franceconnect.localhost",
      log: console.log,
    }),
  )
    .on("error", reject)
    .listen(0, () => resolve(server));
  await promise;
  const address = server.address() as AddressInfo;

  return {
    origin: `http://localhost:${address.port}`,
    fetch(path: string, init?: RequestInit) {
      return fetch(
        join(`http://localhost:${address.port}`, basePath, path),
        init,
      );
    },
    [Symbol.dispose]: () => {
      server.close();
    },
  };
}

describe("GET /healthz --> 200 OK", async () => {
  using http = await HttpTestingServer();
  const response = await http.fetch("/healthz");
  equal(response.status, 200);
  equal(response.statusText, "OK");
  equal(await response.text(), "ok");
});

//
//#region /api-lannuaire.service-public.fr
//

describe("api-lannuaire.service-public.fr", () => {
  const records_path =
    "/api-lannuaire.service-public.fr/api/explore/v2.1/catalog/datasets/api-lannuaire-administration/records";

  it("GET /api/explore/v2.1/.../records --> 200 OK with the commune mairies", async () => {
    using http = await HttpTestingServer();
    const where = encodeURIComponent(
      'code_insee_commune LIKE "34126" and pivot LIKE "mairie"',
    );
    const response = await http.fetch(`${records_path}?where=${where}`);
    equal(response.status, 200);
    const body = (await response.json()) as {
      total_count: number;
      results: { adresse_courriel: string }[];
    };
    equal(body.total_count, 1);
    equal(body.results[0].adresse_courriel, "contact@mairielamalou.fr");
  });

  it("GET /api/explore/v2.1/.../records --> 200 OK empty for an unknown commune", async () => {
    using http = await HttpTestingServer();
    const where = encodeURIComponent(
      'code_insee_commune LIKE "00000" and pivot LIKE "mairie"',
    );
    const response = await http.fetch(`${records_path}?where=${where}`);
    equal(response.status, 200);
    const body = (await response.json()) as {
      total_count: number;
      results: { adresse_courriel: string }[];
    };
    equal(body.total_count, 0);
    equal(body.results.length, 0);
  });
});

//
//#endregion

//
//#region /entreprise.api.gouv.fr
//

describe("entreprise.api.gouv.fr", () => {
  it("GET /healthz --> 200 OK", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch("/entreprise.api.gouv.fr/healthz");
    equal(response.status, 200);
    equal(response.statusText, "OK");
    equal(await response.text(), "ok");
  });

  it("GET /v3/insee/sirene/etablissements/00000000000000 --> 500 Internal Server Error", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/entreprise.api.gouv.fr/v3/insee/sirene/etablissements/00000000000000",
    );
    equal(response.status, 500);
  });

  it("GET /v3/infogreffe/rcs/unites_legales/213401268/mandataires_sociaux --> 200 OK", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/entreprise.api.gouv.fr/v3/infogreffe/rcs/unites_legales/213401268/mandataires_sociaux",
    );
    equal(response.status, 422);
    const body = (await response.json()) as { errors: any[] };
    ok(Array.isArray(body.errors));
  });

  it("GET /v3/infogreffe/rcs/unites_legales/453340176/mandataires_sociaux --> 200 OK", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/entreprise.api.gouv.fr/v3/infogreffe/rcs/unites_legales/453340176/mandataires_sociaux",
    );
    equal(response.status, 200);
    const body = (await response.json()) as { data: any[] };
    ok(Array.isArray(body.data));
  });

  it("GET /v3/insee/sirene/etablissements/..%2F<path> --> does not read outside fixtures", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/entreprise.api.gouv.fr/v3/insee/sirene/etablissements/..%2F..%2F..%2F..%2F..%2Fpackage",
    );
    ok(!(await response.text()).includes("proconnect.testing"));
  });

  it("GET /v3/infogreffe/rcs/unites_legales/..%2F<path>/mandataires_sociaux --> 422", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/entreprise.api.gouv.fr/v3/infogreffe/rcs/unites_legales/..%2F..%2F..%2F..%2F..%2Fpackage/mandataires_sociaux",
    );
    equal(response.status, 422);
  });
});

//
//#endregion
//

//
//#region /oidc.franceconnect.gouv.fr
//

describe("oidc.franceconnect.gouv.fr", () => {
  it("GET /healthz --> 200 OK", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch("/oidc.franceconnect.gouv.fr/healthz");
    equal(response.status, 200);
    equal(response.statusText, "OK");
    equal(await response.text(), "ok");
  });

  it("POST /api/v2/token with an unknown code --> 400 invalid_grant", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/oidc.franceconnect.gouv.fr/api/v2/token",
      {
        body: new URLSearchParams({
          code: "unknown",
          grant_type: "authorization_code",
          redirect_uri: "http://localhost/callback",
        }),
        method: "POST",
      },
    );
    equal(response.status, 400);
    deepEqual(await response.json(), { error: "invalid_grant" });
  });

  it("POST /api/v2/token with another redirect_uri --> 400 invalid_grant, code kept", async () => {
    using http = await HttpTestingServer();
    const redirect_uri = `${http.origin}/callback`;
    const [citizen] = FRANCECONNECT_CITIZENS.values();
    ok(citizen);
    const authorize = await http.fetch(
      `/oidc.franceconnect.gouv.fr/api/v2/authorize?${new URLSearchParams({
        acr_values: "eidas1",
        client_id: "client",
        nonce: "n".repeat(22),
        redirect_uri,
        response_type: "code",
        scope: "openid",
        state: "s".repeat(22),
      })}`,
      { redirect: "manual" },
    );
    const sign_in = await fetch(
      new URL(authorize.headers.get("location") ?? "", authorize.url),
      {
        body: new URLSearchParams(
          Object.fromEntries(
            Object.entries(citizen.user_info).map(([key, value]) => [
              key,
              String(value),
            ]),
          ),
        ),
        method: "POST",
        redirect: "manual",
      },
    );
    const code =
      new URL(sign_in.headers.get("location") ?? "").searchParams.get("code") ??
      "";
    const token = (redirect_uri: string) =>
      http.fetch("/oidc.franceconnect.gouv.fr/api/v2/token", {
        body: new URLSearchParams({
          code,
          grant_type: "authorization_code",
          redirect_uri,
        }),
        method: "POST",
      });

    const rejected = await token(`${http.origin}/other`);
    const accepted = await token(redirect_uri);
    const { access_token } = z
      .object({ access_token: z.string() })
      .parse(await accepted.json());
    const userinfo = await http.fetch(
      "/oidc.franceconnect.gouv.fr/api/v2/userinfo",
      {
        headers: { authorization: `Bearer ${access_token}` },
      },
    );

    equal(rejected.status, 400);
    deepEqual(await rejected.json(), { error: "invalid_grant" });
    equal(accepted.status, 200);
    deepEqual(
      FranceConnectUserInfoResponseSchema.parse(await userinfo.json()),
      citizen.user_info,
    );
  });

  it("GET /interaction/unknown/login --> 500 Internal Server Error", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/oidc.franceconnect.gouv.fr/interaction/unknown/login",
    );
    equal(response.status, 500);
    equal(await response.text(), "Internal Server Error");
  });

  it("GET /api/v2/.well-known/openid-configuration --> 200 OK", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      "/oidc.franceconnect.gouv.fr/api/v2/.well-known/openid-configuration",
    );
    equal(response.status, 200);
    equal(response.statusText, "OK");
    const body = (await response.json()) as { issuer: string };
    ok(body);
    equal(body.issuer, "oidc.franceconnect.localhost");
  });

  it("POST /interaction/:code/login --> 302 to the redirect_uri with the code", async () => {
    using http = await HttpTestingServer();
    const state = "s".repeat(22);
    const authorize = await http.fetch(
      `/oidc.franceconnect.gouv.fr/api/v2/authorize?${new URLSearchParams({
        acr_values: "eidas1",
        client_id: "client",
        nonce: "n".repeat(22),
        redirect_uri: `${http.origin}/callback`,
        response_type: "code",
        scope: "openid",
        state,
      })}`,
      { redirect: "manual" },
    );
    const login_url = new URL(
      authorize.headers.get("location") ?? "",
      authorize.url,
    );
    const code = login_url.pathname.split("/").at(-2);

    const response = await fetch(login_url, {
      body: new URLSearchParams({
        birthcountry: "99100",
        birthdate: "2001-01-01",
        birthplace: "75107",
        family_name: "Dupont",
        gender: "male",
        given_name: "Jean",
        sub: "sub",
      }),
      method: "POST",
      redirect: "manual",
    });

    equal(response.status, 302);
    equal(
      response.headers.get("location"),
      `${http.origin}/callback?code=${code}&iss=oidc.franceconnect.localhost&state=${state}`,
    );
  });

  it("GET /api/v2/authorize with a quote in the redirect_uri host --> 400 Bad Request", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      `/oidc.franceconnect.gouv.fr/api/v2/authorize?${new URLSearchParams({
        acr_values: "eidas1",
        client_id: "client",
        nonce: "n".repeat(22),
        redirect_uri: `http://a"onmouseover=alert(1)//x`,
        response_type: "code",
        scope: "openid",
        state: "s".repeat(22),
      })}`,
      { redirect: "manual" },
    );
    equal(response.status, 400);
  });

  it("GET /api/v2/session/end with a post_logout_redirect_uri on another host --> 400 Bad Request", async () => {
    using http = await HttpTestingServer();
    const response = await http.fetch(
      `/oidc.franceconnect.gouv.fr/api/v2/session/end?${new URLSearchParams({
        id_token_hint: "id_token",
        post_logout_redirect_uri: "https://evil.example/",
        state: "state",
      })}`,
    );
    equal(response.status, 400);
  });
});

//
//#endregion
//
