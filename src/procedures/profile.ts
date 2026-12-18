import { users } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import {
  activityContextSchemas,
  procedure,
} from "@proconnect-gouv/proconnect.identite.runtime";
import { UserNotFoundError } from "@proconnect-gouv/proconnect.identite/errors";
import { UserInformationSchema } from "@proconnect-gouv/proconnect.identite/types";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { InvalidMagicLinkError, InvalidTokenError } from "../config/errors";

const created = activityContextSchemas["user.created"];

export const userCreated = procedure
  .input(
    created.shape.inputs.extend({
      email: z.string(),
      encrypted_password: z.string().optional(),
    }),
  )
  .journal(created)
  .mutation(async ({ input: { email, encrypted_password, source }, tx }) => {
    const [user] = await tx
      .insert(users)
      .values({
        created_at: sql`now()`,
        email,
        encrypted_password,
        updated_at: sql`now()`,
      })
      .returning();

    return {
      journal: {
        inputs: { source },
        outcome: {},
        targets: { user_id: user.id },
      },
      kind: "user_created",
      user,
    } as const;
  });

const infoChanged = activityContextSchemas["user.info_changed"];

export const userInfoChanged = procedure
  .input(
    infoChanged.shape.inputs
      .extend(UserInformationSchema.partial().shape)
      .extend({ user_id: z.number() }),
  )
  .journal(infoChanged)
  .mutation(async ({ input: { user_id, ...information }, tx }) => {
    const [previous] = await tx
      .select({
        family_name: users.family_name,
        given_name: users.given_name,
        job: users.job,
        phone_number: users.phone_number,
      })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!previous) {
      return { kind: "user_not_found", user_id } as const;
    }

    const changed = UserInformationSchema.keyof().options.filter(
      (key) =>
        information[key] !== undefined && information[key] !== previous[key],
    );
    if (changed.length === 0) {
      return { kind: "info_unchanged", user_id } as const;
    }

    const next = { ...previous };
    for (const key of changed) next[key] = information[key] ?? null;

    await tx
      .update(users)
      .set({ ...next, updated_at: sql`now()` })
      .where(eq(users.id, user_id));

    const changedFields = UserInformationSchema.partial();
    return {
      journal: {
        inputs: {},
        outcome: {
          next: changedFields.parse(
            Object.fromEntries(changed.map((key) => [key, next[key]])),
          ),
          previous: changedFields.parse(
            Object.fromEntries(changed.map((key) => [key, previous[key]])),
          ),
        },
        targets: { user_id },
      },
      kind: "info_changed",
      next,
      previous,
    } as const;
  });

const passwordChanged = activityContextSchemas["user.password_changed"];

export const userPasswordChanged = procedure
  .input(
    passwordChanged.shape.inputs.extend({
      encrypted_password: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(passwordChanged)
  .mutation(async ({ input: { encrypted_password, source, user_id }, tx }) => {
    const [previous] = await tx
      .select({ email_verified: users.email_verified })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!previous) {
      throw new UserNotFoundError(`user ${user_id} not found`);
    }

    await tx
      .update(users)
      .set({
        email_verified: source === "reset_password",
        email_verified_at: source === "reset_password" ? sql`now()` : null,
        encrypted_password,
        reset_password_sent_at: source === "reset_password" ? null : undefined,
        reset_password_token: source === "reset_password" ? null : undefined,
        updated_at: sql`now()`,
      })
      .where(eq(users.id, user_id));

    return {
      journal: {
        inputs: { source },
        outcome: { previous },
        targets: { user_id },
      },
      kind: "password_changed",
      previous,
    } as const;
  });

const emailVerified = activityContextSchemas["user.email_verified"];

export const userEmailVerified = procedure
  .input(
    emailVerified.shape.inputs.extend({
      token: z.string(),
      user_id: z.number(),
    }),
  )
  .journal(emailVerified)
  .mutation(async ({ input: { method, token, user_id }, tx }) => {
    const [previous] = await tx
      .select({ email_verified: users.email_verified })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!previous) {
      throw new UserNotFoundError(`user ${user_id} not found`);
    }

    const [user] = await tx
      .update(users)
      .set({
        email_verified: true,
        email_verified_at: sql`now()`,
        ...(method === "code"
          ? { verify_email_sent_at: null, verify_email_token: null }
          : { magic_link_sent_at: null, magic_link_token: null }),
        updated_at: sql`now()`,
      })
      .where(
        and(
          eq(users.id, user_id),
          method === "code"
            ? eq(users.verify_email_token, token)
            : eq(users.magic_link_token, token),
        ),
      )
      .returning();

    if (!user) {
      throw method === "magic_link"
        ? new InvalidMagicLinkError()
        : new InvalidTokenError();
    }

    if (method === "magic_link" && previous.email_verified) {
      return { kind: "email_already_verified", user } as const;
    }

    return {
      journal: {
        inputs: { method },
        outcome: { previous },
        targets: { user_id },
      },
      kind: "email_verified",
      user,
    } as const;
  });
