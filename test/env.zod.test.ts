//

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { parseEnv } from "node:util";
import {
  envSchema,
  featureTogglesEnvSchema,
  secretEnvSchema,
} from "../src/config/env.zod";

//

// For environments without a deployed instance (development, test, and e2e),
// each environment-specific `.env` file, combined with the shared `.env`,
// must provide every variable required by `envSchema`. Defaults are defined
// in the `.env.<environment>` files rather than in `env.zod.ts`.
const ENVIRONMENTS = ["development", "test", "e2e"] as const;

function loadDotenvFile(filename: string) {
  return parseEnv(
    readFileSync(path.resolve(import.meta.dirname, "..", filename), "utf8"),
  );
}

describe("env.zod", () => {
  it("no longer declares default values", () => {
    const source = readFileSync(
      path.resolve(import.meta.dirname, "../src/config/env.zod.ts"),
      "utf8",
    );

    assert.equal(
      /\.default\(/.test(source),
      false,
      "env.zod.ts should not declare any `.default(...)`, values must live in the .env.<environment> files",
    );
  });

  for (const environment of ENVIRONMENTS) {
    it(`accepts the ".env" + ".env.${environment}" combination`, () => {
      const env = {
        // DEPLOY_ENV comes from the process: it selects the file to load
        DEPLOY_ENV: environment,
        ...loadDotenvFile(".env"),
        ...loadDotenvFile(`.env.${environment}`),
      };

      const result = envSchema.safeParse(env);

      assert.equal(
        result.success,
        true,
        result.success ? undefined : result.error,
      );
    });
  }

  it("rejects an env missing a required variable", () => {
    const env = {
      ...loadDotenvFile(".env"),
      ...loadDotenvFile(".env.development"),
    };

    delete (env as Record<string, string>).DATABASE_URL;

    const result = envSchema.safeParse(env);

    assert.equal(result.success, false);
  });
});

describe("SYMMETRIC_ENCRYPTION_KEY", () => {
  const schema = secretEnvSchema.shape.SYMMETRIC_ENCRYPTION_KEY;
  const key = "aTrueRandom32BytesLongBase64EncodedStringAA=";
  const otherKey = "bTrueRandom32BytesLongBase64EncodedStringBB=";

  it("accepts a single key", () => {
    assert.deepEqual(schema.parse(key), [key]);
  });

  it("accepts several keys, ignoring spaces around them", () => {
    assert.deepEqual(schema.parse(`${otherKey}, ${key}`), [otherKey, key]);
  });

  it("rejects an empty value", () => {
    assert.equal(schema.safeParse("").success, false);
  });

  it("rejects an empty key left by a trailing comma", () => {
    assert.equal(schema.safeParse(`${otherKey},${key},`).success, false);
  });

  it("rejects a key that is not 32 bytes long", () => {
    assert.equal(schema.safeParse("dG9vIHNob3J0").success, false);
  });
});

describe("FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL", () => {
  const schema = featureTogglesEnvSchema.pick({
    FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL: true,
  });

  it("accepts a missing or empty value", () => {
    assert.equal(
      schema.parse({}).FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL,
      undefined,
    );
    assert.equal(
      schema.parse({ FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL: "" })
        .FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL,
      undefined,
    );
  });

  it("parses a date with a timezone", () => {
    assert.deepEqual(
      schema.parse({
        FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL: "2027-01-15T18:00:00+01:00",
      }).FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL,
      new Date("2027-01-15T17:00:00.000Z"),
    );
  });

  for (const value of ["True", "2027-01-15", "2027-01-15T18:00:00"]) {
    it(`rejects "${value}"`, () => {
      assert.equal(
        schema.safeParse({ FEATURE_BLOCK_ACCOUNT_CREATION_UNTIL: value })
          .success,
        false,
      );
    });
  }
});
