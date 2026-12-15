import type { NextFunction, Request, Response } from "express";
import HttpErrors from "http-errors";
import { RateLimiterRedis, RateLimiterRes } from "rate-limiter-flexible";
import {
  FEATURE_RATE_LIMIT_BY_EMAIL,
  FEATURE_RATE_LIMIT_BY_IP,
  IP_RATE_LIMITER_DEFAULT_POINTS_PER_MINUTE,
  IP_RATE_LIMITER_EXTERNAL_POINTS_PER_MINUTE,
  IP_RATE_LIMITER_MACHINE_POINTS_PER_MINUTE,
  IP_RATE_LIMITER_MAGIC_LINK_POINTS_PER_MINUTE,
  IP_RATE_LIMITER_RNE_PING_POINTS_PER_MINUTE,
} from "../config/env";
import { getNewRedisClient } from "../connectors/redis";
import {
  getUserFromAuthenticatedSession,
  isWithinAuthenticatedSession,
} from "../managers/session/authenticated";
import { getEmailFromUnauthenticatedSession } from "../managers/session/unauthenticated";
import { track } from "../services/log";

const redisClient = getNewRedisClient({
  disableOfflineQueue: true,
});

export function trackRateLimiterRejection({
  error,
  exceededName,
  rateLimiter,
}: {
  error: unknown;
  exceededName: "rate_limit.email.exceeded" | "rate_limit.ip.exceeded";
  rateLimiter: RateLimiterRedis;
}) {
  const { keyPrefix: key_prefix, points } = rateLimiter;
  if (!(error instanceof RateLimiterRes)) {
    return track("rate_limit.store.unavailable", {
      "error.type": error instanceof Error ? error.name : typeof error,
      key_prefix,
    });
  }
  if (error.consumedPoints === points + 1) {
    track(exceededName, { key_prefix, ms_before_next: error.msBeforeNext });
  }
}

const ipRateLimiterMiddlewareFactory =
  (rateLimiter: RateLimiterRedis) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (FEATURE_RATE_LIMIT_BY_IP) {
        await rateLimiter.consume(req.ip || "unknown");
      }
      next();
    } catch (error) {
      trackRateLimiterRejection({
        error,
        exceededName: "rate_limit.ip.exceeded",
        rateLimiter,
      });
      next(new HttpErrors.TooManyRequests());
    }
  };

const emailRateLimiterMiddlewareFactory =
  (rateLimiter: RateLimiterRedis) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (!FEATURE_RATE_LIMIT_BY_EMAIL) {
      } else if (isWithinAuthenticatedSession(req.session)) {
        const { email } = getUserFromAuthenticatedSession(req);
        await rateLimiter.consume(email);
      } else if (getEmailFromUnauthenticatedSession(req)) {
        await rateLimiter.consume(getEmailFromUnauthenticatedSession(req)!);
      } else {
        // Throw an error to avoid a security flaw.
        return next(new Error("Rate limiting failed."));
      }

      return next();
    } catch (error) {
      trackRateLimiterRejection({
        error,
        exceededName: "rate_limit.email.exceeded",
        rateLimiter,
      });
      next(new HttpErrors.TooManyRequests());
    }
  };

export const defaultRateLimiterMiddleware = ipRateLimiterMiddlewareFactory(
  new RateLimiterRedis({
    storeClient: redisClient,
    useRedisPackage: true,
    keyPrefix: "ip-rate-limiter-ip-default",
    points: IP_RATE_LIMITER_DEFAULT_POINTS_PER_MINUTE,
    duration: 60, // per minute per IP
  }),
);

export const externalDependencyRateLimiterMiddleware =
  ipRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "ip-rate-limiter-external",
      points: IP_RATE_LIMITER_EXTERNAL_POINTS_PER_MINUTE,
      duration: 60, // per minute per IP
    }),
  );

export const rnePingRateLimiterMiddleware = ipRateLimiterMiddlewareFactory(
  new RateLimiterRedis({
    storeClient: redisClient,
    useRedisPackage: true,
    keyPrefix: "ip-rate-limiter-rne-ping",
    points: IP_RATE_LIMITER_RNE_PING_POINTS_PER_MINUTE,
    duration: 60, // per minute per IP
  }),
);

export const machineToMachineRateLimiterMiddleware =
  ipRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "ip-rate-limiter-machine",
      points: IP_RATE_LIMITER_MACHINE_POINTS_PER_MINUTE,
      duration: 60, // per minute per IP
    }),
  );

export const signInWithMagicLinkRateLimiterMiddleware =
  ipRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "ip-rate-limiter-magic-link",
      points: IP_RATE_LIMITER_MAGIC_LINK_POINTS_PER_MINUTE,
      duration: 60, // per minute per IP
    }),
  );

export const passwordRateLimiterMiddleware = emailRateLimiterMiddlewareFactory(
  new RateLimiterRedis({
    storeClient: redisClient,
    useRedisPackage: true,
    keyPrefix: "rate-limiter-password",
    points: 10, // 10 requests
    duration: 5 * 60, // per 5 minutes per email
  }),
);

export const verifyEmailRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-verify-email",
      points: 10, // 10 requests
      duration: 5 * 60, // per 5 minutes per email
    }),
  );

export const authenticatorRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-totp",
      points: 5, // 5 requests
      duration: 15 * 60, // per 15 minutes per email
    }),
  );

export const recoveryWordsRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-recovery-words",
      points: 5, // 5 requests
      duration: 15 * 60, // per 15 minutes per email
    }),
  );

export const resetPasswordRateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  useRedisPackage: true,
  keyPrefix: "rate-limiter-reset-password",
  points: 5, // 5 requests
  duration: 15 * 60, // per 15 minutes per email
});

export const sendEmailVerificationRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-send-email-verification",
      points: 5, // 5 requests
      duration: 15 * 60, // per 15 minutes per email
    }),
  );

export const sendMagicLinkRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-send-magic-link",
      points: 5, // 5 requests
      duration: 15 * 60, // per 15 minutes per email
    }),
  );

export const officialContactEmailVerificationRateLimiterMiddleware =
  emailRateLimiterMiddlewareFactory(
    new RateLimiterRedis({
      storeClient: redisClient,
      useRedisPackage: true,
      keyPrefix: "rate-limiter-official-contact-email-verification",
      points: 5, // 5 requests
      duration: 15 * 60, // per 15 minutes per email
    }),
  );
