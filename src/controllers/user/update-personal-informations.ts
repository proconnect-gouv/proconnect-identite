import { UserNotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { runtime } from "../../connectors/context";
import {
  getUserFromAuthenticatedSession,
  updateUserInAuthenticatedSession,
} from "../../managers/session/authenticated";
import { lastFranceConnectIdentityUpdate } from "../../managers/user";
import { csrfToken } from "../../middlewares/csrf-protection";
import { nameSchema } from "../../services/custom-zod-schemas";
import getNotificationsFromRequest from "../../services/get-notifications-from-request";
import { track } from "../../services/log";

export const getPersonalInformationsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      family_name,
      given_name,
      id: userId,
      job,
      needs_inclusionconnect_onboarding_help,
      phone_number,
    } = getUserFromAuthenticatedSession(req);

    return res.render("user/personal-information", {
      csrfToken: csrfToken(req),
      family_name,
      given_name,
      job,
      needs_inclusionconnect_onboarding_help,
      notifications: await getNotificationsFromRequest(req),
      pageTitle: "Renseigner votre identité",
      phone_number,
      hasFranceConnectIdentity: await lastFranceConnectIdentityUpdate(userId),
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
  const { id: userId } = getUserFromAuthenticatedSession(req);

  if (await lastFranceConnectIdentityUpdate(userId)) {
    delete req.session.pendingReopenModerationId;
    return next();
  }

  const parsed = z
    .object({
      given_name: nameSchema(),
      family_name: nameSchema(),
    })
    .safeParse(req.body);

  if (!parsed.success) {
    track("personal_information.invalid", {
      error: z.prettifyError(parsed.error),
    });
    return res.redirect(
      `/users/personal-information?notification=invalid_personal_informations`,
    );
  }

  const user = getUserFromAuthenticatedSession(req);
  const procedures = runtime.as({ type: "user", user_id: userId });
  const outcome = await procedures.user.info_changed.mutate({
    ...parsed.data,
    user_id: userId,
  });

  if (outcome.kind === "user_not_found") {
    throw new UserNotFoundError("User not found");
  }

  if (outcome.kind === "info_unchanged") {
    delete req.session.pendingReopenModerationId;
    return next();
  }

  const { pendingReopenModerationId } = req.session;
  if (pendingReopenModerationId !== undefined) {
    await procedures.moderation.reopened.mutate({
      cause: "Edition des informations personnelles",
      cause_activity_id: outcome.activity_id,
      moderation_id: pendingReopenModerationId,
      user_email: user.email,
      user_id: userId,
    });
    delete req.session.pendingReopenModerationId;
  }

  updateUserInAuthenticatedSession(req, { ...user, ...outcome.next });

  next();
};
