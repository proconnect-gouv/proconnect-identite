import * as schema from "@proconnect-gouv/proconnect.identite.database/drizzle";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { given, userActivity } from "../../testing";
import { userAccountRecovered } from "./second-factor";

const procedures = { user: { account_recovered: userAccountRecovered } };

describe("user.account_recovered", () => {
  it("❎ journals one recovery when the recovery words are used twice", async () => {
    const { journal, runtime, db } = await given({ procedures });
    await db
      .insert(schema.recovery_words)
      .values({ hashed_words: "hashed", user_id: 1 });

    const first = await runtime.user.account_recovered.mutate({ user_id: 1 });
    const second = await runtime.user.account_recovered.mutate({ user_id: 1 });

    assert.equal(first.kind, "account_recovered");
    assert.deepEqual(second, { kind: "recovery_words_already_used" });
    assert.deepEqual(await journal(), [
      userActivity("user.account_recovered", {
        inputs: {},
        outcome: {
          previous: {
            authenticators: 0,
            force_2fa: false,
            totp_configured: false,
          },
        },
      }),
    ]);
  });
});
