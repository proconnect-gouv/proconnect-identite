import {
  authenticators,
  recovery_words,
  users,
} from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  activityContextSchemas,
  procedure,
} from "@proconnect-gouv/proconnect.identite.runtime";
import { UserNotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import { and, eq, isNotNull, sql } from "drizzle-orm";
import { z } from "zod";

const recovered = activityContextSchemas["user.account_recovered"];

export const userAccountRecovered = procedure
  .input(recovered.shape.inputs.extend({ user_id: z.number() }))
  .journal(recovered)
  .mutation(async ({ input: { user_id }, tx }) => {
    const [previous] = await tx
      .select({
        force_2fa: users.force_2fa,
        totp_configured: sql<boolean>`${users.encrypted_totp_key} is not null`,
      })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!previous) throw new UserNotFoundError();

    const removedAuthenticators = await tx
      .delete(authenticators)
      .where(eq(authenticators.user_id, user_id))
      .returning({ credential_id: authenticators.credential_id });

    await tx.delete(recovery_words).where(eq(recovery_words.user_id, user_id));

    await tx
      .update(users)
      .set({
        encrypted_totp_key: null,
        force_2fa: false,
        totp_display_name: null,
        totp_key_verified_at: null,
        updated_at: sql`now()`,
      })
      .where(eq(users.id, user_id));

    return {
      journal: {
        inputs: {},
        outcome: {
          previous: {
            authenticators: removedAuthenticators.length,
            ...previous,
          },
        },
        targets: { user_id },
      },
      kind: "account_recovered",
    } as const;
  });

const disabled = activityContextSchemas["user.force_2fa_disabled"];

export const userForce2faDisabled = procedure
  .input(disabled.shape.inputs.extend({ user_id: z.number() }))
  .journal(disabled)
  .mutation(async ({ input: { reason, user_id }, tx }) => {
    const [user] = await tx
      .update(users)
      .set({ force_2fa: false, updated_at: sql`now()` })
      .where(and(eq(users.id, user_id), eq(users.force_2fa, true)))
      .returning();

    if (!user) return { kind: "force_2fa_unchanged" } as const;

    return {
      journal: { inputs: { reason }, outcome: {}, targets: { user_id } },
      kind: "force_2fa_disabled",
      user,
    } as const;
  });

const enabled = activityContextSchemas["user.force_2fa_enabled"];

export const userForce2faEnabled = procedure
  .input(enabled.shape.inputs.extend({ user_id: z.number() }))
  .journal(enabled)
  .mutation(async ({ input: { user_id }, tx }) => {
    const [user] = await tx
      .update(users)
      .set({ force_2fa: true, updated_at: sql`now()` })
      .where(and(eq(users.id, user_id), eq(users.force_2fa, false)))
      .returning();

    if (!user) return { kind: "force_2fa_unchanged" } as const;

    return {
      journal: { inputs: {}, outcome: {}, targets: { user_id } },
      kind: "force_2fa_enabled",
      user,
    } as const;
  });

const totpAdded = activityContextSchemas["user.totp_added"];

export const userTotpAdded = procedure
  .input(
    totpAdded.shape.inputs.extend({
      encrypted_totp_key: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(totpAdded)
  .mutation(
    async ({
      input: { encrypted_totp_key, totp_display_name, user_id },
      tx,
    }) => {
      const [previous] = await tx
        .select({
          totp_configured: sql<boolean>`${users.encrypted_totp_key} is not null`,
          totp_display_name: users.totp_display_name,
        })
        .from(users)
        .where(eq(users.id, user_id))
        .for("update");

      if (!previous) throw new UserNotFoundError();

      const [user] = await tx
        .update(users)
        .set({
          encrypted_totp_key,
          totp_display_name,
          totp_key_verified_at: sql`now()`,
          updated_at: sql`now()`,
        })
        .where(eq(users.id, user_id))
        .returning();

      return {
        journal: {
          inputs: { totp_display_name },
          outcome: { previous },
          targets: { user_id },
        },
        kind: "totp_added",
        user,
      } as const;
    },
  );

const totpRemoved = activityContextSchemas["user.totp_removed"];

export const userTotpRemoved = procedure
  .input(totpRemoved.shape.inputs.extend({ user_id: z.number() }))
  .journal(totpRemoved)
  .mutation(async ({ input: { user_id }, tx }) => {
    const [previous] = await tx
      .select({ totp_display_name: users.totp_display_name })
      .from(users)
      .where(and(eq(users.id, user_id), isNotNull(users.encrypted_totp_key)))
      .for("update");

    if (!previous) return { kind: "totp_unchanged" } as const;

    const [user] = await tx
      .update(users)
      .set({
        encrypted_totp_key: null,
        totp_display_name: null,
        totp_key_verified_at: null,
        updated_at: sql`now()`,
      })
      .where(eq(users.id, user_id))
      .returning();

    return {
      journal: { inputs: {}, outcome: { previous }, targets: { user_id } },
      kind: "totp_removed",
      user,
    } as const;
  });
