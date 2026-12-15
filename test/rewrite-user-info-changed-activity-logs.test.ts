import { PGlite } from "@electric-sql/pglite";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { REWRITE_USER_INFO_CHANGED_SQL } from "../migrations/1795000000000_rewrite-user-info-changed-activity-logs.js";

const ACTIVITY_LOGS_DDL = `
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  action VARCHAR NOT NULL,
  actor_ref VARCHAR NOT NULL,
  actor_type VARCHAR NOT NULL,
  app VARCHAR NOT NULL,
  context JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  interaction_cid VARCHAR,
  moderation_id INTEGER,
  organization_id INTEGER,
  user_id INTEGER
);
`;

async function seed(pg: PGlite) {
  await pg.exec(ACTIVITY_LOGS_DDL);
  await pg.query(
    `INSERT INTO activity_logs (action, actor_ref, actor_type, app, context, user_id)
     VALUES ('user.info_changed', '1', 'User', 'proconnect-identite', $1, 1),
            ('user.info_changed', '1', 'User', 'proconnect-identite', $2, 2),
            ('user.info_changed', '1', 'User', 'proconnect-identite', $3, 3),
            ('user.info_changed', '1', 'User', 'proconnect-identite', $4, 4),
            ('user.info_changed', '1', 'User', 'proconnect-identite', $5, 5)`,
    [
      JSON.stringify({
        inputs: {
          family_name: "dupont",
          given_name: "jeanne",
          job: "ingénieure",
          phone_number: "0123456789",
        },
        outcome: {
          previous: {
            family_name: "nty",
            given_name: "jane",
            job: null,
            phone_number: null,
          },
        },
      }),
      JSON.stringify({
        inputs: {
          family_name: "durand",
          given_name: "paul",
          job: null,
          phone_number: null,
        },
        outcome: {
          previous: {
            family_name: "durand",
            given_name: "paule",
            job: null,
            phone_number: null,
          },
        },
      }),
      JSON.stringify({
        inputs: {
          family_name: "martin",
          given_name: "claire",
          job: "cheffe",
          phone_number: "06",
        },
        outcome: {
          previous: {
            family_name: "martin",
            given_name: "claire",
            job: "cheffe",
            phone_number: "06",
          },
        },
      }),
      JSON.stringify({
        inputs: {
          family_name: "petit",
          given_name: "luc",
          job: null,
          phone_number: null,
        },
        outcome: {
          previous: {
            family_name: "petit",
            given_name: "luc",
            job: "développeur",
            phone_number: null,
          },
        },
      }),
      JSON.stringify({
        inputs: {},
        outcome: {
          next: { given_name: "lea" },
          previous: { given_name: "lena" },
        },
      }),
    ],
  );
}

async function read_contexts(pg: PGlite) {
  const { rows } = await pg.query<{ context: unknown }>(
    `SELECT context FROM activity_logs ORDER BY id`,
  );
  return rows.map(({ context }) => context);
}

describe("rewrite user.info_changed activity logs", () => {
  it("keeps only the changed fields and leaves new-shape rows untouched", async () => {
    const pg = new PGlite();
    await seed(pg);

    await pg.query(REWRITE_USER_INFO_CHANGED_SQL);

    assert.deepEqual(await read_contexts(pg), [
      {
        inputs: {},
        outcome: {
          next: {
            family_name: "dupont",
            given_name: "jeanne",
            job: "ingénieure",
            phone_number: "0123456789",
          },
          previous: {
            family_name: "nty",
            given_name: "jane",
            job: null,
            phone_number: null,
          },
        },
      },
      {
        inputs: {},
        outcome: {
          next: { given_name: "paul" },
          previous: { given_name: "paule" },
        },
      },
      { inputs: {}, outcome: { next: {}, previous: {} } },
      {
        inputs: {},
        outcome: { next: { job: null }, previous: { job: "développeur" } },
      },
      {
        inputs: {},
        outcome: {
          next: { given_name: "lea" },
          previous: { given_name: "lena" },
        },
      },
    ]);
  });
});
