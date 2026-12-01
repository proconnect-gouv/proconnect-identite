import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { NotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import { and, eq, isNotNull, sql } from "drizzle-orm";
import { isEmpty } from "lodash-es";
import { Secret, TOTP } from "otpauth";
import qrcode from "qrcode";
import { APPLICATION_NAME, SYMMETRIC_ENCRYPTION_KEY } from "../config/env";
import { InvalidTotpTokenError } from "../config/errors";
import { context, db, runtime } from "../connectors/context";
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

  const { user } = await runtime
    .as({ type: "user", user_id })
    .user.totp_added.mutate({
      encrypted_totp_key,
      totp_display_name,
      user_id,
    });

  return user;
};

export const deleteTotpConfiguration = async (user_id: number) => {
  const outcome = await runtime
    .as({ type: "user", user_id })
    .user.totp_removed.mutate({ user_id });
  let user =
    outcome.kind === "totp_removed"
      ? outcome.user
      : await users.getById(user_id);

  if (!(await is2FACapable(user_id))) {
    user = await disableForce2fa(user_id, "totp_removed");
  }

  return user;
};

export const renameTotpConfiguration = async (
  user_id: number,
  totp_display_name: string | null,
) => {
  const [user] = await db
    .update(schema.users)
    .set({ totp_display_name, updated_at: sql`now()` })
    .where(
      and(
        eq(schema.users.id, user_id),
        isNotNull(schema.users.encrypted_totp_key),
      ),
    )
    .returning();

  if (!user) throw new NotFoundError();

  return user;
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
