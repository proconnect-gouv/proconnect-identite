import type { Request, Response } from "express";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dropUntrustedProxyHeadersMiddleware } from "./drop-untrusted-proxy-headers";

describe("dropUntrustedProxyHeadersMiddleware", () => {
  const headersAfterMiddleware = (headers: Request["headers"]) => {
    const req = { headers } as Request;
    let nextCalled = false;
    dropUntrustedProxyHeadersMiddleware(req, {} as Response, () => {
      nextCalled = true;
    });
    assert.ok(nextCalled);
    return req.headers;
  };

  it("should keep the headers set by Scalingo", () => {
    const headers = {
      host: "identite.proconnect.gouv.fr",
      "x-forwarded-for": "203.0.113.1, 198.51.100.2",
      "x-forwarded-port": "443",
      "x-forwarded-proto": "https",
      "x-real-ip": "198.51.100.2",
      "x-request-id": "7b0e8a52-3c1f-4a52-9b8e-2f1d0c9e4a11",
      "x-request-start": "t=1693406590.527",
    };

    assert.deepEqual(headersAfterMiddleware({ ...headers }), headers);
  });

  for (const name of [
    "forwarded",
    "true-client-ip",
    "x-client-ip",
    "x-cluster-client-ip",
    "x-forwarded-host",
    "x-forwarded-prefix",
    "x-forwarded-server",
    "x-forwarded-ssl",
    "x-original-host",
    "x-original-url",
    "x-rewrite-url",
  ]) {
    it(`should drop ${name}`, () => {
      assert.deepEqual(
        headersAfterMiddleware({
          host: "identite.proconnect.gouv.fr",
          [name]: "example.org",
        }),
        { host: "identite.proconnect.gouv.fr" },
      );
    });
  }
});
