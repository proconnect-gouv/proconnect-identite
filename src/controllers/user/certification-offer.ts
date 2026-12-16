//

import { type NextFunction, type Request, type Response } from "express";
import HttpErrors from "http-errors";
import { match } from "ts-pattern";
import { z } from "zod";
import { FEATURE_CERTIFIED_CONNECTION_FLOW, HOST } from "../../config/env";
import { context } from "../../connectors/context";
import { csrfToken } from "../../middlewares/csrf-protection";
import { idSchema } from "../../services/custom-zod-schemas";
import { track } from "../../services/log";
import { postFranceConnectLoginRedirectControllerFactory } from "./franceconnect";

//

const { organizations } = context.repository;

const postFranceConnectLoginRedirectController =
  postFranceConnectLoginRedirectControllerFactory(
    `${HOST}/users/franceconnect/login/callback`,
  );

export async function getCertificationOfferController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!FEATURE_CERTIFIED_CONNECTION_FLOW)
    return next(new HttpErrors.NotFound());

  const organization_id = req.session.pendingModerationOrganizationId;
  if (organization_id === undefined) {
    track("certification.offer.missing", {});
    return res.redirect(
      "/users/join-organization?notification=certification_offer_not_found",
    );
  }

  const { cached_libelle, siret } =
    await organizations.getById(organization_id);

  return res.render("user/certification-offer", {
    csrfToken: csrfToken(req),
    organization_id,
    organization_label: cached_libelle,
    pageTitle: "Certifier votre rattachement",
    siret,
  });
}

const CertificationOfferAnswerSchema = z.object({
  answer: z.enum(["certify", "moderate"]),
  organization_id: idSchema(),
});

export async function postCertificationOfferMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!FEATURE_CERTIFIED_CONNECTION_FLOW)
    return next(new HttpErrors.NotFound());

  const result = CertificationOfferAnswerSchema.safeParse(req.body);
  if (!result.success) {
    track("certification.offer_answer.invalid", { error: result.error });
    return res.redirect(
      "/users/join-organization?notification=certification_offer_not_found",
    );
  }

  const { answer, organization_id } = result.data;
  if (organization_id !== req.session.pendingModerationOrganizationId) {
    track("certification.offer_answer.stale", {
      has_pending_organization:
        req.session.pendingModerationOrganizationId !== undefined,
      organization_id,
    });
    return res.redirect(
      "/users/join-organization?notification=certification_offer_not_found",
    );
  }

  return match(answer)
    .with("certify", () => {
      track("certification.offer.accepted", { organization_id });
      req.session.certificationOffer = {
        organization_id,
        status: "certification_in_progress",
      };
      return postFranceConnectLoginRedirectController(req, res, next);
    })
    .with("moderate", () => {
      track("certification.offer.declined", { organization_id });
      req.session.certificationOffer = {
        organization_id,
        status: "moderation_chosen",
      };
      return next();
    })
    .exhaustive();
}
