import assert from "node:assert/strict";
import { before, describe, it, mock } from "node:test";
import { getAccountCreationBlockedUntil } from "./account-creation-block";

describe("getAccountCreationBlockedUntil", () => {
  before(() =>
    mock.timers.enable({
      apis: ["Date"],
      now: new Date("2027-01-15T17:00:00.000Z"),
    }),
  );

  it("should not block without a date", () => {
    assert.equal(getAccountCreationBlockedUntil(undefined), null);
  });
  it("should block until the date", () => {
    const date = new Date("2027-01-15T17:00:00.001Z");
    assert.equal(getAccountCreationBlockedUntil(date), date);
  });
  it("should stop blocking once the date is reached", () => {
    const date = new Date("2027-01-15T17:00:00.000Z");
    assert.equal(getAccountCreationBlockedUntil(date), null);
  });
});
