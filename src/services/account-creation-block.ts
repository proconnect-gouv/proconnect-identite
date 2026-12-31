import { FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL } from "../config/env";

export const getAccountCreationBlockedUntil = (
  blockedUntil: Date | undefined = FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL,
): Date | null =>
  blockedUntil && blockedUntil.getTime() > Date.now() ? blockedUntil : null;
