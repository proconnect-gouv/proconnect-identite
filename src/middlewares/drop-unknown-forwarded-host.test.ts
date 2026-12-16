import type { Request, Response } from "express";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dropUnknownForwardedHostMiddlewareFactory } from "./drop-unknown-forwarded-host";

describe("dropUnknownForwardedHostMiddlewareFactory", () => {
  const middleware = dropUnknownForwardedHostMiddlewareFactory(
    "identite.proconnect.gouv.fr",
  );

  const forwardedHostAfterMiddleware = (header?: string) => {
    const req = {
      headers: header === undefined ? {} : { "x-forwarded-host": header },
    } as Request;
    let nextCalled = false;
    middleware(req, {} as Response, () => {
      nextCalled = true;
    });
    assert.ok(nextCalled);
    return req.headers["x-forwarded-host"];
  };

  for (const [header, expected] of [
    ["identite.proconnect.gouv.fr", "identite.proconnect.gouv.fr"],
    ["Identite.ProConnect.gouv.fr", "Identite.ProConnect.gouv.fr"],
    ["example.org", undefined],
    ["identite.proconnect.gouv.fr.example.org", undefined],
    ["example.org, identite.proconnect.gouv.fr", undefined],
    ["identite.proconnect.gouv.fr, identite.proconnect.gouv.fr", undefined],
  ]) {
    it(`should turn X-Forwarded-Host ${header} into ${expected}`, () => {
      assert.equal(forwardedHostAfterMiddleware(header), expected);
    });
  }

  it("should leave a request without X-Forwarded-Host unchanged", () => {
    assert.equal(forwardedHostAfterMiddleware(), undefined);
  });
});
