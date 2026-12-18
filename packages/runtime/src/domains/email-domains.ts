//

import type { IdentiteTransaction } from "#src/database";
import { email_domains } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  EmailDomainApprovedVerificationValues,
  EmailDomainPendingVerificationValues,
  EmailDomainRejectedVerificationValues,
  type EmailDomainNoPendingVerificationType,
} from "@proconnect-gouv/proconnect.identite/types";
import { and, eq, inArray, type SQL } from "drizzle-orm";

//

export async function findMembers(
  tx: IdentiteTransaction,
  { organization_id }: { organization_id: number },
) {
  const memberships = await tx.query.users_organizations.findMany({
    columns: { is_external: true, user_id: true, verification_type: true },
    where: (table, { eq }) => eq(table.organization_id, organization_id),
    with: { user: { columns: { email: true } } },
  });

  return memberships.map(
    ({ is_external, user: { email }, user_id, verification_type }) => ({
      email,
      is_external,
      user_id,
      verification_type,
    }),
  );
}

export async function replaceEmailDomain(
  tx: IdentiteTransaction,
  {
    domain,
    organization_id,
    verification_type,
    verified_at,
  }: {
    domain: string;
    organization_id: number;
    verification_type: EmailDomainNoPendingVerificationType;
    verified_at: SQL | null;
  },
) {
  const replaced = await tx
    .delete(email_domains)
    .where(
      and(
        eq(email_domains.organization_id, organization_id),
        eq(email_domains.domain, domain),
        inArray(email_domains.verification_type, [
          ...EmailDomainApprovedVerificationValues,
          ...EmailDomainPendingVerificationValues,
          ...EmailDomainRejectedVerificationValues,
        ]),
      ),
    )
    .returning({ verification_type: email_domains.verification_type });

  const [email_domain] = await tx
    .insert(email_domains)
    .values({ domain, organization_id, verification_type, verified_at })
    .returning({ id: email_domains.id });

  return {
    email_domain_id: email_domain.id,
    replaced_verification_types: replaced.map(
      ({ verification_type }) => verification_type,
    ),
  };
}
