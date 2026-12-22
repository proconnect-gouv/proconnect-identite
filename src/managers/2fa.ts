import {
  ADDITIONAL_2FA_SUGGESTION_INTERVAL_IN_MINUTES,
  ADDITIONAL_2FA_SUGGESTION_MAX_IGNORE_COUNT,
  FORCE_2FA_FOR_SIRETS,
} from "../config/env";
import { UserIsNot2faCapableError } from "../config/errors";
import { context } from "../connectors/context";
import { isExpired } from "../services/is-expired";
import { isTotpConfiguredForUser } from "./totp";
import { isWebauthnConfiguredForUser } from "./webauthn";

const { organizations, users, recovery_words } = context.repository;

export const shouldSuggestPasskey = async (user_id: number) => {
  if (!(await isTotpConfiguredForUser(user_id))) return false;

  if (await isWebauthnConfiguredForUser(user_id)) return false;

  const recoveryWords = await recovery_words.findByUserId(user_id);

  if (!recoveryWords) return false;

  if (
    !isExpired(
      recoveryWords.created_at,
      ADDITIONAL_2FA_SUGGESTION_INTERVAL_IN_MINUTES,
    )
  ) {
    return false;
  }

  const {
    multiple_2fa_suggestion_ignored_count,
    multiple_2fa_suggestion_last_ignored_at,
  } = await users.getById(user_id);
  if (
    multiple_2fa_suggestion_ignored_count >=
    ADDITIONAL_2FA_SUGGESTION_MAX_IGNORE_COUNT
  ) {
    return false;
  }

  return isExpired(
    multiple_2fa_suggestion_last_ignored_at,
    ADDITIONAL_2FA_SUGGESTION_INTERVAL_IN_MINUTES,
  );
};

export const shouldForce2faForUser = async (user_id: number) => {
  const user = await users.getById(user_id);
  return user.force_2fa;
};

export const doesOrganizationRequireForced2fa = async (
  organization_id: number,
) => {
  const organization = await organizations.findById(organization_id);
  if (!organization) return false;

  return FORCE_2FA_FOR_SIRETS.includes(organization.siret);
};

export const is2FACapable = async (user_id: number) => {
  if (await isTotpConfiguredForUser(user_id)) {
    return true;
  }

  if (await isWebauthnConfiguredForUser(user_id)) {
    return true;
  }

  return false;
};

export const disableForce2fa = async (user_id: number) => {
  // ASSERTION: user exists
  await users.getById(user_id);

  return await users.update(user_id, { force_2fa: false });
};

export const enableForce2fa = async (user_id: number) => {
  // ASSERTION: user exists
  await users.getById(user_id);

  if (!(await is2FACapable(user_id))) {
    throw new UserIsNot2faCapableError();
  }

  return await users.update(user_id, { force_2fa: true });
};

export const ignoreMultipleTwoFactorsSuggestion = async (user_id: number) => {
  const { multiple_2fa_suggestion_ignored_count } =
    await users.getById(user_id);

  await users.update(user_id, {
    multiple_2fa_suggestion_last_ignored_at: new Date(),
    multiple_2fa_suggestion_ignored_count:
      multiple_2fa_suggestion_ignored_count + 1,
  });
};
