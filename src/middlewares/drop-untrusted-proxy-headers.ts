import type { RequestHandler } from "express";

// Express (`trust proxy`) and oidc-provider (`proxy = true`) trust the headers
// of the reverse proxy in front of the app. Scalingo's router sets only
// `X-Forwarded-For`, `X-Forwarded-Proto`, `X-Forwarded-Port` and `X-Real-IP`:
// https://doc.scalingo.com/platform/networking/public/routing#headers
// Any other proxy header comes from the client. For instance, oidc-provider
// builds the discovery endpoints (`token_endpoint`, `jwks_uri`…) from
// `X-Forwarded-Host`.
const SCALINGO_FORWARDED_HEADERS = new Set([
  "x-forwarded-for",
  "x-forwarded-port",
  "x-forwarded-proto",
]);

const OTHER_PROXY_HEADERS = new Set([
  "forwarded",
  "true-client-ip",
  "x-client-ip",
  "x-cluster-client-ip",
  "x-original-host",
  "x-original-url",
  "x-rewrite-url",
]);

const isUntrustedProxyHeader = (name: string) =>
  (name.startsWith("x-forwarded-") && !SCALINGO_FORWARDED_HEADERS.has(name)) ||
  OTHER_PROXY_HEADERS.has(name);

export const dropUntrustedProxyHeadersMiddleware: RequestHandler = (
  req,
  _res,
  next,
) => {
  for (const name of Object.keys(req.headers)) {
    if (isUntrustedProxyHeader(name)) {
      delete req.headers[name];
    }
  }
  next();
};
