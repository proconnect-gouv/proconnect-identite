//

import { procedure } from "#src/procedure";
import { createIdentiteRuntime } from "#src/runtime";
import { createTestDatabase, readActivityLogs } from "#testing";
import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { eq } from "drizzle-orm";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as z from "zod";

//

async function given() {
  const db = await createTestDatabase();
  await db.insert(schema.users).values({
    created_at: new Date("4444-04-04"),
    email: "jean.valjean@republic.fr",
    encrypted_password: "old-hash",
    id: 1,
    updated_at: new Date("4444-04-04"),
  });
  await db.insert(schema.organizations).values({
    created_at: "4444-04-04",
    id: 1,
    siret: "21340126800130",
    updated_at: "4444-04-04",
  });
  await db.insert(schema.users_organizations).values({
    created_at: "4444-04-04",
    organization_id: 1,
    updated_at: "4444-04-04",
    user_id: 1,
    verification_type: "no_validation_means_available",
  });
  return {
    db,
    journal: () => readActivityLogs(db),
    runtime: createIdentiteRuntime({
      app: "proconnect-identite",
      db,
      procedures: { user: { password_changed: jobRenamed } },
    }).as({ type: "user", user_id: 1 }),
    users: () => db.query.users.findMany(),
  };
}

// mirrors the published user.password_changed activity schema
const renamed = z.object({
  inputs: z.object({
    source: z.enum(["reset_password", "signup"]),
  }),
  outcome: z.object({
    previous: z.object({ email_verified: z.boolean() }),
  }),
});

const jobRenamed = procedure
  .input(
    renamed.shape.inputs.extend({
      job: z.string(),
      secret: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(renamed)
  .mutation(async ({ input, tx }) => {
    const { job, secret, user_id } = input;
    if (job === "unchanged") return { kind: "job_unchanged" } as const;
    const [previous] = await tx
      .select({ email_verified: schema.users.email_verified })
      .from(schema.users)
      .where(eq(schema.users.id, user_id));
    await tx
      .update(schema.users)
      .set({ encrypted_password: secret, job })
      .where(eq(schema.users.id, user_id));
    if (job === "explode") throw new Error("boom");
    return {
      journal: {
        // the whole call leaks the secret unless the journal schema strips it
        inputs: input,
        // the whole row leaks the old hash unless the context schema strips it
        outcome: { previous: { email_verified: previous.email_verified } },
        targets: { user_id },
      },
      kind: "job_renamed",
    } as const;
  });

describe("procedure", () => {
  it("✅ journals what the journal schema declares, never the rest of the call", async () => {
    const { journal, runtime } = await given();

    const outcome = await runtime.user.password_changed.mutate({
      job: "baker",
      secret: "new-hash",
      source: "signup",
      user_id: 1,
    });

    assert.deepEqual(outcome, { activity_id: 1, kind: "job_renamed" });
    const [row] = await journal();
    assert.deepEqual(row?.context, {
      inputs: { source: "signup" },
      outcome: { previous: { email_verified: false } },
    });
    assert.equal(JSON.stringify(row).includes("hash"), false);
  });

  it("❎ writes nothing for an outcome without a journal", async () => {
    const { journal, runtime } = await given();

    const outcome = await runtime.user.password_changed.mutate({
      job: "unchanged",
      secret: "new-hash",
      source: "signup",
      user_id: 1,
    });

    assert.deepEqual(outcome, { kind: "job_unchanged" });
    assert.deepEqual(await journal(), []);
  });

  it("❎ rolls back the state write when the mutation throws", async () => {
    const { journal, runtime, users } = await given();

    await assert.rejects(
      runtime.user.password_changed.mutate({
        job: "explode",
        secret: "new-hash",
        source: "signup",
        user_id: 1,
      }),
      /boom/,
    );

    const [user] = await users();
    assert.equal(user?.encrypted_password, "old-hash");
    assert.deepEqual(await journal(), []);
  });

  it("❎ rejects invalid input before touching the database", async () => {
    const { journal, runtime } = await given();

    await assert.rejects(
      runtime.user.password_changed.mutate({
        job: "baker",
        source: "signup",
        user_id: 1,
      } as never),
      z.ZodError,
    );

    assert.deepEqual(await journal(), []);
  });

  it("✅ composes with a shared procedure in the same transaction", async () => {
    const { db, journal, users } = await given();
    const quitAndExplode = procedure
      .input(z.object({}))
      .journal(z.object({ inputs: z.object({}), outcome: z.object({}) }))
      .mutation(async ({ actor, tx }) => {
        await createIdentiteRuntime({ app: "proconnect-identite", db: tx })
          .as(actor)
          .user.deleted.mutate({ user_id: 1 });
        throw new Error("after the nested procedure");
      });

    await assert.rejects(
      createIdentiteRuntime({
        app: "proconnect-identite",
        db,
        procedures: { user: { force_2fa_disabled: quitAndExplode } },
      })
        .as({ type: "user", user_id: 1 })
        .user.force_2fa_disabled.mutate({}),
      /after the nested procedure/,
    );

    assert.equal((await users()).length, 1);
    assert.deepEqual(await journal(), []);
  });

  it("❎ rolls back the state write and every row when a caused action is unknown", async () => {
    const { db, journal, users } = await given();
    const renameAndCause = procedure
      .input(z.object({}))
      .journal(z.object({ inputs: z.object({}), outcome: z.object({}) }))
      .mutation(async ({ tx }) => {
        await tx
          .update(schema.users)
          .set({ job: "baker" })
          .where(eq(schema.users.id, 1));
        return {
          journal: {
            caused: [
              {
                action: "member.unknown",
                context: { inputs: {}, outcome: {} },
                job: "test.cause",
                targets: { user_id: 1 },
              },
            ],
            inputs: {},
            outcome: {},
            targets: { user_id: 1 },
          },
          kind: "renamed",
        } as const;
      });

    await assert.rejects(
      createIdentiteRuntime({
        app: "proconnect-identite",
        db,
        procedures: { test: { rename: renameAndCause } },
      })
        .as({ type: "user", user_id: 1 })
        .test.rename.mutate({}),
      /unknown action member\.unknown/,
    );

    const [user] = await users();
    assert.equal(user?.job, null);
    assert.deepEqual(await journal(), []);
  });
});
