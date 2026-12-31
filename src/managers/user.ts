import {
  generatePinToken,
  generateToken,
  hashPassword,
  isPasswordSecure,
  validatePassword,
} from "@proconnect-gouv/proconnect.core/security";
import { getEmailDomain } from "@proconnect-gouv/proconnect.core/services/email";
import { getDidYouMeanSuggestion } from "@proconnect-gouv/proconnect.core/services/suggestion";
import {
  AccountRecovered,
  Add2fa,
  AddAccessKey,
  Delete2faProtection,
  DeleteAccessKey,
  DeleteAccount,
  DeleteFreeTotpMail,
  MagicLink,
  PasswordChanged,
  RecoveryWordsGenerated,
  ResetPassword,
  UpdatePersonalDataMail,
  VerifyEmail,
} from "@proconnect-gouv/proconnect.email";
import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  NotFoundError,
  UserNotFoundError,
} from "@proconnect-gouv/proconnect.identite/errors";
import {
  type FranceConnectUserInfoResponse,
  type User,
} from "@proconnect-gouv/proconnect.identite/types";
import { eq, sql } from "drizzle-orm";
import { chain, isEmpty, uniq } from "lodash-es";
import { AssertionError } from "node:assert";
import {
  FRANCECONNECT_VERIFICATION_MAX_AGE_IN_MINUTES,
  MAGIC_LINK_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  MAX_DURATION_BETWEEN_TWO_EMAIL_ADDRESS_VERIFICATION_IN_MINUTES,
  RESET_PASSWORD_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  VERIFY_EMAIL_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
} from "../config/env";
import {
  AccountCreationBlockedError,
  EmailUnavailableError,
  InvalidCredentialsError,
  InvalidEmailError,
  InvalidMagicLinkError,
  InvalidTokenError,
  LeakedPasswordError,
  NoNeedVerifyEmailAddressError,
  WeakPasswordError,
} from "../config/errors";
import { context, db, runtime } from "../connectors/context";
import { isEmailSafeToSendTransactional } from "../connectors/debounce";
import { sendMail } from "../connectors/mail";
import { hasPasswordBeenPwned } from "../connectors/pwnedpasswords";
import { getAccountCreationBlockedUntil } from "../services/account-creation-block";
import { isExpired } from "../services/is-expired";
import { track } from "../services/log";
import { isWebauthnConfiguredForUser } from "./webauthn";

const { franceconnect_userinfo, users } = context.repository;

const assertAccountCreationIsAllowed = (email: string) => {
  if (!getAccountCreationBlockedUntil()) return;

  track("account_creation.blocked", { email });
  throw new AccountCreationBlockedError(email);
};

export const startLogin = async (
  email: string,
): Promise<{
  email: string;
  userExists: boolean;
  hasAPassword: boolean;
  hasWebauthnConfigured: boolean;
  needsInclusionconnectWelcomePage: boolean;
}> => {
  const user = await users.findByEmail(email);
  const userExists = !isEmpty(user);

  if (userExists) {
    return {
      email,
      userExists: true,
      hasAPassword: !!user.encrypted_password,
      hasWebauthnConfigured: await isWebauthnConfiguredForUser(user.id),
      needsInclusionconnectWelcomePage:
        user?.needs_inclusionconnect_welcome_page,
    };
  }

  assertAccountCreationIsAllowed(email);

  const isInWhiteList = await db.query.email_deliverability_whitelist.findFirst(
    {
      where: (table, { eq }) => eq(table.email_domain, getEmailDomain(email)),
    },
  );

  if (!isInWhiteList) {
    let { isEmailSafeToSend, didYouMean } =
      await isEmailSafeToSendTransactional(email);

    if (!isEmailSafeToSend) {
      if (!didYouMean) {
        didYouMean = getDidYouMeanSuggestion(email);
      }

      throw new InvalidEmailError(didYouMean, {
        cause: new AssertionError({
          actual: email,
          expected: didYouMean,
          operator: "isEmailSafeToSendTransactional",
        }),
      });
    }
  }
  return {
    email,
    userExists: false,
    hasAPassword: false,
    hasWebauthnConfigured: false,
    needsInclusionconnectWelcomePage: false,
  };
};

export const loginWithPassword = async (
  email: string,
  password: string,
): Promise<User> => {
  const user = await users.findByEmail(email);
  if (isEmpty(user)) {
    throw new NotFoundError();
  }

  const isMatch = await validatePassword(password, user.encrypted_password);

  if (!isMatch) {
    throw new InvalidCredentialsError();
  }

  return user;
};

export const signupWithPassword = async (
  email: string,
  password: string,
): Promise<User> => {
  const user = await users.findByEmail(email);

  if (!isEmpty(user) && !isEmpty(user.encrypted_password)) {
    throw new EmailUnavailableError();
  }

  if (isEmpty(user)) {
    assertAccountCreationIsAllowed(email);
  }

  if (!isPasswordSecure(password, email)) {
    throw new WeakPasswordError();
  }

  if (await hasPasswordBeenPwned(password)) {
    throw new LeakedPasswordError();
  }

  const hashedPassword = await hashPassword(password);

  if (!isEmpty(user)) {
    // force email verification after setting a password for the first time for an existing user
    await runtime.as({ type: "user", user_id: user.id }).changePassword({
      encrypted_password: hashedPassword,
      source: "signup",
      user_id: user.id,
    });

    return { ...user, email_verified: false };
  }

  return await users.create({
    email,
    encrypted_password: hashedPassword,
  });
};

export const sendEmailAddressVerificationEmail = async ({
  email,
  isBrowserTrusted,
  force = false,
}: {
  email: string;
  isBrowserTrusted: boolean;
  force?: boolean;
}): Promise<{ codeSent: boolean; updatedUser: User }> => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new UserNotFoundError();
  }

  const renewalNeeded = isExpired(
    user.email_verified_at,
    MAX_DURATION_BETWEEN_TWO_EMAIL_ADDRESS_VERIFICATION_IN_MINUTES,
  );

  if (isBrowserTrusted && user.email_verified && !renewalNeeded) {
    throw new NoNeedVerifyEmailAddressError();
  }

  const isTokenExpired = isExpired(
    user.verify_email_sent_at,
    VERIFY_EMAIL_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  );

  if (!(force || isTokenExpired)) {
    return { codeSent: false, updatedUser: user };
  }

  const verify_email_token = generatePinToken();

  const [updatedUser] = await db
    .update(schema.users)
    .set({
      updated_at: sql`now()`,
      verify_email_sent_at: sql`now()`,
      verify_email_token,
    })
    .where(eq(schema.users.id, user.id))
    .returning();
  track("verify_email.token.sent", { user_id: user.id });

  await sendMail({
    to: [user.email],
    subject: "Vérification de votre adresse email",
    html: VerifyEmail({
      token: verify_email_token,
    }).toString(),
    tag: "verify-email",
  });

  return { codeSent: true, updatedUser };
};

export const sendDeleteUserEmail = async ({
  email,
  family_name,
  given_name,
}: {
  email: string;
  family_name: string | null;
  given_name: string | null;
}) => {
  return sendMail({
    to: [email],
    subject: "Suppression de compte",
    html: DeleteAccount({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
    }).toString(),
    tag: "delete-account",
  });
};

export const sendDeleteFreeTOTPApplicationEmail = async ({
  user_id,
}: {
  user_id: number;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject:
      "Suppression d'une application d'authentification à double facteur",
    html: DeleteFreeTotpMail({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
    }).toString(),
    tag: "delete-free-totp",
  });
};

export const sendDisable2faMail = async ({ user_id }: { user_id: number }) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: "Désactivation de la validation avec la connexion renforcée",
    html: Delete2faProtection({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
    }).toString(),
    tag: "delete-2fa-protection",
  });
};

export const sendDeleteAccessKeyMail = async ({
  user_id,
  key_name,
}: {
  user_id: number;
  key_name?: string;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: "Alerte de sécurité",
    html: DeleteAccessKey({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
      key_name,
    }).toString(),
    tag: "delete-access-key",
  });
};

export const sendAccountRecoveredMail = async ({
  user_id,
}: {
  user_id: number;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: "Votre compte a été récupéré avec vos mots de secours",
    html: AccountRecovered({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
    }).toString(),
    tag: "account-recovered",
  });
};

export const sendAddFreeTOTPEmail = async ({
  user_id,
}: {
  user_id: number;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: "Connexion renforcée activée",
    html: Add2fa({
      email,
      family_name: family_name ?? "",
      given_name: given_name ?? "",
    }).toString(),
    tag: "add-2fa",
  });
};

export const sendActivateAccessKeyMail = async ({
  user_id,
  key_name,
}: {
  user_id: number;
  key_name?: string;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: "Alerte de sécurité",
    html: AddAccessKey({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
      key_name,
    }).toString(),
    tag: "add-access-key",
  });
};

export const sendRecoveryWordsGeneratedMail = async ({
  user_id,
  regenerated,
}: {
  user_id: number;
  regenerated: boolean;
}) => {
  const { given_name, family_name, email } = await users.getById(user_id);

  return sendMail({
    to: [email],
    subject: regenerated ? "Mots de secours modifiés" : "Mots de secours créés",
    html: RecoveryWordsGenerated({
      family_name: family_name ?? "",
      given_name: given_name ?? "",
      support_email: "support+identite@proconnect.gouv.fr",
      regenerated,
    }).toString(),
    tag: regenerated ? "regenerate-recovery-words" : "create-recovery-words",
  });
};

const allowedUpdatedKeys = [
  "given_name",
  "family_name",
  "phone_number",
  "job",
] as const;

export const sendUpdatePersonalInformationEmail = async ({
  previousInformations,
  newInformation,
}: {
  previousInformations: User;
  newInformation: User;
}) => {
  const { given_name, family_name, email } = previousInformations;

  const updatedFields = allowedUpdatedKeys.reduce(
    (acc, key) => {
      if (previousInformations[key] === newInformation[key]) {
        return acc;
      }
      return {
        ...acc,
        [key]: { new: newInformation[key], old: previousInformations[key] },
      };
    },
    {} as {
      [$Key in (typeof allowedUpdatedKeys)[number]]: {
        new: User[$Key];
        old: User[$Key];
      };
    },
  );

  if (isEmpty(updatedFields)) {
    return;
  }

  if (previousInformations !== newInformation) {
    return sendMail({
      to: [email],
      subject: "Mise à jour de vos données personnelles",
      html: UpdatePersonalDataMail({
        family_name,
        given_name,
        updatedFields: updatedFields,
      }).toString(),
      tag: "update-personal-data",
    });
  }
};

export const verifyEmail = async (
  email: string,
  token: string,
): Promise<User> => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new UserNotFoundError();
  }

  if (user.verify_email_token !== token) {
    throw new InvalidTokenError();
  }

  const isTokenExpired = isExpired(
    user.verify_email_sent_at,
    VERIFY_EMAIL_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  );

  if (isTokenExpired) {
    throw new InvalidTokenError();
  }

  return await users.update(user.id, {
    email_verified: true,
    email_verified_at: new Date(),
    verify_email_token: null,
    verify_email_sent_at: null,
  });
};

export const needsEmailVerificationRenewal = async (
  email: string,
): Promise<boolean> => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new UserNotFoundError();
  }

  return isExpired(
    user.email_verified_at,
    MAX_DURATION_BETWEEN_TWO_EMAIL_ADDRESS_VERIFICATION_IN_MINUTES,
  );
};

export const sendSendMagicLinkEmail = async (
  email: string,
  host: string,
): Promise<boolean> => {
  let user = await users.findByEmail(email);

  if (isEmpty(user)) {
    assertAccountCreationIsAllowed(email);

    user = await users.create({
      email,
    });
  }

  const magicLinkToken = generateToken();

  await db
    .update(schema.users)
    .set({
      magic_link_sent_at: sql`now()`,
      magic_link_token: magicLinkToken,
      updated_at: sql`now()`,
    })
    .where(eq(schema.users.id, user.id));
  track("magic_link.token.sent", { user_id: user.id });

  await sendMail({
    to: [user.email],
    subject: "Lien de connexion à ProConnect",
    html: MagicLink({
      magic_link: `${host}/users/sign-in-with-magic-link?magic_link_token=${magicLinkToken}`,
    }).toString(),
    tag: "magic-link",
  });

  return true;
};

export const loginWithMagicLink = async (token: string): Promise<User> => {
  // check that token as not the default empty value as it will match all users
  if (!token) {
    throw new InvalidMagicLinkError();
  }

  const user = await users.findByMagicLinkToken(token);

  if (isEmpty(user)) {
    track("magic_link.token.not_found", {});
    throw new InvalidMagicLinkError();
  }

  const isTokenExpired = isExpired(
    user.magic_link_sent_at,
    MAGIC_LINK_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  );

  if (isTokenExpired) {
    track("magic_link.token.expired", { user_id: user.id });
    throw new InvalidMagicLinkError();
  }

  return await users.update(user.id, {
    email_verified: true,
    email_verified_at: new Date(),
    magic_link_token: null,
    magic_link_sent_at: null,
  });
};

export const sendResetPasswordEmail = async (
  email: string,
  host: string,
): Promise<boolean> => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    // failing silently as we do not want to give info on whether the user exists or not
    return true;
  }

  const resetPasswordToken = await generateToken();

  await db
    .update(schema.users)
    .set({
      reset_password_sent_at: sql`now()`,
      reset_password_token: resetPasswordToken,
      updated_at: sql`now()`,
    })
    .where(eq(schema.users.id, user.id));
  track("change_password.reset_token.sent", { user_id: user.id });

  await sendMail({
    to: [user.email],
    subject: "Instructions pour la réinitialisation du mot de passe",
    html: ResetPassword({
      reset_password_link: `${host}/users/change-password?reset_password_token=${resetPasswordToken}`,
    }).toString(),
    tag: "reset-password",
  });

  return true;
};

export const changePassword = async (token: string, password: string) => {
  // check that token as not the default empty value as it will match all users
  if (!token) {
    throw new InvalidTokenError();
  }

  const user = await db.query.users.findFirst({
    columns: {
      email: true,
      family_name: true,
      given_name: true,
      id: true,
      reset_password_sent_at: true,
    },
    where: (table, { eq }) => eq(table.reset_password_token, token),
  });

  if (isEmpty(user)) {
    track("change_password.reset_token.not_found", {});
    throw new InvalidTokenError();
  }

  const isTokenExpired = isExpired(
    user.reset_password_sent_at,
    RESET_PASSWORD_TOKEN_EXPIRATION_DURATION_IN_MINUTES,
  );

  if (isTokenExpired) {
    track("change_password.reset_token.expired", { user_id: user.id });
    throw new InvalidTokenError();
  }

  if (!isPasswordSecure(password, user.email)) {
    throw new WeakPasswordError();
  }

  if (await hasPasswordBeenPwned(password)) {
    throw new LeakedPasswordError();
  }

  const hashedPassword = await hashPassword(password);

  await runtime.as({ type: "user", user_id: user.id }).changePassword({
    encrypted_password: hashedPassword,
    source: "reset_password",
    user_id: user.id,
  });

  await sendMail({
    to: [user.email],
    subject: "Votre mot de passe ProConnect a été modifié",
    html: PasswordChanged({
      given_name: user.given_name ?? "",
      family_name: user.family_name ?? "",
    }).toString(),
    tag: "password-changed",
  });

  return { id: user.id };
};

export const updatePersonalInformationsForRegistration = async (
  userId: number,
  {
    given_name,
    family_name,
    job,
  }: Pick<User, "given_name" | "family_name" | "job">,
): Promise<User> => {
  const isUserVerified = await franceconnect_userinfo.find(userId);
  const names = isUserVerified ? {} : { given_name, family_name };

  return users.update(userId, {
    ...names,
    job,
  });
};

export async function hasValidFranceConnectIdentity(userId: number) {
  const userFranceConnect = await franceconnect_userinfo.find(userId);

  if (isEmpty(userFranceConnect)) {
    return false;
  }

  return !isExpired(
    userFranceConnect.updated_at,
    FRANCECONNECT_VERIFICATION_MAX_AGE_IN_MINUTES,
  );
}

export async function lastFranceConnectIdentityUpdate(userId: number) {
  const userFranceConnect = await franceconnect_userinfo.find(userId);
  if (isEmpty(userFranceConnect)) return false;
  return userFranceConnect.updated_at;
}

export async function disconnectFranceConnectIdentity(userId: number) {
  return await runtime
    .as({ type: "user", user_id: userId })
    .disconnectFranceConnect({ user_id: userId });
}

export async function needsFranceConnectIdentityRenewal(userId: number) {
  return !(await hasValidFranceConnectIdentity(userId));
}

export async function updateFranceConnectUserInfo(
  userId: number,
  userInfo: FranceConnectUserInfoResponse,
) {
  const outcome = await runtime
    .as({ type: "user", user_id: userId })
    .connectFranceConnect({ user_id: userId, user_info: userInfo });

  if (outcome.kind === "user_not_found") {
    throw new NotFoundError();
  }

  return (await users.findById(userId))!;
}

export async function getGivenNameOptionsFromFranceConnectIdentity(
  userId: number,
): Promise<string[]> {
  const franceconnectUserinfo = await franceconnect_userinfo.find(userId);

  if (!franceconnectUserinfo) {
    return [];
  }

  return uniq([
    franceconnectUserinfo.given_name,
    ...franceconnectUserinfo.given_name.split(" "),
  ]);
}

export async function getFamilyNameOptionsFromFranceConnectIdentity(
  userId: number,
): Promise<string[]> {
  const franceconnectUserinfo = await franceconnect_userinfo.find(userId);

  if (!franceconnectUserinfo) {
    return [];
  }

  return chain([
    franceconnectUserinfo.family_name,
    franceconnectUserinfo.preferred_username,
  ])
    .compact()
    .uniq()
    .value();
}
