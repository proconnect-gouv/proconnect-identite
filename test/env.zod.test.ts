//

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { parseEnv } from "node:util";
import { envSchema } from "../src/config/env.zod";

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
