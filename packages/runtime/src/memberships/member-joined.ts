//

import { procedure } from "#src/procedure";
import { users_organizations } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { LinkEnum } from "@proconnect-gouv/proconnect.identite/types";
import { sql } from "drizzle-orm";
import * as z from "zod";

//

const joined = z.object({
  inputs: z.object({ is_external: z.boolean(), verification_type: LinkEnum }),
  outcome: z.object({}),
});

export const memberJoined = procedure
  .input(
    joined.shape.inputs.extend({
      organization_id: z.number(),
      user_id: z.number(),
    }),
  )
  .journal(joined)
  .mutation(
    async ({
      input: { is_external, organization_id, user_id, verification_type },
      tx,
    }) => {
      const [membership] = await tx
        .insert(users_organizations)
        .values({
          created_at: sql`now()`,
          is_external,
          organization_id,
          updated_at: sql`now()`,
          user_id,
          verification_type,
          verified_at: sql`now()`,
        })
        .onConflictDoNothing({
          target: [
            users_organizations.user_id,
            users_organizations.organization_id,
          ],
        })
        .returning({
          organization_id: users_organizations.organization_id,
          user_id: users_organizations.user_id,
        });

      if (!membership) {
        return {
          kind: "member_already_exists",
          organization_id,
          user_id,
        } as const;
      }

      return {
        journal: {
          inputs: { is_external, verification_type },
          outcome: {},
          targets: { organization_id, user_id },
        },
        kind: "member_joined",
        membership,
      } as const;
    },
  );
