import type { Request } from "express";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { encryptSymmetric } from "../../services/symmetric-encryption";
import { getTemporaryTotpKey, setTemporaryTotpKey } from "./temporary-totp-key";

const removedKey = "cTrueRandom32BytesLongBase64EncodedStringCC=";

const authenticatedRequest = () =>
  ({ session: { user: { id: 1 }, amr: ["pwd"] } }) as unknown as Request;

describe("getTemporaryTotpKey", () => {
  it("returns null when there is no temporary TOTP key", () => {
    assert.equal(getTemporaryTotpKey(authenticatedRequest()), null);
  });

  it("returns the temporary TOTP key that was set", () => {
    const req = authenticatedRequest();
    setTemporaryTotpKey(req, "TOTPKEY");

    assert.equal(getTemporaryTotpKey(req), "TOTPKEY");
  });

  it("drops a temporary TOTP key encrypted with a removed key", () => {
    const req = authenticatedRequest();
    req.session.temporaryEncryptedTotpKey = encryptSymmetric(
      [removedKey],
      "TOTPKEY",
    );

    assert.equal(getTemporaryTotpKey(req), null);
    assert.equal(req.session.temporaryEncryptedTotpKey, undefined);
  });
});
