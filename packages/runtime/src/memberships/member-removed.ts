//

import { procedure } from "#src/procedure";
import { users_organizations } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { and, eq } from "drizzle-orm";
import * as z from "zod";

//

const removed = z.object({
  inputs: z.object({}),
  outcome: z.object({
    is_external: z.boolean(),
    verification_type: z.string(),
  }),
});

export const memberRemoved = procedure
  .input(
    removed.shape.inputs.extend({
      organization_id: z.number(),
      user_id: z.number(),
    }),
  )
  .journal(removed)
  .mutation(async ({ input: { organization_id, user_id }, tx }) => {
    const [previous] = await tx
      .delete(users_organizations)
      .where(
        and(
          eq(users_organizations.organization_id, organization_id),
          eq(users_organizations.user_id, user_id),
        ),
      )
      .returning({
        is_external: users_organizations.is_external,
        verification_type: users_organizations.verification_type,
      });

    if (!previous) {
      return {
        kind: "membership_not_found",
        organization_id,
        user_id,
      } as const;
    }

    return {
      journal: {
        inputs: {},
        outcome: previous,
        targets: { organization_id, user_id },
      },
      kind: "member_removed",
      previous,
    } as const;
  });
