//

import { createApiEntrepriseClient } from "@proconnect-gouv/proconnect.api_entreprise/api";
import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  getOrganizationInfoFactory,
  toPartialOrganization,
} from "@proconnect-gouv/proconnect.identite/managers/organization";
import { sql } from "drizzle-orm";
import { isDate, isEmpty, toInteger } from "lodash-es";
import type { Pool } from "pg";
import { match } from "ts-pattern";
import { apiEntrepriseOpenApiTestClient } from "../src/connectors/api-entreprise";
import { RegistreNationalEntreprisesTestClient } from "../src/connectors/api-rne";
import { db } from "../src/connectors/context";
import { getDatabaseConnection } from "../src/connectors/postgres";
import { FetchError } from "../src/connectors/request";
import { logger } from "../src/services/log";
import {
  getDurationInMilliseconds,
  humanReadableDuration,
  isOrganizationInfo,
} from "../src/services/script-helpers";

//
const DINUM_SIRET = "13002526500013";

export const getOrganizationInfo = getOrganizationInfoFactory(
  createApiEntrepriseClient(
    apiEntrepriseOpenApiTestClient,
    "🎭 Organization info script 🎭",
    DINUM_SIRET,
  ),
  RegistreNationalEntreprisesTestClient,
);

// ex: for public insee subscription the script can be run like so:
// npm run update-organization-info 2000
const rateInMsFromArgs = toInteger(process.argv[2]);
const maxInseeCallRateInMs = rateInMsFromArgs !== 0 ? rateInMsFromArgs : 250;

(async () => {
  logger.info("Start updating organization info...");
  let connection: Pool;
  let i = 0;

  try {
    connection = getDatabaseConnection();

    // 0. estimate execution time
    const {
      rows: [{ count }],
    } = await connection.query(
      `
    SELECT COUNT(*) FROM organizations WHERE organization_info_fetched_at IS NULL`,
      [],
    );

    // 50ms is an estimated additional delay from insee API
    const estimatedExecutionTimeInMilliseconds =
      Math.max(maxInseeCallRateInMs, 320) * toInteger(count);
    logger.info("");
    logger.info(
      "\x1b[33m",
      `Estimated execution time is ${humanReadableDuration(
        estimatedExecutionTimeInMilliseconds,
      )}`,
      "\x1b[0m",
    );
    logger.info("");

    while (true) {
      const start = process.hrtime();

      // 1. get an organization
      const { rows: results } = await connection.query(
        `
          SELECT id, siret, organization_info_fetched_at
          FROM organizations
          ORDER BY id LIMIT 1 OFFSET $1`,
        [i],
      );
      if (isEmpty(results)) {
        break;
      }
      const [{ id, siret, organization_info_fetched_at }] = results;

      if (isDate(organization_info_fetched_at)) {
        i++;
        continue;
      }

      // 2. fetch organization info
      logger.info(`${i}: fetching info for ${siret} (id: ${id})...`);
      let organizationInfo: any = {};
      try {
        organizationInfo = match(await getOrganizationInfo(siret))
          .with({ kind: "api_entreprise_failed" }, ({ exception }) => {
            throw exception;
          })
          .with({ kind: "found" }, ({ organization_info, rne }) => {
            if (rne.kind === "failed") {
              logger.warn(
                "api_rne.company_request.failed",
                { siret },
                rne.exception,
              );
            }
            return organization_info;
          })
          .with({ kind: "invalid_siret" }, ({ exception }) => {
            throw exception;
          })
          .with({ kind: "not_diffusible" }, () => {
            throw new Error("not_diffusible");
          })
          .exhaustive();
        if (!isOrganizationInfo(organizationInfo)) {
          throw new Error("not found");
        }

        if (organizationInfo.siret !== siret) {
          organizationInfo = undefined;
          throw new Error("invalid response from sirene API");
        }
      } catch (error) {
        logger.info(
          "\x1b[31m",
          `Error while fetching data for: ${siret}`,
          "\x1b[0m",
        );
        logger.error(`Error while fetching data for: ${siret}`);
        logger.error(error instanceof FetchError ? error.message : error);
        logger.error("");
      }

      // 3. update the organization
      if (isOrganizationInfo(organizationInfo)) {
        logger.info(`libelle: ${organizationInfo.libelle}`);
        await db
          .insert(schema.organizations)
          .values({
            ...toPartialOrganization(organizationInfo),
            created_at: sql`now()`,
            organization_info_fetched_at: sql`now()`,
            updated_at: sql`now()`,
          })
          .onConflictDoUpdate({
            set: {
              ...toPartialOrganization(organizationInfo),
              organization_info_fetched_at: sql`now()`,
              updated_at: sql`now()`,
            },
            target: schema.organizations.siret,
          });
      }

      // 4. throttle the update
      const durationInMilliseconds = getDurationInMilliseconds(start);
      // we wait 250ms max which allow us to make 4 requests to insee api per seconds
      // this makes 240 request per minute which is the half of our 500 requests per minute quota
      // for 30 000 organizations, this script will run for about 2 hours
      const waitTimeInMilliseconds = Math.max(
        maxInseeCallRateInMs - durationInMilliseconds,
        0,
      );
      await new Promise((resolve) =>
        setTimeout(resolve, waitTimeInMilliseconds),
      );

      // 5. increment index
      i++;
    }

    await connection.end();
    logger.info("");
    logger.info("\x1b[32m", "Update completed!", "\x1b[0m");
  } catch (e) {
    await connection!.end();
    logger.info("");
    logger.info("\x1b[31m", "Update aborted!", "\x1b[0m");
    logger.error(`Unexpected error! The update was interrupted at index ${i}.`);
    logger.error(e);
    process.exit(1);
  }
})();
