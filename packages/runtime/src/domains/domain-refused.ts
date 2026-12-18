//

import { memberRemoved } from "#src/memberships";
import { procedure } from "#src/procedure";
import { users_organizations } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { getRemovedMembersByDomain } from "@proconnect-gouv/proconnect.identite/services/organization";
import { EmailDomainRejectedVerificationEnum } from "@proconnect-gouv/proconnect.identite/types";
import { and, eq, inArray } from "drizzle-orm";
import * as z from "zod";
import { findMembers, replaceEmailDomain } from "./email-domains.js";

//

const refused = z.object({
  inputs: z.object({
    domain: z.string(),
    verification_type: EmailDomainRejectedVerificationEnum,
  }),
  outcome: z.object({
    email_domain_id: z.number(),
    replaced_verification_types: z.array(z.string()),
  }),
});

export const domainRefused = procedure
  .input(refused.shape.inputs.extend({ organization_id: z.number() }))
  .journal(refused)
  .causes({ "member.removed": memberRemoved.context })
  .mutation(
    async ({ input: { domain, organization_id, verification_type }, tx }) => {
      const organization = await tx.query.organizations.findFirst({
        columns: { id: true },
        where: (table, { eq }) => eq(table.id, organization_id),
      });

      if (!organization) {
        return { kind: "organization_not_found", organization_id } as const;
      }

      const removed_members = getRemovedMembersByDomain({
        domain,
        members: await findMembers(tx, { organization_id }),
      });

      const outcome = await replaceEmailDomain(tx, {
        domain,
        organization_id,
        verification_type,
        verified_at: null,
      });

      if (removed_members.length > 0) {
        await tx.delete(users_organizations).where(
          and(
            eq(users_organizations.organization_id, organization_id),
            inArray(
              users_organizations.user_id,
              removed_members.map(({ user_id }) => user_id),
            ),
          ),
        );
      }

      return {
        journal: {
          caused: removed_members.map(
            ({ is_external, user_id, verification_type }) => ({
              action: "member.removed",
              context: {
                inputs: {},
                outcome: { is_external, verification_type },
              },
              job: "domain.remove_members",
              targets: { organization_id, user_id },
            }),
          ),
          inputs: { domain, verification_type },
          outcome,
          targets: { organization_id },
        },
        kind: "domain_refused",
      } as const;
    },
  );
