//

import { UserInformationSchema } from "@proconnect-gouv/proconnect.identite/types";
import * as z from "zod";

//

const ChangedUserInformationSchema = UserInformationSchema.partial();

export const userActivities = {
  "user.account_recovered": z.object({
    inputs: z.object({}),
    outcome: z.object({
      previous: z.object({
        authenticators: z.number(),
        force_2fa: z.boolean(),
        totp_configured: z.boolean(),
      }),
    }),
  }),
  "user.created": z.object({
    inputs: z.object({ source: z.enum(["magic_link", "password"]) }),
    outcome: z.object({}),
  }),
  "user.email_verified": z.object({
    inputs: z.object({ method: z.enum(["code", "magic_link"]) }),
    outcome: z.object({
      previous: z.object({ email_verified: z.boolean() }),
    }),
  }),
  "user.force_2fa_disabled": z.object({
    inputs: z.object({}),
    outcome: z.object({}),
  }),
  "user.force_2fa_enabled": z.object({
    inputs: z.object({}),
    outcome: z.object({}),
  }),
  "user.info_changed": z.object({
    inputs: z.object({}),
    outcome: z.object({
      next: ChangedUserInformationSchema,
      previous: ChangedUserInformationSchema,
    }),
  }),
  "user.mfa_reset": z.object({
    inputs: z.object({
      user_id: z.number(),
    }),
    outcome: z.object({
      previous: z.object({
        authenticators: z.number(),
        email_verified: z.boolean(),
        force_2fa: z.boolean(),
        password_configured: z.boolean(),
        totp_configured: z.boolean(),
      }),
    }),
  }),
  "user.passkey_added": z.object({
    inputs: z.object({}),
    outcome: z.object({
      aaguid: z.string(),
      credential_id: z.string(),
      display_name: z.string(),
    }),
  }),
  "user.passkey_removed": z.object({
    inputs: z.object({}),
    outcome: z.object({
      force_2fa_disabled: z.boolean(),
      previous: z.object({
        credential_id: z.string(),
        display_name: z.string().nullable(),
      }),
    }),
  }),
  "user.password_changed": z.object({
    inputs: z.object({
      source: z.enum(["reset_password", "signup"]),
    }),
    outcome: z.object({
      previous: z.object({ email_verified: z.boolean() }),
    }),
  }),
  "user.recovery_words_regenerated": z.object({
    inputs: z.object({}),
    outcome: z.object({
      previous: z.object({ recovery_words_configured: z.boolean() }),
    }),
  }),
  "user.totp_added": z.object({
    inputs: z.object({ totp_display_name: z.string().nullable() }),
    outcome: z.object({
      previous: z.object({
        totp_configured: z.boolean(),
        totp_display_name: z.string().nullable(),
      }),
    }),
  }),
  "user.totp_removed": z.object({
    inputs: z.object({}),
    outcome: z.object({
      force_2fa_disabled: z.boolean(),
      previous: z.object({ totp_display_name: z.string().nullable() }),
    }),
  }),
};
