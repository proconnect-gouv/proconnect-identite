import type { MigrationBuilder } from "node-pg-migrate";

// Rewrites the pre-#2463 `user.info_changed` rows (context { inputs, outcome: { previous } },
// both full user-information objects) into the published shape (inputs: {}, outcome: { next, previous }
// each holding only the fields whose value changed). Exported so a test can replay it.
export const REWRITE_USER_INFO_CHANGED_SQL = `
UPDATE activity_logs
SET context = jsonb_build_object(
  'inputs', '{}'::jsonb,
  'outcome', jsonb_build_object(
    'next',
    (CASE WHEN context#>>'{inputs,family_name}' IS DISTINCT FROM context#>>'{outcome,previous,family_name}'
          THEN jsonb_build_object('family_name', context->'inputs'->'family_name') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,given_name}' IS DISTINCT FROM context#>>'{outcome,previous,given_name}'
          THEN jsonb_build_object('given_name', context->'inputs'->'given_name') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,job}' IS DISTINCT FROM context#>>'{outcome,previous,job}'
          THEN jsonb_build_object('job', context->'inputs'->'job') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,phone_number}' IS DISTINCT FROM context#>>'{outcome,previous,phone_number}'
          THEN jsonb_build_object('phone_number', context->'inputs'->'phone_number') ELSE '{}'::jsonb END),
    'previous',
    (CASE WHEN context#>>'{inputs,family_name}' IS DISTINCT FROM context#>>'{outcome,previous,family_name}'
          THEN jsonb_build_object('family_name', context->'outcome'->'previous'->'family_name') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,given_name}' IS DISTINCT FROM context#>>'{outcome,previous,given_name}'
          THEN jsonb_build_object('given_name', context->'outcome'->'previous'->'given_name') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,job}' IS DISTINCT FROM context#>>'{outcome,previous,job}'
          THEN jsonb_build_object('job', context->'outcome'->'previous'->'job') ELSE '{}'::jsonb END)
      || (CASE WHEN context#>>'{inputs,phone_number}' IS DISTINCT FROM context#>>'{outcome,previous,phone_number}'
          THEN jsonb_build_object('phone_number', context->'outcome'->'previous'->'phone_number') ELSE '{}'::jsonb END)
  )
)
WHERE action = 'user.info_changed'
  AND NOT (context -> 'outcome' ? 'next')
  AND context -> 'outcome' ? 'previous';
`;

export async function up(pgm: MigrationBuilder): Promise<void> {
  await pgm.db.query(REWRITE_USER_INFO_CHANGED_SQL);
}

export async function down(_pgm: MigrationBuilder): Promise<void> {
  // Lossy: the old rows carry each changed field in value/previous only; the
  // unchanged fields and the full pre-change inputs no longer exist to restore.
  console.warn(
    "user_info_changed activity_logs rewrite cannot be reversed: unchanged fields were dropped.",
  );
}
