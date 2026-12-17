// Re-encrypt every users.encrypted_totp_key with the first key of
// SYMMETRIC_ENCRYPTION_KEY, so that the previous keys can be removed.
//
// usage:
//   npm run reencrypt-totp-keys -- --dry-run   # only count, write nothing
//   npm run reencrypt-totp-keys
//
// The script can be run several times: keys already encrypted with the first
// key are skipped. Run it once SYMMETRIC_ENCRYPTION_KEY=new,old is deployed,
// and remove the old key only when it reports 0 failure.

import { SYMMETRIC_ENCRYPTION_KEY } from "../src/config/env";
import { getDatabaseConnection } from "../src/connectors/postgres";
import { logger } from "../src/services/log";
import { reencryptSymmetric } from "../src/services/symmetric-encryption";

const PROGRESS_LOG_INTERVAL = 5000;
const isDryRun = process.argv.includes("--dry-run");

const connection = getDatabaseConnection();

const stats = {
  alreadyUpToDate: 0,
  reencrypted: 0,
  changedConcurrently: 0,
  failedUserIds: [] as number[],
};

try {
  if (SYMMETRIC_ENCRYPTION_KEY.length < 2) {
    logger.warn(
      "SYMMETRIC_ENCRYPTION_KEY holds a single key: there is nothing to re-encrypt.",
    );
  }

  logger.info(
    `${isDryRun ? "[dry run] " : ""}Re-encrypting TOTP keys with the first of ${SYMMETRIC_ENCRYPTION_KEY.length} keys...`,
  );

  const { rows } = await connection.query<{
    id: number;
    encrypted_totp_key: string;
  }>(
    `
    SELECT id, encrypted_totp_key
    FROM users
    WHERE encrypted_totp_key IS NOT NULL
    ORDER BY id`,
  );
  logger.info(`${rows.length} users have a TOTP key.`);

  for (const [index, { id, encrypted_totp_key }] of rows.entries()) {
    if (index > 0 && index % PROGRESS_LOG_INTERVAL === 0) {
      logger.info(`Processed ${index} / ${rows.length} users...`);
    }

    let reencrypted: string | null;
    try {
      reencrypted = reencryptSymmetric(
        SYMMETRIC_ENCRYPTION_KEY,
        encrypted_totp_key,
      );
    } catch (error) {
      // pass the error itself to log the reason of every key that failed
      logger.error(`User ${id}: cannot decrypt the TOTP key:`, error);
      stats.failedUserIds.push(id);
      continue;
    }

    if (reencrypted === null) {
      stats.alreadyUpToDate++;
      continue;
    }

    if (isDryRun) {
      stats.reencrypted++;
      continue;
    }

    // Only update if the TOTP key did not change since it was read,
    // e.g. because the user reconfigured or deleted it meanwhile.
    const { rowCount } = await connection.query(
      `
      UPDATE users
      SET encrypted_totp_key = $1
      WHERE id = $2 AND encrypted_totp_key = $3`,
      [reencrypted, id, encrypted_totp_key],
    );
    if (rowCount === 1) {
      stats.reencrypted++;
    } else {
      stats.changedConcurrently++;
    }
  }

  logger.info(
    [
      `${isDryRun ? "[dry run] " : ""}Done.`,
      `Already encrypted with the first key: ${stats.alreadyUpToDate}`,
      `${isDryRun ? "To re-encrypt" : "Re-encrypted"}: ${stats.reencrypted}`,
      `Changed during the run (skipped, run again): ${stats.changedConcurrently}`,
      `Failed: ${stats.failedUserIds.length}${stats.failedUserIds.length ? ` (user ids: ${stats.failedUserIds.join(", ")})` : ""}`,
    ].join("\n"),
  );

  if (stats.failedUserIds.length > 0) process.exitCode = 1;
} finally {
  await connection.end();
}
