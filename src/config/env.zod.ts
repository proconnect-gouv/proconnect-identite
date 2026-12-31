import { z } from "zod";

export const connectorEnvSchema = z.object({
  ANNUAIRE_SERVICE_PUBLIC_API_URL: z.url(),
  CRISP_BASE_URL: z.url(),
  CRISP_IDENTIFIER: z.string(),
  CRISP_KEY: z.string(),
  CRISP_MODERATION_TAG: zCoerceArray(),
  CRISP_PLUGIN_URN: z.string(),
  CRISP_RESOLVE_DELAY: z.coerce.number().int().nonnegative(),
  CRISP_USER_NICKNAME: z.string(),
  CRISP_WEBSITE_ID: z.string(),
  DATABASE_URL: z.url(),
  DEBOUNCE_API_KEY: z.string(),
  ENTREPRISE_API_TOKEN: z.string(),
  ENTREPRISE_API_URL: z.url(),
  ENTREPRISE_API_TRACKING_CONTEXT: z.string(),
  ENTREPRISE_API_TRACKING_RECIPIENT: z.string(),
  FRANCECONNECT_CLIENT_ID: z.string(),
  FRANCECONNECT_CLIENT_SECRET: z.string(),
  FRANCECONNECT_ID_TOKEN_SIGNED_RESPONSE_ALG: z.string(),
  FRANCECONNECT_ISSUER: z.url(),
  FRANCECONNECT_SCOPES: zCoerceArray(),
  FRANCECONNECT_VERIFICATION_MAX_AGE_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
  INSEE_API_CLIENT_ID: z.string(),
  INSEE_API_CLIENT_SECRET: z.string(),
  INSEE_API_PASSWORD: z.string(),
  INSEE_API_URL: z.url(),
  INSEE_API_USERNAME: z.string(),
  REDIS_URL: z.url(),
  RNE_API_BASE_URL: z.url(),
  RNE_API_PASSWORD: z.string(),
  RNE_API_USERNAME: z.string(),
  RNE_API_HTTP_CLIENT_TIMEOUT: z.coerce.number().int().nonnegative(),
  SENTRY_DSN: z.string(),
  SMTP_FROM: z.string(),
  SMTP_FROM_ALT: z.string(),
  SMTP_URL: z.url(),
});

export const featureTogglesEnvSchema = z.object({
  FEATURE_ADD_TEST_PREFIX_TO_MAIL_SUBJECT: zodTrueFalseBoolean(),
  FEATURE_ALLOW_INSECURE_REQUESTS_TO_FRANCECONNECT: zodTrueFalseBoolean(),
  FEATURE_AUTHENTICATE_BROWSER: zodTrueFalseBoolean(),
  // ISO 8601 date with a timezone, e.g. 2027-01-15T18:00:00+01:00.
  // Leave empty to allow account creation.
  FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL: zOptionalDatetime(),
  FEATURE_BYPASS_MODERATION: zodTrueFalseBoolean(),
  FEATURE_CONSIDER_ALL_EMAIL_DOMAINS_AS_FREE: zodTrueFalseBoolean(),
  FEATURE_CONSIDER_ALL_EMAIL_DOMAINS_AS_NON_FREE: zodTrueFalseBoolean(),
  FEATURE_DISPLAY_TEST_ENV_WARNING: zodTrueFalseBoolean(),
  FEATURE_LOAD_THIRD_PARTY_TRACKING_SCRIPTS: zodTrueFalseBoolean(),
  FEATURE_MOCK_DEBOUNCE_API: zodTrueFalseBoolean(),
  FEATURE_MOCK_RNE_API: zodTrueFalseBoolean(),
  FEATURE_MOUNT_MOCKED_EXTERNAL_APIS: zodTrueFalseBoolean(),
  FEATURE_PARTIALLY_MOCK_EXTERNAL_API: zodTrueFalseBoolean(),
  FEATURE_RATE_LIMIT_BY_EMAIL: zodTrueFalseBoolean(),
  FEATURE_RATE_LIMIT_BY_IP: zodTrueFalseBoolean(),
  FEATURE_SUGGEST_RECOVERY_WORDS_CONFIGURATION: zodTrueFalseBoolean(),
  FEATURE_USE_ANNUAIRE_EMAILS: zodTrueFalseBoolean(),
  FEATURE_USE_SECURE_COOKIES: zodTrueFalseBoolean(),
  FEATURE_USE_SECURITY_RESPONSE_HEADERS: zodTrueFalseBoolean(),
});

const SYMMETRIC_ENCRYPTION_KEY_ERROR = [
  "Each SYMMETRIC_ENCRYPTION_KEY should be a base64-encoded 32 bytes long key!",
  "Use crypto.randomBytes(32).toString('base64') to generate one.",
].join(" ");

export const secretEnvSchema = z.object({
  JWKS: z.preprocess(
    (val) => (typeof val === "string" ? JSON.parse(val) : val),
    z.object({ keys: z.array(z.any()) }),
  ),
  SESSION_COOKIE_SECRET: zCoerceArray(),
  // Comma-separated list of keys: the first one encrypts, all of them decrypt.
  // Put a new key first and keep the old one after it to rotate.
  SYMMETRIC_ENCRYPTION_KEY: zCoerceArray().pipe(
    z
      .array(
        z
          .string()
          .trim()
          .pipe(z.base64({ error: SYMMETRIC_ENCRYPTION_KEY_ERROR }))
          .refine((key) => Buffer.from(key, "base64").length === 32, {
            error: SYMMETRIC_ENCRYPTION_KEY_ERROR,
          }),
      )
      .min(1, { error: "SYMMETRIC_ENCRYPTION_KEY needs at least one key." }),
  ),
});

export const paramsEnvSchema = z.object({
  ACCESS_LOG_PATH: z.string().optional(),
  API_IP_RATE_LIMITER_POINTS_PER_MINUTE: z.coerce.number().int().nonnegative(),
  APPLICATION_NAME: z.string(),
  APP_IP_RATE_LIMITER_POINTS_PER_MINUTE: z.coerce.number().int().nonnegative(),
  CERTIFICATION_DIRIGEANT_MAX_AGE_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
  DEPLOY_ENV: z.enum([
    "development",
    "e2e",
    "preprod",
    "production",
    "sandbox",
    "showcase",
    "test",
  ]),
  FORCE_2FA_FOR_SIRETS: zCoerceArray(),
  HOST: z.url(),
  HTTP_CLIENT_TIMEOUT: z.coerce.number().int().nonnegative(),
  IP_RATE_LIMITER_DEFAULT_POINTS_PER_MINUTE: z.coerce
    .number()
    .int()
    .nonnegative(),
  IP_RATE_LIMITER_EXTERNAL_POINTS_PER_MINUTE: z.coerce
    .number()
    .int()
    .nonnegative(),
  IP_RATE_LIMITER_MACHINE_POINTS_PER_MINUTE: z.coerce
    .number()
    .int()
    .nonnegative(),
  IP_RATE_LIMITER_MAGIC_LINK_POINTS_PER_MINUTE: z.coerce
    .number()
    .int()
    .nonnegative(),
  IP_RATE_LIMITER_RNE_PING_POINTS_PER_MINUTE: z.coerce
    .number()
    .int()
    .nonnegative(),
  LOG_LEVEL: z.enum(["trace", "debug", "info", "warn", "error", "fatal"]),
  MAGIC_LINK_TOKEN_EXPIRATION_DURATION_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
  MAX_DURATION_BETWEEN_TWO_EMAIL_ADDRESS_VERIFICATION_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
  MAX_SUGGESTED_ORGANIZATIONS: z.coerce.number().int().nonnegative(),
  MIN_DURATION_BETWEEN_TWO_VERIFICATION_CODE_SENDING_IN_SECONDS: z.coerce
    .number()
    .int()
    .nonnegative(),
  NODE_ENV: z.enum(["development", "production", "test"]),
  OFFICIAL_CONTACT_EMAIL_VERIFICATION_TOKEN_EXPIRATION_DURATION_IN_MINUTES:
    z.coerce.number().int().nonnegative(),
  PASSKEY_SUGGESTION_INTERVAL_IN_MINUTES: z.coerce.number().int().nonnegative(),
  PASSKEY_SUGGESTION_MAX_IGNORE_COUNT: z.coerce.number().int().nonnegative(),
  PORT: z.coerce.number().int().nonnegative(),
  RECENT_LOGIN_INTERVAL_IN_SECONDS: z.coerce.number().int().nonnegative(),
  RESET_PASSWORD_TOKEN_EXPIRATION_DURATION_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
  SENTRY_PROFILES_SAMPLE_RATE: z.coerce.number().min(0).max(1),
  SENTRY_TRACES_SAMPLE_RATE: z.coerce.number().min(0).max(1),
  SESSION_MAX_AGE_IN_SECONDS: z.coerce.number().int().nonnegative(),
  SMTP_FROM_ALT_RATIO_PERCENT: z.coerce.number().min(0).max(100),
  TEST_CONTACT_EMAIL: z.string(),
  TRUSTED_BROWSER_COOKIE_MAX_AGE_IN_SECONDS: z.coerce
    .number()
    .int()
    .nonnegative(),
  USE_SMTP_FROM_ALT_FOR_DOMAINS: zCoerceArray(),
  VERIFY_EMAIL_TOKEN_EXPIRATION_DURATION_IN_MINUTES: z.coerce
    .number()
    .int()
    .nonnegative(),
});

export const envSchema = z
  .object({})
  .extend(connectorEnvSchema.shape)
  .extend(featureTogglesEnvSchema.shape)
  .extend(secretEnvSchema.shape)
  .extend(paramsEnvSchema.shape);

//

export function zodTrueFalseBoolean() {
  return z.enum(["True", "False"]).transform((v: string) => v === "True");
}

export function zOptionalDatetime() {
  return z
    .union([
      z.literal("").transform(() => undefined),
      z.iso.datetime({ offset: true }).transform((value) => new Date(value)),
    ])
    .optional();
}

export function zCoerceArray() {
  return z
    .string()
    .transform((value) => (value === "" ? [] : value.split(",")));
}
