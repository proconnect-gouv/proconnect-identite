import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  NotFoundError,
  UserNotFoundError,
} from "@proconnect-gouv/proconnect.identite/errors";
import type {
  AuthenticationResponseJSON,
  RegistrationResponseJSON,
} from "@simplewebauthn/server";
import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  type VerifiedAuthenticationResponse,
  type VerifiedRegistrationResponse,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
  type WebAuthnCredential,
} from "@simplewebauthn/server";
import { eq, sql } from "drizzle-orm";
import { isEmpty } from "lodash-es";
import { AssertionError } from "node:assert";
import { APPLICATION_NAME, HOST, WEBSITE_IDENTIFIER } from "../config/env";
import {
  WebauthnAuthenticationFailedError,
  WebauthnRegistrationFailedError,
} from "../config/errors";
import { context, db } from "../connectors/context";
import { getAuthenticatorFriendlyName } from "../connectors/github-passkey-authenticator-aaguids";
import { formatDate } from "../services/date-format";
import { logger, track } from "../services/log";
import { disableForce2fa, is2FACapable } from "./2fa";

const { authenticators, users } = context.repository;

// Human-readable title for your website
const rpName = APPLICATION_NAME;
// A unique identifier for your website
const rpID = WEBSITE_IDENTIFIER;
// The URL at which registrations and authentications should occur
const origin = HOST;

export const countWebauthnAuthenticatorsForUser = async (user_id: number) => {
  const userAuthenticators = await authenticators.findByUserId(user_id);
  return userAuthenticators.length;
};
export const isWebauthnConfiguredForUser = async (user_id: number) => {
  // ASSERTION: user exists
  await users.getById(user_id);

  const userAuthenticators = await authenticators.findByUserId(user_id);
  return !isEmpty(userAuthenticators);
};
const getAuthenticatorDisplayName = (authenticator: {
  display_name: string | null;
  credential_id: string;
}) => {
  return (
    authenticator.display_name ||
    `Clé ${authenticator.credential_id.substring(0, 10)}`
  );
};
export const getUserAuthenticators = async (email: string) => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new NotFoundError();
  }

  const userAuthenticators = await authenticators.findByUserId(user.id);

  return userAuthenticators.map(
    ({
      credential_id,
      usage_count,
      display_name,
      created_at,
      last_used_at,
      user_verified,
    }) => ({
      credential_id,
      usage_count,
      display_name: getAuthenticatorDisplayName({
        display_name,
        credential_id,
      }),
      created_at: formatDate(created_at),
      last_used_at: last_used_at
        ? formatDate(last_used_at)
        : "pas encore utilisée",
      shows_second_factor_only_label: !user_verified,
    }),
  );
};

export const deleteUserAuthenticator = async (
  email: string,
  credential_id: string,
) => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new NotFoundError();
  }

  const authenticator = await authenticators.find(user.id, credential_id);

  if (isEmpty(authenticator)) {
    throw new NotFoundError();
  }

  const hasBeenDeleted = await authenticators.delete(user.id, credential_id);

  if (!hasBeenDeleted) {
    throw new NotFoundError();
  }

  if (!(await is2FACapable(user.id))) {
    await disableForce2fa(user.id);
  }

  return getAuthenticatorDisplayName(authenticator);
};

export const deleteAllUserAuthenticators = async (user_id: number) => {
  await authenticators.deleteAllByUserId(user_id);

  if (!(await is2FACapable(user_id))) {
    await disableForce2fa(user_id);
  }
};
export const renameUserAuthenticator = async (
  user_id: number,
  credential_id: string,
  display_name: string | null,
) => {
  const authenticator = await authenticators.rename(
    user_id,
    credential_id,
    display_name,
  );

  if (isEmpty(authenticator)) {
    throw new NotFoundError();
  }

  return authenticator;
};
export const getRegistrationOptions = async (email: string) => {
  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new NotFoundError();
  }

  // Retrieve any of the user's previously-registered authenticators
  const userAuthenticators = await authenticators.findByUserId(user.id);

  const registrationOptions = await generateRegistrationOptions({
    rpName,
    rpID,
    userID: new TextEncoder().encode(user.id.toString(10)),
    userName: user.email,
    // Don't prompt users for additional information about the authenticator
    // (Recommended for smoother UX)
    attestationType: "none",
    // Prevent users from re-registering existing authenticators
    excludeCredentials: userAuthenticators.map((authenticator) => ({
      id: authenticator.credential_id,
      type: "public-key",
      // Optional
      transports: authenticator.transports || [],
    })),
    authenticatorSelection: {
      // Will always generate synced passkeys on Android devices,
      // but will consume discoverable credential slots on security keys.
      residentKey: "preferred",
      // Will perform user verification when possible,
      // but will skip any prompts for PIN or local login password when possible.
      // In these instances, user verification can sometimes be false.
      userVerification: "preferred",
    },
  });

  // Remember the challenge for this user
  const updatedUser = await users.update(user.id, {
    current_challenge: registrationOptions.challenge,
  });

  return { updatedUser, registrationOptions };
};

export const verifyRegistration = async ({
  email,
  response,
}: {
  email: string;
  response: RegistrationResponseJSON;
}) => {
  const user = await users.findByEmail(email);

  if (isEmpty(user) || !user.current_challenge) {
    throw new NotFoundError();
  }

  const current_challenge = user.current_challenge;
  // challenge must only be used once
  const updatedUser = await users.update(user.id, { current_challenge: null });

  let verification: VerifiedRegistrationResponse;
  try {
    verification = await verifyRegistrationResponse({
      response,
      expectedChallenge: current_challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      // do not enforce user verification by the authenticator (via PIN, fingerprint, etc...)
      // to authorize usage of fido u2f security keys
      requireUserVerification: false,
    });
  } catch (error) {
    logger.error(error);
    throw new WebauthnRegistrationFailedError();
  }

  const { verified, registrationInfo } = verification;

  if (!verified || isEmpty(registrationInfo)) {
    throw new WebauthnRegistrationFailedError();
  }

  const {
    aaguid,
    credential: {
      counter,
      id: credential_id,
      publicKey: credential_public_key,
      transports,
    },
    credentialDeviceType: credential_device_type,
    credentialBackedUp: credential_backed_up,
    userVerified: user_verified,
  } = registrationInfo;

  const friendlyName = await getAuthenticatorFriendlyName(aaguid);
  const display_name = friendlyName || `Clé ${credential_id.substring(0, 10)}`;

  // Save the authenticator info so that we can get it by user ID later
  await authenticators.create({
    user_id: user.id,
    authenticator: {
      credential_id,
      credential_public_key,
      counter,
      credential_device_type,
      credential_backed_up,
      transports,
      display_name,
      last_used_at: null,
      usage_count: 0,
      user_verified,
    },
  });

  return { userVerified: user_verified, updatedUser, key_name: display_name };
};

export const getAuthenticationOptions = async (
  email: string | undefined,
  isSecondFactorAuthentication: boolean,
) => {
  if (!email) {
    throw new NotFoundError();
  }

  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new UserNotFoundError();
  }

  // Retrieve any of the user's previously registered authenticators
  const userAuthenticators = await authenticators.findByUserId(user.id);

  const authenticationOptions = await generateAuthenticationOptions({
    rpID,
    // Require users to use a previously registered authenticator
    allowCredentials: userAuthenticators.map((authenticator) => ({
      id: authenticator.credential_id,
      type: "public-key",
      transports: authenticator.transports || [],
    })),
    userVerification: isSecondFactorAuthentication ? "discouraged" : "required",
  });

  // Remember the challenge for this user
  const updatedUser = await users.update(user.id, {
    current_challenge: authenticationOptions.challenge,
  });

  return { updatedUser, authenticationOptions };
};

export const verifyAuthentication = async ({
  email,
  response,
  isSecondFactorVerification,
}: {
  email: string | undefined;
  response: AuthenticationResponseJSON;
  isSecondFactorVerification: boolean;
}) => {
  if (!email) {
    throw new NotFoundError();
  }

  const user = await users.findByEmail(email);

  if (isEmpty(user)) {
    throw new NotFoundError();
  }

  if (!user.current_challenge) {
    track("webauthn.authentication.challenge_missing", {});
    throw new NotFoundError();
  }

  const current_challenge = user.current_challenge;
  // challenge must only be used once
  await users.update(user.id, { current_challenge: null });

  // Retrieve an authenticator from the DB that should match the `id` in the returned credential
  const authenticator = await authenticators.find(user.id, response.id);

  if (isEmpty(authenticator)) {
    track("webauthn.authentication.authenticator_not_found", {
      credential_id: response.id,
    });
    throw new NotFoundError("Authenticator not found", {
      cause: new AssertionError({
        message: `Authenticator not found for credential ID ${response.id}`,
        actual: authenticator,
        expected: true,
        operator: "isEmpty",
      }),
    });
  }

  const { credential_public_key, credential_id, counter, transports } =
    authenticator;

  const credential: WebAuthnCredential = {
    id: credential_id,
    counter,
    publicKey: new Uint8Array(credential_public_key),
    transports,
  };
  let verification: VerifiedAuthenticationResponse;
  try {
    verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: current_challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      credential,
      // do not enforce user verification by the authenticator (via PIN, fingerprint, etc...)
      // to authorize usage of fido u2f security keys for second factor authentication
      requireUserVerification: !isSecondFactorVerification,
    });
  } catch (error) {
    track("webauthn.authentication.verification_failed", {
      "error.message": error instanceof Error ? error.message : String(error),
      "error.type": error instanceof Error ? error.name : typeof error,
    });
    throw new WebauthnAuthenticationFailedError(
      "Response verification failed",
      {
        cause: error,
      },
    );
  }

  const { verified, authenticationInfo } = verification;

  if (!verified || isEmpty(authenticationInfo)) {
    throw new WebauthnAuthenticationFailedError(
      "Response verification failed",
      {
        cause: verified
          ? new AssertionError({
              actual: authenticationInfo,
              expected: true,
              operator: "isEmpty",
            })
          : new AssertionError({
              actual: verified,
              expected: true,
              operator: "isEmpty",
            }),
      },
    );
  }

  const {
    credentialID: newCredentialID,
    newCounter,
    userVerified,
  } = authenticationInfo;

  await db
    .update(schema.authenticators)
    .set({
      // for some reason, newCounter is not incremented in authenticationInfo
      counter: newCounter,
      last_used_at: sql`now()`,
      usage_count: sql`${schema.authenticators.usage_count} + 1`,
    })
    .where(eq(schema.authenticators.credential_id, newCredentialID));

  return { userVerified, user };
};
