//

import { getRequestListener } from "@hono/node-server";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { router, type TestingBindings } from "./routes/index.js";
import { LOADING_STYLE_SOURCE } from "./routes/oidc.franceconnect.gouv.fr/logout.page.js";

//

export function createTestingHandler(
  basePath: string,
  context: TestingBindings,
) {
  const app = new Hono()
    .basePath(basePath)
    .use(
      logger((message: string, ...rest: string[]) => {
        console.log("[🎭]", message, ...rest);
      }),
    )
    .use(
      secureHeaders({
        contentSecurityPolicy: {
          defaultSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "avataaars.io"],
          scriptSrc: ["'none'"],
          styleSrcElem: ["'self'", "unpkg.com", LOADING_STYLE_SOURCE],
        },
      }),
    )
    .use(bodyLimit({ maxSize: 16 * 1024 }))
    .route("/", router)
    .notFound(function notFound() {
      return new Response("404 Not Found", { status: 404 });
    });
  return getRequestListener(function fetchCallback(request, env) {
    return app.request(request, {}, { ...env, ...context });
  });
}
