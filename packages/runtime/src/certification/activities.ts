//

import {
  CertificationDirigeantDataSource,
  compareCriteria,
  MatchCriteria,
} from "@proconnect-gouv/proconnect.identite/managers/certification";
import type { IdentityVector } from "@proconnect-gouv/proconnect.identite/types";
import * as z from "zod";

//

const ComparedValue = z.object({
  compared: z.string().nullable(),
  raw: z.string().nullable(),
});

const CloseMatchDiff = z.partialRecord(
  MatchCriteria,
  z.object({ franceconnect: ComparedValue, source: ComparedValue }),
);

export const certificationDirigeantActivities = {
  "certification_dirigeant.certified": z.object({
    inputs: z.object({}),
    outcome: z.object({
      source: CertificationDirigeantDataSource,
    }),
  }),
  "certification_dirigeant.close_matched": z.object({
    inputs: z.object({}),
    outcome: z.object({
      diff: CloseMatchDiff,
      source: CertificationDirigeantDataSource,
    }),
  }),
  "certification_dirigeant.not_covered": z.object({
    inputs: z.object({}),
    outcome: z.object({}),
  }),
  "certification_dirigeant.not_matched": z.object({
    inputs: z.object({}),
    outcome: z.object({
      reason: z.enum(["below_threshold", "no_candidates"]),
      source: CertificationDirigeantDataSource,
    }),
  }),
};

//

export function closeMatchDiff(
  identity: IdentityVector,
  dirigeant: IdentityVector,
): z.output<typeof CloseMatchDiff> {
  return Object.fromEntries(
    compareCriteria(identity, dirigeant)
      .filter(({ matched }) => !matched)
      .map(({ criterion, franceconnect, source }) => [
        criterion,
        { franceconnect, source },
      ]),
  );
}
