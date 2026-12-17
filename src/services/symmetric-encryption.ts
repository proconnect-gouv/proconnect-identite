// from https://medium.com/@tony.infisical/guide-to-nodes-crypto-module-for-encryption-decryption-65c077176980

import { first, isString } from "lodash-es";
import { AssertionError } from "node:assert";
import crypto from "node:crypto";
import { SymmetricEncryptionError } from "../config/errors";

// The first key encrypts, every key can decrypt: this lets a new key be
// introduced while data encrypted with the previous one stays readable.
export const encryptSymmetric = (keys: string[], plaintext: string) => {
  const key = first(keys);
  if (!key) {
    throw new SymmetricEncryptionError("No encryption key provided");
  }

  // create a random initialization vector
  const iv = crypto.randomBytes(12).toString("base64");

  // create a cipher object
  const cipher = crypto.createCipheriv(
    "aes-256-gcm",
    Buffer.from(key, "base64"),
    Buffer.from(iv, "base64"),
  );

  // update the cipher object with the plaintext to encrypt
  let ciphertext = cipher.update(plaintext, "utf8", "base64");

  // finalize the encryption process
  ciphertext += cipher.final("base64");

  // retrieve the authentication tag for the encryption
  const tag = cipher.getAuthTag().toString("base64");

  return [ciphertext, iv, tag].join(".");
};

export const decryptSymmetric = (keys: string[], encryptedText: any) => {
  if (!isString(encryptedText) || encryptedText.split(".").length !== 3) {
    throw new SymmetricEncryptionError("Invalid encrypted text format", {
      cause: isString(encryptedText)
        ? new AssertionError({
            expected: "An array of 3 strings",
            actual: encryptedText.split(".").length,
            operator: "!==",
          })
        : new AssertionError({
            expected: "A string",
            actual: encryptedText,
            operator: "isString",
          }),
    });
  }

  const [ciphertext, iv, tag] = encryptedText.split(".");

  if (keys.length === 0) {
    throw new SymmetricEncryptionError("No encryption key provided");
  }

  const errors: unknown[] = [];
  for (const key of keys) {
    try {
      const plaintext = decryptWithKey(key, ciphertext, iv, tag);
      return plaintext;
    } catch (error) {
      errors.push(error);
    }
  }
  throw new SymmetricEncryptionError(
    `Unable to decrypt with any of the ${keys.length} keys`,
    { cause: new AggregateError(errors) },
  );
};

const decryptWithKey = (
  key: string,
  ciphertext: string,
  iv: string,
  tag: string,
) => {
  // create a decipher object
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    Buffer.from(key, "base64"),
    Buffer.from(iv, "base64"),
  );

  // set the authentication tag for the decipher object
  decipher.setAuthTag(Buffer.from(tag, "base64"));

  // update the decipher object with the base64-encoded ciphertext
  let plaintext = decipher.update(ciphertext, "base64", "utf8");

  // finalize the decryption process
  plaintext += decipher.final("utf8");

  return plaintext;
};

// Re-encrypt a text with the first key, for key rotation.
// Returns null when the text is already encrypted with the first key.
export const reencryptSymmetric = (keys: string[], encryptedText: any) => {
  const firstKey = first(keys);
  if (!firstKey) {
    throw new SymmetricEncryptionError("No encryption key provided");
  }

  try {
    decryptSymmetric([firstKey], encryptedText);
    return null;
  } catch {
    // not encrypted with the first key: try them all below
  }

  // Trying all keys again, the first one included, makes the error list
  // every key when none of them can decrypt the text.
  const decryptedText = decryptSymmetric(keys, encryptedText);

  return encryptSymmetric(keys, decryptedText);
};
