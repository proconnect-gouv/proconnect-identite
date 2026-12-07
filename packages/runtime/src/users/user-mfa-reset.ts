//

import { procedure } from "#src/procedure";
import {
  authenticators,
  users,
} from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { eq, sql } from "drizzle-orm";
import * as z from "zod";

//

const mfaReset = z.object({
  inputs: z.object({ user_id: z.number() }),
  outcome: z.object({
    previous: z.object({
      authenticators: z.number(),
      email_verified: z.boolean(),
      force_2fa: z.boolean(),
      password_configured: z.boolean(),
      totp_configured: z.boolean(),
    }),
  }),
});

export const userMfaReset = procedure
  .input(mfaReset.shape.inputs)
  .journal(mfaReset)
  .mutation(async ({ input: { user_id }, tx }) => {
    const [previousUser] = await tx
      .select({
        email_verified: users.email_verified,
        force_2fa: users.force_2fa,
        password_configured: sql<boolean>`${users.encrypted_password} is not null`,
        totp_configured: sql<boolean>`${users.encrypted_totp_key} is not null`,
      })
      .from(users)
      .where(eq(users.id, user_id))
      .for("update");

    if (!previousUser) {
      return { kind: "user_not_found", user_id } as const;
    }

    const removedAuthenticators = await tx
      .delete(authenticators)
      .where(eq(authenticators.user_id, user_id))
      .returning({ credential_id: authenticators.credential_id });

    await tx
      .update(users)
      .set({
        email_verified: false,
        encrypted_password: null,
        encrypted_totp_key: null,
        force_2fa: false,
        totp_display_name: null,
        totp_key_verified_at: null,
        updated_at: sql`now()`,
      })
      .where(eq(users.id, user_id));

    const previous = {
      authenticators: removedAuthenticators.length,
      ...previousUser,
    };
    return {
      journal: {
        inputs: { user_id },
        outcome: { previous },
        targets: { user_id },
      },
      kind: "mfa_reset",
      previous,
    } as const;
  });
