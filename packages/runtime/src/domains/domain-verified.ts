//

import { membershipActivities } from "#src/memberships";
import { procedure } from "#src/procedure";
import { users_organizations } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { getPromotedMembersByDomain } from "@proconnect-gouv/proconnect.identite/services/organization";
import {
  EmailDomainApprovedVerificationEnum,
  LinkEnum,
} from "@proconnect-gouv/proconnect.identite/types";
import { and, eq, inArray, sql } from "drizzle-orm";
import * as z from "zod";
import { findMembers, replaceEmailDomain } from "./email-domains.js";

//

const verified = z.object({
  inputs: z.object({
    domain: z.string(),
    verification_type: EmailDomainApprovedVerificationEnum,
  }),
  outcome: z.object({
    email_domain_id: z.number(),
    replaced_verification_types: z.array(z.string()),
  }),
});

export const domainVerified = procedure
  .input(verified.shape.inputs.extend({ organization_id: z.number() }))
  .journal(verified)
  .causes({ "member.promoted": membershipActivities["member.promoted"] })
  .mutation(
    async ({ input: { domain, organization_id, verification_type }, tx }) => {
      const organization = await tx.query.organizations.findFirst({
        columns: { id: true },
        where: (table, { eq }) => eq(table.id, organization_id),
      });

      if (!organization) {
        return { kind: "organization_not_found", organization_id } as const;
      }

      const promoted_members = getPromotedMembersByDomain({
        domain,
        members: await findMembers(tx, { organization_id }),
      });

      const { email_domain_id, replaced_verification_types } =
        await replaceEmailDomain(tx, {
          domain,
          organization_id,
          verification_type,
          verified_at: sql`now()`,
        });

      if (promoted_members.length > 0) {
        await tx
          .update(users_organizations)
          .set({
            updated_at: sql`now()`,
            verification_type: LinkEnum.enum.domain,
          })
          .where(
            and(
              eq(users_organizations.organization_id, organization_id),
              inArray(
                users_organizations.user_id,
                promoted_members.map(({ user_id }) => user_id),
              ),
            ),
          );
      }

      return {
        email_domain_id,
        journal: {
          caused: promoted_members.map(({ user_id, verification_type }) => ({
            action: "member.promoted",
            context: {
              inputs: { previous_verification_type: verification_type },
              outcome: { verification_type: LinkEnum.enum.domain },
            },
            job: "domain.promote_members",
            targets: { organization_id, user_id },
          })),
          inputs: { domain, verification_type },
          outcome: { email_domain_id, replaced_verification_types },
          targets: { organization_id },
        },
        kind: "domain_verified",
        promoted_user_ids: promoted_members.map(({ user_id }) => user_id),
        replaced_verification_types,
      } as const;
    },
  );
