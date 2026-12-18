//

import { procedure } from "#src/procedure";
import { users_organizations } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  LinkEnum,
  SuperWeakLinkEnum,
} from "@proconnect-gouv/proconnect.identite/types";
import { and, eq, sql } from "drizzle-orm";
import * as z from "zod";

//

const updated = z.object({
  inputs: z.object({
    is_external: z.boolean().optional(),
    renew_verification: z.boolean().optional(),
    verification_type: LinkEnum.optional(),
  }),
  outcome: z.object({
    previous: z.object({
      is_external: z.boolean(),
      verification_type: z.string(),
    }),
  }),
});

export const memberUpdated = procedure
  .input(
    updated.shape.inputs.extend({
      organization_id: z.number(),
      user_id: z.number(),
    }),
  )
  .journal(updated)
  .mutation(
    async ({
      input: {
        is_external,
        organization_id,
        renew_verification,
        user_id,
        verification_type,
      },
      tx,
    }) => {
      const link = and(
        eq(users_organizations.organization_id, organization_id),
        eq(users_organizations.user_id, user_id),
      );
      const [previous] = await tx
        .select({
          is_external: users_organizations.is_external,
          verification_type: users_organizations.verification_type,
        })
        .from(users_organizations)
        .where(link)
        .for("update");

      if (!previous) {
        return {
          kind: "membership_not_found",
          organization_id,
          user_id,
        } as const;
      }

      if (
        renew_verification !== true &&
        (is_external ?? previous.is_external) === previous.is_external &&
        (verification_type ?? previous.verification_type) ===
          previous.verification_type
      ) {
        return {
          kind: "membership_unchanged",
          organization_id,
          user_id,
        } as const;
      }

      const fields = {
        ...(is_external === undefined ? {} : { is_external }),
        ...(verification_type === undefined ? {} : { verification_type }),
      };
      const verified_type =
        renew_verification === true
          ? (verification_type ?? previous.verification_type)
          : verification_type;

      await tx
        .update(users_organizations)
        .set({
          ...fields,
          ...(verified_type === undefined
            ? {}
            : {
                verified_at: SuperWeakLinkEnum.safeParse(verified_type).success
                  ? null
                  : sql`now()`,
              }),
          updated_at: sql`now()`,
        })
        .where(link);

      return {
        journal: {
          inputs: { is_external, renew_verification, verification_type },
          outcome: { previous },
          targets: { organization_id, user_id },
        },
        kind: "member_updated",
        previous,
      } as const;
    },
  );
