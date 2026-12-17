import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SymmetricEncryptionError } from "../src/config/errors";
import {
  decryptSymmetric,
  encryptSymmetric,
  reencryptSymmetric,
} from "../src/services/symmetric-encryption";

const key = "aTrueRandom32BytesLongBase64EncodedStringAA=";
const otherKey = "bTrueRandom32BytesLongBase64EncodedStringBB=";

describe("Symmetric encryption with aes-256-gcm", () => {
  it("should encrypt and decrypt string", () => {
    const plain = "Bonjour monde !";
    const encryptedText = encryptSymmetric([key], plain);
    assert.equal(decryptSymmetric([key], encryptedText), plain);
  });

  it("should throw SymmetricEncryptionError when encrypted text is null", () => {
    assert.throws(
      () => decryptSymmetric([key], null),
      new SymmetricEncryptionError("Invalid encrypted text format"),
    );
  });

  it("should throw SymmetricEncryptionError when encrypted string has invalid format", () => {
    assert.throws(
      () => decryptSymmetric([key], "invalid.format"),
      new SymmetricEncryptionError("Invalid encrypted text format"),
    );
  });

  it("should throw SymmetricEncryptionError when decrypting with wrong key", () => {
    const plain = "Bonjour monde !";
    const encryptedText = encryptSymmetric([key], plain);

    assert.throws(
      () => decryptSymmetric([otherKey], encryptedText),
      new SymmetricEncryptionError("Unable to decrypt with any of the 1 keys"),
    );
  });

  it("should keep the error of every key tried", () => {
    const encryptedText = encryptSymmetric([key], "Bonjour monde !");

    assert.throws(
      () =>
        decryptSymmetric(
          [otherKey, "cTrueRandom32BytesLongBase64EncodedStringCC="],
          encryptedText,
        ),
      (error) => {
        assert.ok(error instanceof SymmetricEncryptionError);
        assert.equal(error.message, "Unable to decrypt with any of the 2 keys");
        assert.ok(error.cause instanceof AggregateError);
        assert.deepEqual(
          error.cause.errors.map((e: Error) => e.message),
          [
            "Unsupported state or unable to authenticate data",
            "Unsupported state or unable to authenticate data",
          ],
        );
        return true;
      },
    );
  });

  it("should throw SymmetricEncryptionError when decrypting without key", () => {
    const encryptedText = encryptSymmetric([key], "Bonjour monde !");

    assert.throws(
      () => decryptSymmetric([], encryptedText),
      new SymmetricEncryptionError("No encryption key provided"),
    );
  });

  it("should throw SymmetricEncryptionError when encrypting without key", () => {
    assert.throws(
      () => encryptSymmetric([], "Bonjour monde !"),
      new SymmetricEncryptionError("No encryption key provided"),
    );
  });

  describe("key rotation", () => {
    it("should encrypt with the first key", () => {
      const plain = "Bonjour monde !";
      const encryptedText = encryptSymmetric([otherKey, key], plain);

      assert.equal(decryptSymmetric([otherKey], encryptedText), plain);
      assert.throws(
        () => decryptSymmetric([key], encryptedText),
        new SymmetricEncryptionError(
          "Unable to decrypt with any of the 1 keys",
        ),
      );
    });

    it("should decrypt text encrypted with the previous key", () => {
      const plain = "Bonjour monde !";
      const encryptedWithPreviousKey = encryptSymmetric([key], plain);

      assert.equal(
        decryptSymmetric([otherKey, key], encryptedWithPreviousKey),
        plain,
      );
    });
  });

  describe("reencryptSymmetric", () => {
    it("should re-encrypt text encrypted with a previous key with the first key", () => {
      const plain = "Bonjour monde !";
      const encryptedWithPreviousKey = encryptSymmetric([key], plain);

      const reencrypted = reencryptSymmetric(
        [otherKey, key],
        encryptedWithPreviousKey,
      );

      assert.ok(reencrypted);
      assert.equal(decryptSymmetric([otherKey], reencrypted), plain);
    });

    it("should return null when text is already encrypted with the first key", () => {
      const encryptedText = encryptSymmetric([otherKey], "Bonjour monde !");

      assert.equal(reencryptSymmetric([otherKey, key], encryptedText), null);
    });

    it("should throw when no key can decrypt the text", () => {
      const encryptedText = encryptSymmetric(
        ["cTrueRandom32BytesLongBase64EncodedStringCC="],
        "Bonjour monde !",
      );

      assert.throws(
        () => reencryptSymmetric([otherKey, key], encryptedText),
        new SymmetricEncryptionError(
          "Unable to decrypt with any of the 2 keys",
        ),
      );
    });
  });
});
