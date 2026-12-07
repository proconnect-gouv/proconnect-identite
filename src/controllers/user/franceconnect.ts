//

import {
  createOidcChecks,
  getFranceConnectRedirectUrlFactory,
} from "@proconnect-gouv/proconnect.identite/managers/franceconnect";
import { captureException } from "@sentry/node";
import { to } from "await-to-js";
import { type NextFunction, type Request, type Response } from "express";
import { z } from "zod";
import { FRANCECONNECT_SCOPES, HOST } from "../../config/env";
import {
  OidcError,
  OidcFranceConnectBackChannelError,
} from "../../config/errors";
import {
  getFranceConnectConfiguration,
  getFranceConnectLogoutRedirectUrl,
  getFranceConnectUser,
} from "../../connectors/franceconnect";
import {
  getUserFromAuthenticatedSession,
  updateUserInAuthenticatedSession,
} from "../../managers/session/authenticated";
import { FranceConnectOidcSessionSchema } from "../../managers/session/franceconnect";
import { updateFranceConnectUserInfo } from "../../managers/user";
import { csrfToken } from "../../middlewares/csrf-protection";
import getNotificationsFromRequest from "../../services/get-notifications-from-request";
import { logger, track } from "../../services/log";

//

export async function getFranceConnectController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const displayCertificationDirigeantContent =
      !!req.session.certificationDirigeantRequested ||
      req.session.certificationOffer?.status === "certification_in_progress";
    const pageTitle = displayCertificationDirigeantContent
      ? "Certification dirigeant"
      : "Vérifier votre identité";

    return res.render("user/franceconnect", {
      csrfToken: csrfToken(req),
      pageTitle,
      notifications: await getNotificationsFromRequest(req),
      displayCertificationDirigeantContent,
      displayCertificationOfferLink:
        req.session.certificationOffer?.status === "certification_in_progress",
    });
  } catch (error) {
    next(error);
  }
}

export function getFranceConnectLoginCallbackMiddlewareFactory(
  exception_redirect_uri: string,
) {
  return async function getFranceConnectLoginCallbackMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const query = z
      .union([
        z.object({
          error: z.string(),
          error_description: z.string().optional(),
        }),
        z.object({ code: z.string() }),
      ])
      .safeParse(req.query);

    if (!query.success) {
      track("franceconnect.login.query_invalid", { error: query.error });
      return res.redirect(
        `${exception_redirect_uri}?notification=franceconnect_oidc_error`,
      );
    }

    if ("error" in query.data) {
      if (query.data.error === "access_denied") {
        track("franceconnect.login.aborted", {});
      } else {
        const error = new OidcError(
          query.data.error,
          query.data.error_description,
        );
        logger.error(error);
        captureException(error);
      }
      return res.redirect(
        `${exception_redirect_uri}?notification=franceconnect_oidc_error`,
      );
    }

    const session = FranceConnectOidcSessionSchema.safeParse(req.session);
    if (!session.success) {
      track("franceconnect.login.session_missing", { error: session.error });
      return res.redirect(
        `${exception_redirect_uri}?notification=franceconnect_oidc_error`,
      );
    }
    const { nonce, state } = session.data;

    const currentUrl = new URL(
      `${HOST ?? `${req.protocol}://${req.hostname}`}${req.originalUrl ?? req.url}`,
    );
    const [franceconnect_error, franceconnect_response] = await to(
      getFranceConnectUser({
        code: query.data.code,
        currentUrl,
        expectedNonce: nonce,
        expectedState: state,
      }),
    );
    if (franceconnect_error)
      throw new OidcFranceConnectBackChannelError(franceconnect_error.name, {
        cause: franceconnect_error,
      });

    const { user_info, id_token } = franceconnect_response;
    req.session.id_token_hint = id_token;
    req.session.nonce = undefined;
    req.session.state = undefined;

    const { id: userId } = getUserFromAuthenticatedSession(req);

    const updatedUser = await updateFranceConnectUserInfo(userId, user_info);
    updateUserInAuthenticatedSession(req, updatedUser);

    next();
  };
}

export function postFranceConnectLoginRedirectControllerFactory(
  post_login_redirect_uri: string,
) {
  const getFranceConnectRedirectUrl = getFranceConnectRedirectUrlFactory(
    getFranceConnectConfiguration,
    {
      callbackUrl: post_login_redirect_uri,
      scope: FRANCECONNECT_SCOPES.join(" "),
    },
  );

  return async function postFranceConnectLoginRedirectController(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { nonce, state } = createOidcChecks();
      req.session.nonce = nonce;
      req.session.state = state;

      const url = await getFranceConnectRedirectUrl(nonce, state);

      return res.redirect(url.toString());
    } catch (error) {
      next(error);
    }
  };
}

export function useFranceConnectLogoutMiddlewareFactory(
  post_logout_redirect_uri: string,
) {
  return async function useFranceConnectLogoutMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      if (!req.session?.id_token_hint) {
        return next();
      }

      const { state } = createOidcChecks();
      req.session.state = state;
      const [err, url] = await to(
        getFranceConnectLogoutRedirectUrl(
          req.session.id_token_hint,
          post_logout_redirect_uri,
          state,
        ),
      );
      if (err) return next(err);
      return res.redirect(url.href);
    } catch (error) {
      next(error);
    }
  };
}

export function getFranceConnectLogoutCallbackMiddlewareFactory(
  exception_redirect_uri: string,
) {
  return async function getFranceConnectLogoutCallbackMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const query = z.object({ state: z.string() }).safeParse(req.query);
    if (!query.success) {
      track("franceconnect.logout.state_missing", { error: query.error });
      return res.redirect(
        `${exception_redirect_uri}?notification=franceconnect_oidc_error`,
      );
    }

    if (req.session.state !== query.data.state) {
      track("franceconnect.logout.state_mismatch", {
        has_session_state: typeof req.session.state === "string",
      });
      return res.redirect(
        `${exception_redirect_uri}?notification=franceconnect_oidc_error`,
      );
    }

    req.session.id_token_hint = undefined;
    req.session.nonce = undefined;
    req.session.state = undefined;

    return next();
  };
}
