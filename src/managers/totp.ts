import { NotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import { isEmpty } from "lodash-es";
import { Secret, TOTP } from "otpauth";
import qrcode from "qrcode";
import { APPLICATION_NAME, SYMMETRIC_ENCRYPTION_KEY } from "../config/env";
import { InvalidTotpTokenError } from "../config/errors";
import { context } from "../connectors/context";
import {
  decryptSymmetric,
  encryptSymmetric,
} from "../services/symmetric-encryption";
import { disableForce2fa, is2FACapable } from "./2fa";

export const DEFAULT_TOTP_DISPLAY_NAME = "Application d’authentification";

const { users } = context.repository;

export const generateTotpRegistrationOptions = async (
  email: string,
  existingTotpKey: string | null,
) => {
  const totpKey = existingTotpKey ?? new Secret({ size: 32 }).base32;

  const totp = new TOTP({
    issuer: APPLICATION_NAME,
    label: email,
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: totpKey,
  });

  const uri = totp.toString();

  // lower case for easier usage (no caps lock required)
  // add a space every 4 char for better readability
  const humanReadableTotpKey = totpKey
    .toLowerCase()
    .replace(/.{4}(?=.)/g, "$& ");

  const qrCodeDataUrl = await new Promise((resolve, reject) => {
    qrcode.toDataURL(uri, (error, url) => {
      if (error) {
        reject(error);
      } else {
        resolve(url);
      }
    });
  });

  return { totpKey, humanReadableTotpKey, qrCodeDataUrl };
};

export const confirmTotpRegistration = async (
  user_id: number,
  temporaryTotpKey: string | undefined,
  totpToken: string,
  totp_display_name: string | null = DEFAULT_TOTP_DISPLAY_NAME,
) => {
  // ASSERTION: user exists
  await users.getById(user_id);

  if (!temporaryTotpKey) {
    throw new InvalidTotpTokenError();
  }

  const totp = new TOTP({
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: temporaryTotpKey,
  });

  const delta = totp.validate({ token: totpToken, window: 2 });
  if (delta === null) {
    throw new InvalidTotpTokenError();
  }

  const encrypted_totp_key = encryptSymmetric(
    SYMMETRIC_ENCRYPTION_KEY,
    temporaryTotpKey,
  );

  return await users.update(user_id, {
    encrypted_totp_key,
    totp_display_name,
    totp_key_verified_at: new Date(),
  });
};

export const deleteTotpConfiguration = async (
  user_id: number,
  reason: "account_recovery" | "totp_removed",
) => {
  let user = await users.getById(user_id);

  user = await users.update(user_id, {
    encrypted_totp_key: null,
    totp_display_name: null,
    totp_key_verified_at: null,
  });

  if (!(await is2FACapable(user_id))) {
    user = await disableForce2fa(user_id, reason);
  }

  return user;
};

export const renameTotpConfiguration = async (
  user_id: number,
  totp_display_name: string | null,
) => {
  if (!(await isTotpConfiguredForUser(user_id))) {
    throw new NotFoundError();
  }

  return await users.update(user_id, { totp_display_name });
};

export const isTotpConfiguredForUser = async (user_id: number) => {
  const user = await users.getById(user_id);
  return !isEmpty(user.encrypted_totp_key);
};

export const authenticateWithTotp = async (user_id: number, token: string) => {
  const user = await users.getById(user_id);
  const decryptedTotpKey = decryptSymmetric(
    SYMMETRIC_ENCRYPTION_KEY,
    user.encrypted_totp_key,
  );

  const totp = new TOTP({
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: decryptedTotpKey,
  });

  const delta = totp.validate({ token, window: 2 });
  if (delta === null) {
    throw new InvalidTotpTokenError();
  }

  return user;
};
