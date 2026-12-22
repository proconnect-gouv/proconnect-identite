import type { Request } from "express";
import { SYMMETRIC_ENCRYPTION_KEY } from "../../config/env";
import {
  SymmetricEncryptionError,
  UserNotLoggedInError,
} from "../../config/errors";
import {
  decryptSymmetric,
  encryptSymmetric,
} from "../../services/symmetric-encryption";
import { isWithinAuthenticatedSession } from "./authenticated";

export const setTemporaryTotpKey = (req: Request, totpKey: string) => {
  if (!isWithinAuthenticatedSession(req.session)) {
    throw new UserNotLoggedInError();
  }

  req.session.temporaryEncryptedTotpKey = encryptSymmetric(
    SYMMETRIC_ENCRYPTION_KEY,
    totpKey,
  );
};
export const getTemporaryTotpKey = (req: Request) => {
  if (!isWithinAuthenticatedSession(req.session)) {
    throw new UserNotLoggedInError();
  }

  if (!req.session.temporaryEncryptedTotpKey) {
    return null;
  }

  try {
    return decryptSymmetric(
      SYMMETRIC_ENCRYPTION_KEY,
      req.session.temporaryEncryptedTotpKey,
    );
  } catch (error) {
    // The key was encrypted with a key that has since been removed from
    // SYMMETRIC_ENCRYPTION_KEY: drop it so that the user starts again
    // instead of getting an error on every page load.
    if (error instanceof SymmetricEncryptionError) {
      deleteTemporaryTotpKey(req);
      return null;
    }
    throw error;
  }
};
export const deleteTemporaryTotpKey = (req: Request) => {
  delete req.session.temporaryEncryptedTotpKey;
};
