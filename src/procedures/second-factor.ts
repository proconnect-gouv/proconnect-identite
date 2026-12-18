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

    const usedRecoveryWords = await tx
      .delete(recovery_words)
      .where(eq(recovery_words.user_id, user_id))
      .returning({ user_id: recovery_words.user_id });

    if (usedRecoveryWords.length === 0)
      return { kind: "recovery_words_already_used" } as const;

    const removedAuthenticators = await tx
      .delete(authenticators)
      .where(eq(authenticators.user_id, user_id))
      .returning({ credential_id: authenticators.credential_id });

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
  .mutation(async ({ input: { user_id }, tx }) => {
    const [user] = await tx
      .update(users)
      .set({ force_2fa: false, updated_at: sql`now()` })
      .where(and(eq(users.id, user_id), eq(users.force_2fa, true)))
      .returning();

    if (!user) return { kind: "force_2fa_unchanged" } as const;

    return {
      journal: { inputs: {}, outcome: {}, targets: { user_id } },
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
    const [locked] = await tx
      .select({
        force_2fa: users.force_2fa,
        totp_display_name: users.totp_display_name,
      })
      .from(users)
      .where(and(eq(users.id, user_id), isNotNull(users.encrypted_totp_key)))
      .for("update");

    if (!locked) return { kind: "totp_unchanged" } as const;

    const { force_2fa, ...previous } = locked;
    const force_2fa_disabled =
      force_2fa &&
      (await tx.$count(authenticators, eq(authenticators.user_id, user_id))) ===
        0;

    const [user] = await tx
      .update(users)
      .set({
        encrypted_totp_key: null,
        ...(force_2fa_disabled && { force_2fa: false }),
        totp_display_name: null,
        totp_key_verified_at: null,
        updated_at: sql`now()`,
      })
      .where(eq(users.id, user_id))
      .returning();

    return {
      journal: {
        inputs: {},
        outcome: { force_2fa_disabled, previous },
        targets: { user_id },
      },
      kind: "totp_removed",
      user,
    } as const;
  });

const passkeyAdded = activityContextSchemas["user.passkey_added"];

export const userPasskeyAdded = procedure
  .input(
    passkeyAdded.shape.inputs.extend({
      aaguid: z.string(),
      counter: z.number(),
      credential_backed_up: z.boolean(),
      credential_device_type: z.string(),
      credential_id: z.string(),
      credential_public_key: z.instanceof(Uint8Array),
      display_name: z.string(),
      transports: z.array(z.string()).optional(),
      user_id: z.number(),
      user_verified: z.boolean(),
    }),
  )
  .journal(passkeyAdded)
  .mutation(
    async ({ input: { aaguid, transports, user_id, ...passkey }, tx }) => {
      await tx
        .insert(authenticators)
        .values({ ...passkey, transports: transports ?? null, user_id });

      const { credential_id, display_name } = passkey;
      return {
        journal: {
          inputs: {},
          outcome: { aaguid, credential_id, display_name },
          targets: { user_id },
        },
        kind: "passkey_added",
      } as const;
    },
  );

const passkeyRemoved = activityContextSchemas["user.passkey_removed"];

export const userPasskeyRemoved = procedure
  .input(
    passkeyRemoved.shape.inputs.extend({
      credential_id: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(passkeyRemoved)
  .mutation(async ({ input: { credential_id, user_id }, tx }) => {
    const [user] = await tx
      .select({
        force_2fa: users.force_2fa,
        totp_configured: sql<boolean>`${users.encrypted_totp_key} is not null`,
      })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!user) return { kind: "passkey_not_found" } as const;

    const [previous] = await tx
      .delete(authenticators)
      .where(
        and(
          eq(authenticators.user_id, user_id),
          eq(authenticators.credential_id, credential_id),
        ),
      )
      .returning({
        credential_id: authenticators.credential_id,
        display_name: authenticators.display_name,
      });

    if (!previous) return { kind: "passkey_not_found" } as const;

    const force_2fa_disabled =
      user.force_2fa &&
      !user.totp_configured &&
      (await tx.$count(authenticators, eq(authenticators.user_id, user_id))) ===
        0;

    if (force_2fa_disabled) {
      await tx
        .update(users)
        .set({ force_2fa: false, updated_at: sql`now()` })
        .where(eq(users.id, user_id));
    }

    return {
      journal: {
        inputs: {},
        outcome: { force_2fa_disabled, previous },
        targets: { user_id },
      },
      kind: "passkey_removed",
      previous,
    } as const;
  });

const recoveryWordsRegenerated =
  activityContextSchemas["user.recovery_words_regenerated"];

export const userRecoveryWordsRegenerated = procedure
  .input(
    recoveryWordsRegenerated.shape.inputs.extend({
      hashed_words: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(recoveryWordsRegenerated)
  .mutation(async ({ input: { hashed_words, user_id }, tx }) => {
    await tx
      .select({ id: users.id })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    const removed = await tx
      .delete(recovery_words)
      .where(eq(recovery_words.user_id, user_id))
      .returning({ id: recovery_words.id });

    await tx.insert(recovery_words).values({ hashed_words, user_id });

    const previous = { recovery_words_configured: removed.length > 0 };
    return {
      journal: { inputs: {}, outcome: { previous }, targets: { user_id } },
      kind: "recovery_words_regenerated",
      previous,
    } as const;
  });
