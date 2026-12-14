import type { MigrationBuilder } from "node-pg-migrate";

//

export async function up(pgm: MigrationBuilder): Promise<void> {
  await pgm.db.query(
    `
WITH removed AS (
  DELETE FROM email_domains ed
  USING email_domains other
  WHERE ed.verification_type = 'not_verified_yet'
    AND other.verification_type = 'official_contact'
    AND other.organization_id = ed.organization_id
    AND other.domain = ed.domain
  RETURNING ed.id, ed.organization_id, ed.domain, ed.verification_type
)
INSERT INTO activity_logs (action, actor_ref, actor_type, app, context, organization_id)
SELECT
  'domain.removed',
  $1,
  'app',
  'proconnect-identite',
  jsonb_build_object(
    'inputs', jsonb_build_object('domain', domain),
    'outcome', jsonb_build_object('email_domain_id', id, 'previous_verification_type', verification_type)
  ),
  organization_id
FROM removed;
`,
    ["migration.delete-pending-rows-of-official-contact-domains"],
  );
}

export async function down(_pgm: MigrationBuilder): Promise<void> {}
