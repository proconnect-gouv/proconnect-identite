import type { RequestHandler } from "express";

// `oidc-provider` runs with `proxy = true` and Express with `trust proxy`, so
// both read the host from `X-Forwarded-Host`. oidc-provider builds the
// discovery endpoints (`token_endpoint`, `jwks_uri`…) from it: a client sending
// `X-Forwarded-Host: example.org` gets them on example.org, and a cache in
// front would serve that document to service providers.
// Dropping an unknown value makes both fall back to `Host`.
export const dropUnknownForwardedHostMiddlewareFactory = (
  allowedHost: string,
): RequestHandler => {
  const allowed = allowedHost.toLowerCase();

  return function dropUnknownForwardedHostMiddleware(req, _res, next) {
    const forwardedHost = req.headers["x-forwarded-host"];
    // A comma-separated list (several proxies, or a duplicated header) never
    // equals the allowed host, so it is dropped too.
    if (
      forwardedHost !== undefined &&
      String(forwardedHost).trim().toLowerCase() !== allowed
    ) {
      delete req.headers["x-forwarded-host"];
    }
    next();
  };
};
