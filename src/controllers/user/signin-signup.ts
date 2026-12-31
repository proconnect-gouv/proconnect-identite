import type { NextFunction, Request, Response } from "express";
import { z, ZodError } from "zod";
import { FEATURE_DISPLAY_TEST_ENV_WARNING } from "../../config/env";
import {
  AccountCreationBlockedError,
  EmailUnavailableError,
  InvalidCredentialsError,
  InvalidEmailError,
  LeakedPasswordError,
  WeakPasswordError,
} from "../../config/errors";
import { createAuthenticatedSession } from "../../managers/session/authenticated";
import {
  getAndRemoveLoginHintFromUnauthenticatedSession,
  getEmailFromUnauthenticatedSession,
  getPartialUserFromUnauthenticatedSession,
  setEmailInUnauthenticatedSession,
  setPartialUserFromUnauthenticatedSession,
  updatePartialUserFromUnauthenticatedSession,
} from "../../managers/session/unauthenticated";
import {
  loginWithPassword,
  signupWithPassword,
  startLogin,
} from "../../managers/user";
import { csrfToken } from "../../middlewares/csrf-protection";
import { getAccountCreationBlockedUntil } from "../../services/account-creation-block";
import { emailSchema } from "../../services/custom-zod-schemas";
import { formatDateTime } from "../../services/date-format";
import getNotificationsFromRequest, {
  getNotificationLabelFromRequest,
} from "../../services/get-notifications-from-request";

const QuerySchema = z.object({
  did_you_mean: z.string().trim().min(1).optional(),
});

export const getStartSignInController = async (
  req: Request<{}, {}, any, z.input<typeof QuerySchema>>,
  res: Response,
  next: NextFunction,
) => {
  // Bypass email submission when a login hint is provided in the interaction
  const hintFromOidcInteraction =
    getAndRemoveLoginHintFromUnauthenticatedSession(req);
  if (hintFromOidcInteraction) {
    setEmailInUnauthenticatedSession(req, hintFromOidcInteraction);
    req.body = req.body || {};
    req.body.login = hintFromOidcInteraction;
    return postStartSignInController(req, res, next);
  }

  const { did_you_mean: didYouMean } = await QuerySchema.parseAsync(req.query);

  const hintFromSession = getEmailFromUnauthenticatedSession(req);

  const hasEmailError =
    (await getNotificationLabelFromRequest(req)) === "invalid_email";

  const accountCreationBlockedUntil = getAccountCreationBlockedUntil();

  return res.render("user/start-sign-in", {
    accountCreationBlockedNotice:
      accountCreationBlockedUntil &&
      formatDateTime(accountCreationBlockedUntil),
    pageTitle: "S'inscrire ou se connecter",
    notifications: !hasEmailError && (await getNotificationsFromRequest(req)),
    hasEmailError,
    didYouMean,
    loginHint: hintFromSession,
    csrfToken: csrfToken(req),
    displayTestEnvWarning: FEATURE_DISPLAY_TEST_ENV_WARNING,
  });
};

export const postStartSignInController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const schema = z.object({
      login: emailSchema(),
    });

    const { login } = await schema.parseAsync(req.body);

    const {
      email,
      userExists,
      hasAPassword,
      hasWebauthnConfigured,
      needsInclusionconnectWelcomePage,
    } = await startLogin(login);
    setPartialUserFromUnauthenticatedSession(req, {
      email,
      needsInclusionconnectWelcomePage,
      hasWebauthnConfigured,
    });

    if (needsInclusionconnectWelcomePage) {
      return res.redirect(`/users/inclusionconnect-welcome`);
    } else if (userExists && hasAPassword) {
      return res.redirect(`/users/sign-in`);
    } else if (userExists && !hasAPassword) {
      return res.redirect(`/users/sign-up?notification=new_password_needed`);
    } else {
      return res.redirect("/users/sign-up");
    }
  } catch (error) {
    if (error instanceof AccountCreationBlockedError) {
      setPartialUserFromUnauthenticatedSession(req, {
        email: error.email,
        needsInclusionconnectWelcomePage: false,
        hasWebauthnConfigured: false,
      });
      return res.redirect("/users/account-creation-blocked");
    }

    if (error instanceof InvalidEmailError) {
      const didYouMeanQueryParam = error?.didYouMean
        ? `&did_you_mean=${encodeURIComponent(error.didYouMean)}`
        : "";

      setEmailInUnauthenticatedSession(req, req.body.login);
      return res.redirect(
        `/users/start-sign-in?notification=invalid_email${didYouMeanQueryParam}`,
      );
    }

    if (error instanceof ZodError) {
      setEmailInUnauthenticatedSession(req, req.body.login);
      return res.redirect(`/users/start-sign-in?notification=invalid_email`);
    }

    next(error);
  }
};

export const getAccountCreationBlockedController = async (
  req: Request,
  res: Response,
) => {
  const accountCreationBlockedUntil = getAccountCreationBlockedUntil();

  if (!accountCreationBlockedUntil) {
    return res.redirect("/users/start-sign-in");
  }

  return res.render("user/account-creation-blocked", {
    pageTitle: "Création de compte temporairement suspendue",
    blockedUntil: formatDateTime(accountCreationBlockedUntil),
    changeEmailButtonMustReturnToPCF: req.session.authForProconnectFederation,
    email: getEmailFromUnauthenticatedSession(req),
  });
};

export const getInclusionconnectWelcomeController = async (
  req: Request,
  res: Response,
) => {
  return res.render("user/inclusionconnect-welcome", {
    pageTitle: "Première connexion",
    csrfToken: csrfToken(req),
  });
};

export const postInclusionconnectWelcomeController = async (
  req: Request,
  res: Response,
) => {
  await updatePartialUserFromUnauthenticatedSession(req, {
    needs_inclusionconnect_welcome_page: false,
  });

  return res.redirect("/users/sign-up?notification=new_password_needed");
};

export const getSignInController = async (req: Request, res: Response) => {
  const { email, hasWebauthnConfigured } =
    getPartialUserFromUnauthenticatedSession(req);

  return res.render("user/sign-in", {
    pageTitle: "Accéder au compte",
    notifications: await getNotificationsFromRequest(req),
    csrfToken: csrfToken(req),
    email,
    showPasskeySection: hasWebauthnConfigured,
    changeEmailButtonMustReturnToPCF: req.session.authForProconnectFederation,
    displayTestEnvWarning: FEATURE_DISPLAY_TEST_ENV_WARNING,
    illustration: "illu-password.svg",
  });
};

export const postSignInMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const schema = z.object({
      password: z.string().trim().min(1),
    });

    const { password } = await schema.parseAsync(req.body);

    const user = await loginWithPassword(
      getEmailFromUnauthenticatedSession(req)!,
      password,
    );

    await createAuthenticatedSession(req, res, user, "pwd");

    next();
  } catch (error) {
    if (error instanceof InvalidCredentialsError || error instanceof ZodError) {
      return res.redirect(`/users/sign-in?notification=invalid_credentials`);
    }

    next(error);
  }
};

export const getSignUpController = async (req: Request, res: Response) => {
  const schema = z.object({
    login_hint: emailSchema().optional(),
    notification: z.string().optional(),
  });

  const { login_hint, notification } = await schema.parseAsync(req.query);

  const isNewAccount = notification !== "new_password_needed";

  return res.render("user/sign-up", {
    pageTitle: "Choisir un mot de passe",
    notifications: await getNotificationsFromRequest(req),
    csrfToken: csrfToken(req),
    loginHint: login_hint,
    email: getEmailFromUnauthenticatedSession(req),
    changeEmailButtonMustReturnToPCF: req.session.authForProconnectFederation,
    displayTestEnvWarning: FEATURE_DISPLAY_TEST_ENV_WARNING,
    isNewAccount,
  });
};

export const postSignUpController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const schema = z.object({
      body: z.object({
        password: z.string().trim().min(1),
      }),
    });

    const {
      body: { password },
    } = await schema.parseAsync({
      body: req.body,
    });

    const user = await signupWithPassword(
      getEmailFromUnauthenticatedSession(req)!,
      password,
    );

    await createAuthenticatedSession(req, res, user, "pwd");

    next();
  } catch (error) {
    if (error instanceof AccountCreationBlockedError) {
      return res.redirect("/users/account-creation-blocked");
    }
    if (error instanceof EmailUnavailableError) {
      return res.redirect(
        `/users/start-sign-in?notification=email_unavailable`,
      );
    }
    if (error instanceof WeakPasswordError) {
      return res.redirect(`/users/sign-up?notification=weak_password`);
    }
    if (error instanceof LeakedPasswordError) {
      return res.redirect(`/users/sign-up?notification=leaked_password`);
    }
    if (error instanceof ZodError) {
      return res.redirect(`/users/sign-up?notification=invalid_credentials`);
    }

    next(error);
  }
};
