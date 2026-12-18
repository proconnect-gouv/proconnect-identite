import type { NextFunction, Request, Response } from "express";
import HttpErrors from "http-errors";
import { AssertionError } from "node:assert";
import Provider, { errors } from "oidc-provider";
import { z } from "zod";
import { SESSION_MAX_AGE_IN_SECONDS } from "../config/env";
import { OidcError } from "../config/errors";
import { context } from "../connectors/context";
import {
  doesAcrSatisfiesCertificationDirigeantRequirements,
  getCurrentAssuranceLevels,
  getSelectedOrganizationIdFromAuthenticatedSession,
  getSessionStandardizedAuthenticationMethodsReferences,
  getUserFromAuthenticatedSession,
  isWithinAuthenticatedSession,
} from "../managers/session/authenticated";
import { clearInteractionSession } from "../managers/session/interaction";
import {
  setLoginHintInUnauthenticatedSession,
  setSiretHintInUnauthenticatedSession,
} from "../managers/session/unauthenticated";
import { setGrantOrganization } from "../repositories/redis/grant-organization";
import {
  acrFromAssuranceLevels,
  certificationDirigeantRequested,
  isAcrSatisfied,
  isThereAnyRequestedAcr,
} from "../services/acr-checks";
import { oidcErrorSchema, siretSchema } from "../services/custom-zod-schemas";
import epochTime from "../services/epoch-time";
import { track } from "../services/log";

const { oidc_clients } = context.repository;

export const interactionStartControllerFactory =
  (oidcProvider: Provider) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const {
      cid: interactionCid,
      uid: interactionId,
      params,
      prompt,
    } = await oidcProvider.interactionDetails(req, res);
    const { client_id, login_hint, siret_hint, sp_name } =
      params as OIDCContextParams;

    req.session.certificationDirigeantRequested =
      certificationDirigeantRequested(prompt);
    // unlike the uid, the cid is shared by every interaction of one authorization request
    req.session.interactionCid = interactionCid;
    req.session.interactionId = interactionId;
    req.session.pendingCertificationDirigeantOrganizationId = undefined;
    req.session.redirectTo = `/interaction/${interactionId}/login`;
    req.session.prompt = prompt;
    req.session.spName = sp_name || undefined;

    const oidcClient = await oidc_clients.findByClientId(client_id);
    req.session.authForProconnectFederation =
      oidcClient?.is_proconnect_federation;

    if (login_hint) {
      setLoginHintInUnauthenticatedSession(req, login_hint);
    }

    if (siret_hint) {
      const result = siretSchema().safeParse(siret_hint);
      if (!result.success) {
        return next(
          new HttpErrors.BadRequest(
            `Siret_hint ${siret_hint} is not valid (should be 14 digits)`,
          ),
        );
      }
      setSiretHintInUnauthenticatedSession(req, siret_hint);
    }

    if (prompt.name === "login" && prompt.reasons.includes("login_prompt")) {
      return res.redirect(`/users/start-sign-in`);
    }

    if (prompt.name === "login" || prompt.name === "choose_organization") {
      if (
        login_hint &&
        isWithinAuthenticatedSession(req.session) &&
        getUserFromAuthenticatedSession(req).email !== login_hint
      ) {
        return res.redirect(`/users/start-sign-in`);
      }

      return res.redirect(`/interaction/${interactionId}/login`);
    }

    // Skip consent interaction since application consent is always granted
    // Support for prompt=consent is still required by the spec.
    if (prompt.name === "consent") {
      return res.redirect(`/interaction/${interactionId}/login`);
    }

    if (prompt.name === "select_organization") {
      return res.redirect(`/users/select-organization`);
    }

    if (prompt.name === "update_userinfo") {
      return res.redirect(`/users/personal-information`);
    }

    return next(new Error(`unknown_interaction_name ${prompt.name}`));
  };

export const interactionEndControllerFactory =
  (oidcProvider: Provider) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        uid: interactionId,
        prompt,
        params,
      } = await oidcProvider.interactionDetails(req, res);

      // The navigation guards rely on session values written by the interaction
      // start route; restart the interaction if they were written for another one.
      if (interactionId !== req.session.interactionId) {
        track("interaction.session.mismatch", {
          interaction_id: interactionId,
          session_interaction_id: req.session.interactionId,
        });
        return res.redirect(`/interaction/${interactionId}`);
      }

      const user = getUserFromAuthenticatedSession(req);

      const amr = getSessionStandardizedAuthenticationMethodsReferences(req);
      const ts = user.last_sign_in_at
        ? epochTime(user.last_sign_in_at)
        : undefined;

      // navigation guards guarantee organization selection
      const organizationId =
        getSelectedOrganizationIdFromAuthenticatedSession(req);
      if (organizationId === null) {
        return next(new Error("organization should be selected"));
      }

      let currentAcr: string | null;

      if (
        params?.["acr_values"] === "eidas1" &&
        !isThereAnyRequestedAcr(prompt)
      ) {
        // Previously, OIDC clients were required to include `acr_values=eidas1` as a query parameter in the /authorize request.
        // Some clients may still expect the returned ACR to be "eidas1" for successful authentication.
        // We maintain this legacy behavior until all OIDC clients have been properly migrated.
        currentAcr = "eidas1";
      } else if (
        certificationDirigeantRequested(prompt) &&
        (await doesAcrSatisfiesCertificationDirigeantRequirements(
          req,
          organizationId,
        ))
      ) {
        currentAcr =
          "https://proconnect.gouv.fr/assurance/certification-dirigeant";
      } else {
        currentAcr = acrFromAssuranceLevels(
          await getCurrentAssuranceLevels(req, organizationId),
        );
      }

      let result: OidcInteractionResults = {
        login: {
          accountId: user.id.toString(),
          acr: currentAcr || undefined,
          amr,
          ts,
        },
        select_organization: false,
        update_userinfo: false,
      };
      if (prompt.name === "select_organization") {
        result.select_organization = true;
      }

      if (prompt.name === "update_userinfo") {
        result.update_userinfo = true;
      }

      if (!isAcrSatisfied(prompt, currentAcr)) {
        return next(
          new OidcError(
            "access_denied",
            "none of the requested ACRs could be obtained",
            {
              cause: new AssertionError({
                expected: prompt,
                actual: currentAcr,
                operator: "isAcrSatisfied",
              }),
            },
          ),
        );
      }

      // A new grant per interaction: tokens issued for a previous organization
      // reference the previous grant and are rejected once the session moves on.
      // oidc-provider's default loadExistingGrant loads it through result.consent,
      // then through session.grantIdFor until it expires.
      const { client_id, scope, claims } = params as OIDCContextParams;
      const grant = new oidcProvider.Grant({
        accountId: user.id.toString(),
        clientId: client_id,
      });
      grant.addOIDCScope(scope);
      if (claims) {
        // already validated by oidc-provider at /authorize
        const { id_token, userinfo } = JSON.parse(claims);
        grant.addOIDCClaims([
          ...Object.keys(id_token ?? {}),
          ...Object.keys(userinfo ?? {}),
        ]);
      }
      const grantId = await grant.save();
      await setGrantOrganization(
        grantId,
        { organizationId, acr: currentAcr || undefined },
        SESSION_MAX_AGE_IN_SECONDS,
      );
      result.consent = { grantId };

      const { spName } = req.session;
      clearInteractionSession(req);

      const resumeUrl = await oidcProvider.interactionResult(req, res, result);

      return res.render("autosubmit-form", {
        pageTitle: "Redirection en cours",
        actionLabel: spName ? `Redirection vers ${spName}…` : "Redirection…",
        actionPath: resumeUrl,
        actionMethod: "get",
      });
    } catch (error) {
      if (error instanceof errors.SessionNotFound) {
        // we may have taken to long to provide a session to the user since he has been redirected
        // we fail silently
        track("interaction.session.not_found", {
          interaction_id: req.session.interactionId,
        });
        return res.redirect("/");
      }

      next(error);
    }
  };

export const interactionErrorControllerFactory =
  (oidcProvider: Provider) => async (req: Request, res: Response) => {
    clearInteractionSession(req);

    const schema = z.object({
      error: oidcErrorSchema(),
      // Human-readable ASCII encoded text description of the error.
      error_description: z
        .string()
        .regex(/^[\x20-\x7E]*$/)
        .optional(),
    });

    const { error, error_description } = await schema.parseAsync(req.query);

    await oidcProvider.interactionFinished(req, res, {
      error,
      error_description,
    });
  };
