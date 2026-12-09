import { UserNotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";
import { runtime } from "../connectors/context";
import { is2FACapable } from "../managers/2fa";
import { getUserOrganizations } from "../managers/organization/main";
import {
  getRecoveryWordsCreatedAt,
  hasRecoveryWordsConfiguredForUser,
} from "../managers/recovery-words";
import {
  getUserFromAuthenticatedSession,
  updateUserInAuthenticatedSession,
} from "../managers/session/authenticated";
import {
  DEFAULT_TOTP_DISPLAY_NAME,
  isTotpConfiguredForUser,
} from "../managers/totp";
import {
  disconnectFranceConnectIdentity,
  getFamilyNameOptionsFromFranceConnectIdentity,
  getGivenNameOptionsFromFranceConnectIdentity,
  hasValidFranceConnectIdentity,
  lastFranceConnectIdentityUpdate,
  sendUpdatePersonalInformationEmail,
} from "../managers/user";
import { getUserAuthenticators } from "../managers/webauthn";
import { csrfToken } from "../middlewares/csrf-protection";
import {
  jobSchema,
  nameSchema,
  phoneNumberSchema,
} from "../services/custom-zod-schemas";
import { formatDate } from "../services/date-format";
import { getNotificationsFromRequest } from "../services/get-notifications-from-request";

export const getHomeController = async (
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  return res.render("home", {
    pageTitle: "Accueil",
    notifications: await getNotificationsFromRequest(req),
  });
};

export const getPersonalInformationsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = getUserFromAuthenticatedSession(req);
    const givenNameOptions = await getGivenNameOptionsFromFranceConnectIdentity(
      user.id,
    );
    const familyNameOptions =
      await getFamilyNameOptionsFromFranceConnectIdentity(user.id);

    const franceconnectUpdatedAt = await lastFranceConnectIdentityUpdate(
      user.id,
    );

    return res.render("personal-information", {
      csrfToken: csrfToken(req),
      email: user.email,
      family_name: user.family_name,
      given_name: user.given_name,
      job: user.job,
      notifications: await getNotificationsFromRequest(req),
      pageTitle: "Informations personnelles",
      phone_number: user.phone_number,
      franceconnect_updated_at: franceconnectUpdatedAt
        ? formatDate(franceconnectUpdatedAt)
        : null,
      givenNameOptions,
      familyNameOptions,
    });
  } catch (error) {
    next(error);
  }
};

export const postPersonalInformationsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id: userId } = getUserFromAuthenticatedSession(req);
    const hasFCIdentity = await lastFranceConnectIdentityUpdate(userId);

    let givenNameOptions: string[] = [];
    let familyNameOptions: string[] = [];
    let schema;

    if (hasFCIdentity) {
      givenNameOptions =
        await getGivenNameOptionsFromFranceConnectIdentity(userId);
      familyNameOptions =
        await getFamilyNameOptionsFromFranceConnectIdentity(userId);

      schema = z.object({
        given_name: z.enum(givenNameOptions),
        family_name: z.enum(familyNameOptions),
        phone_number: phoneNumberSchema(),
        job: jobSchema(),
      });
    } else {
      schema = z.object({
        given_name: nameSchema(),
        family_name: nameSchema(),
        phone_number: phoneNumberSchema(),
        job: jobSchema(),
      });
    }

    const { given_name, family_name, phone_number, job } =
      await schema.parseAsync(req.body);

    const outcome = await runtime
      .as({ type: "user", user_id: userId })
      .user.info_changed.mutate({
        family_name,
        given_name,
        job,
        phone_number,
        user_id: userId,
      });

    if (outcome.kind === "user_not_found") {
      throw new UserNotFoundError("User not found");
    }

    if (outcome.kind === "info_unchanged") {
      return res.redirect(
        `/personal-information?notification=personal_information_update_success`,
      );
    }

    const sessionUser = getUserFromAuthenticatedSession(req);
    const previousInformations = { ...sessionUser, ...outcome.previous };
    const newInformation = { ...sessionUser, ...outcome.next };

    await sendUpdatePersonalInformationEmail({
      previousInformations,
      newInformation,
    });

    updateUserInAuthenticatedSession(req, newInformation);

    return res.redirect(
      `/personal-information?notification=personal_information_update_success`,
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return res.redirect(
        `/personal-information?notification=invalid_personal_informations`,
      );
    }

    next(error);
  }
};

export const postDisconnectFranceConnectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id: userId } = getUserFromAuthenticatedSession(req);

    await disconnectFranceConnectIdentity(userId);

    return res.redirect(
      "/personal-information?notification=personal_information_franceconnect_disconnected_success",
    );
  } catch (error) {
    next(error);
  }
};

export const getManageOrganizationsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userOrganizations, pendingUserOrganizations } =
      await getUserOrganizations(getUserFromAuthenticatedSession(req).id);

    return res.render("manage-organizations", {
      pageTitle: "Organisations",
      notifications: await getNotificationsFromRequest(req),
      userOrganizations,
      pendingUserOrganizations,
      csrfToken: csrfToken(req),
    });
  } catch (error) {
    next(error);
  }
};

export const getConnectionAndAccountController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      id: user_id,
      email,
      totp_display_name,
      totp_key_verified_at,
      force_2fa: force2fa,
    } = getUserFromAuthenticatedSession(req);

    const passkeys = await getUserAuthenticators(email);
    const is2faCapable = await is2FACapable(user_id);
    const isVerifiedWithFranceConnect =
      await hasValidFranceConnectIdentity(user_id);
    const hasRecoveryWordsConfigured =
      await hasRecoveryWordsConfiguredForUser(user_id);
    const recoveryWordsCreatedAt = await getRecoveryWordsCreatedAt(user_id);

    return res.render("connection-and-account", {
      pageTitle: "Compte et connexion",
      notifications: await getNotificationsFromRequest(req),
      email: email,
      isAuthenticatorConfigured: await isTotpConfiguredForUser(user_id),
      isVerifiedWithFranceConnect,
      passkeys,
      totpKeyVerifiedAt: totp_key_verified_at
        ? formatDate(totp_key_verified_at)
        : null,
      totpDisplayName: totp_display_name || DEFAULT_TOTP_DISPLAY_NAME,
      csrfToken: csrfToken(req),
      is2faCapable,
      force2fa,
      hasRecoveryWordsConfigured,
      recoveryWordsCreatedAt: recoveryWordsCreatedAt
        ? formatDate(recoveryWordsCreatedAt)
        : null,
    });
  } catch (error) {
    next(error);
  }
};

export const getConditionsGeneralesDUtilisationController = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    return res.render("legal-proconnect/cgu", {
      pageTitle: "Conditions Générales d'Utilisation - ProConnect",
    });
  } catch (error) {
    next(error);
  }
};

export const getPolitiqueDeConfidentialiteController = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    return res.render("legal-proconnect/privacy-policy", {
      pageTitle: "Politique de confidentialité - ProConnect",
    });
  } catch (error) {
    next(error);
  }
};

export const getAccessibiliteController = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    return res.render("legal-proconnect/accessibility", {
      pageTitle: "Accessibilité - ProConnect",
    });
  } catch (error) {
    next(error);
  }
};
