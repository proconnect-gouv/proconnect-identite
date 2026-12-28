//

import * as Sentry from "@sentry/node";
import type { Request } from "express";
import Provider, {
  errors,
  type Configuration,
  type KoaContextWithOIDC,
} from "oidc-provider";
import { recordSignOut } from "../managers/oidc-client";
import { destroyAuthenticatedSession } from "../managers/session/authenticated";
import { logger, track } from "../services/log";
import { findAccount } from "../services/oidc-account-adapter";
import policy from "../services/oidc-policy";
import { oidcProviderAdapterFactory } from "../services/oidc-provider-adapter";
import { renderWithEjsLayout } from "../services/renderer";
import { connectionCountMiddleware } from "./../middlewares/connection-count";
import {
  FEATURE_USE_SECURE_COOKIES,
  HOST,
  JWKS,
  SESSION_COOKIE_SECRET,
  SESSION_MAX_AGE_IN_SECONDS,
} from "./env";

//

export async function createOidcProvider() {
  const oidcProvider = new Provider(`${HOST}`, {
    adapter: oidcProviderAdapterFactory,
    jwks: JWKS,
    async renderError(ctx, { error, error_description }, err) {
      logger.error(err);
      if (
        err instanceof errors.InvalidClient ||
        err instanceof errors.InvalidRedirectUri ||
        err instanceof errors.InvalidRequest ||
        err instanceof errors.InvalidRequestUri
      ) {
        const client_id = ctx.oidc?.params?.["client_id"];
        track(`oidc.request.${error}`, {
          client_id: typeof client_id === "string" ? client_id : undefined,
          error_description,
        });
      } else {
        Sentry.withScope((scope) => {
          scope.setSDKProcessingMetadata({ request: ctx.request });
          scope.captureException(err);
        });
      }

      ctx.type = "html";
      ctx.body = await renderWithEjsLayout("error", {
        error_code:
          err instanceof errors.OIDCProviderError ? err.statusCode : err,
        error_message: `${error}: ${error_description}`,
      });
    },
    cookies: {
      names: {
        session: "oidc.session",
        interaction: "oidc.interaction",
        resume: "oidc.interaction_resume",
      },
      long: {
        overwrite: true,
        signed: true,
        secure: FEATURE_USE_SECURE_COOKIES,
        sameSite: "lax",
      },
      short: {
        overwrite: true,
        signed: true,
        secure: FEATURE_USE_SECURE_COOKIES,
        sameSite: "lax",
      },
      keys: SESSION_COOKIE_SECRET,
    },
    ...oidcProviderConfiguration({
      sessionTtlInSeconds: SESSION_MAX_AGE_IN_SECONDS,
    }),
  });
  oidcProvider.proxy = true;
  // Scalingo's router appends the client IP to X-Forwarded-For: only the last
  // entry is trusted, as with Express's `trust proxy` set to 1.
  oidcProvider.app.maxIpsCount = 1;
  oidcProvider.use(connectionCountMiddleware);
  oidcProvider.use(async (ctx: KoaContextWithOIDC, next) => {
    Sentry.getIsolationScope().addEventProcessor((event) => {
      const cid = ctx.oidc?.entities.Interaction?.cid;
      if (cid) {
        event.tags = { ...event.tags, "oidc.interaction_cid": cid };
      }
      return event;
    });
    await next();
  });

  return oidcProvider;
}

//

export const oidcProviderConfiguration = ({
  sessionTtlInSeconds = 14 * 24 * 60 * 60,
  shortTokenTtlInSeconds = 10 * 60,
  tokenTtlInSeconds = 60 * 60,
}): Configuration => ({
  acrValues: [
    "eidas0",
    "eidas0-mfa",
    "eidas1",
    "eidas1-mfa",
    // This is a legacy ACR level.
    // It should be removed once the certification dirigeant is controlled with the `roles` claims.
    "https://proconnect.gouv.fr/assurance/certification-dirigeant",
  ],
  claims: {
    amr: null,
    // claims definitions can be found here: https://openid.net/specs/openid-connect-core-1_0.html#ScopeClaims
    openid: ["sub"],
    email: ["email", "email_verified"],
    profile: ["family_name", "given_name", "updated_at", "job"],
    phone: ["phone_number", "phone_number_verified"],
    organization: [
      "label",
      "siret",
      "is_commune",
      "is_external",
      "is_public_service",
      // This claim will be deprecated
      "is_service_public",
    ],
    // This scope is deprecated
    organizations: ["organizations"],
    // Additional scopes for ProConnect Federation use only
    uid: ["uid"],
    given_name: ["given_name"],
    usual_name: ["usual_name"],
    siret: ["siret"],
    is_public_service: ["is_public_service"],
    // This scope will be deprecated
    is_service_public: ["is_service_public"],
  },
  clientAuthMethods: ["client_secret_post", "private_key_jwt"],
  clientDefaults: {
    token_endpoint_auth_method: "client_secret_post",
  },
  extraParams: {
    // Only the `acr` claim is supported. When `acr_values` is set, oidc-provider
    // overwrites the requested `acr` claim with a non-essential one, which
    // would silently drop the client requirement. This validator runs before
    // that step, on every authorization request, so we unset the parameter here.
    acr_values: (ctx, acr_values, client) => {
      if (acr_values === undefined) return;
      // TODO: remove this log once no client sends acr_values anymore
      track("oidc.request.acr_values_ignored", {
        acr_values,
        client_id: client.clientId,
      });
      ctx.oidc.params!["acr_values"] = undefined;
    },
    siret_hint: null,
    sp_name: null,
  },
  features: {
    claimsParameter: { enabled: true },
    devInteractions: { enabled: false },
    encryption: { enabled: true },
    introspection: { enabled: true },
    jwtUserinfo: { enabled: true },
    rpInitiatedLogout: {
      enabled: true,
      // @ts-ignore
      logoutSource: async (ctx, form) => {
        await destroyAuthenticatedSession(ctx.req as Request);
        const { client, session } = ctx.oidc;
        if (session?.accountId && client) {
          await recordSignOut({
            accountId: session.accountId,
            client,
            requestHeaders: ctx.request.headers,
            sid: session.sidFor(client.clientId) ?? null,
          });
        }
        const csrfToken = /name="xsrf" value="([a-f0-9]*)"/.exec(form)![1];

        ctx.type = "html";
        ctx.body = await renderWithEjsLayout("autosubmit-form", {
          csrfToken,
          actionLabel: "Déconnexion...",
          actionPath: "/oauth/logout/confirm",
          inputName: "logout",
          inputValue: "non-empty-value",
        });
      },
      // @ts-ignore
      postLogoutSuccessSource: async (ctx) => {
        // If ctx.oidc.session is null (ie. koa session has ended or expired), logoutSource is not called.
        // If ctx.oidc.params.client_id is not null (ie. logout initiated from Relying Party), postLogoutSuccessSource is not called
        // Make sure the user is logged out from express.
        await destroyAuthenticatedSession(ctx.req as Request);
        ctx.redirect("/users/start-sign-in/?notification=logout_success");
      },
    },
  },
  findAccount,
  interactions: {
    policy,
  },
  pkce: { required: () => false },
  responseTypes: ["code"],
  routes: {
    authorization: "/authorize",
    token: "/token",
    userinfo: "/userinfo",
    end_session: "/logout",
    introspection: "/token/introspection",
  },
  scopes: [
    "openid",
    "email",
    "profile",
    "organization",
    // This scope is deprecated
    "organizations",
    // Additional scopes for ProConnect Federation use only
    "uid",
    "given_name",
    "usual_name",
    "siret",
    "is_public_service",
    // This scope will be deprecated
    "is_service_public",
  ],
  subjectTypes: ["public"],
  ttl: {
    // Set ttl to default value to remove warning in console
    AccessToken: tokenTtlInSeconds,
    AuthorizationCode: shortTokenTtlInSeconds,
    IdToken: tokenTtlInSeconds,
    Interaction: tokenTtlInSeconds,
    // A grant lives one session TTL after its interaction (it is never extended):
    // once expired, the consent prompt leads to a new interaction, hence a new grant.
    // see interactionEndControllerFactory
    Grant: sessionTtlInSeconds,
    RefreshToken: sessionTtlInSeconds,
    Session: sessionTtlInSeconds,
  },
});
