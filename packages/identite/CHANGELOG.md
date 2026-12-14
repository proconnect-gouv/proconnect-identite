# @proconnect-gouv/proconnect.identite

## 17.1.2

### Patch Changes

- Updated dependencies [[`fca023c`](https://github.com/proconnect-gouv/proconnect-identite/commit/fca023ce69b61722b6d766fa87f19debc8923638)]:
  - @proconnect-gouv/proconnect.api_entreprise@3.0.0

## 17.1.1

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm
- Updated dependencies [[`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.12
  - @proconnect-gouv/proconnect.api_entreprise@2.3.1
  - @proconnect-gouv/proconnect.core@1.1.2
  - @proconnect-gouv/proconnect.insee@2.0.1
  - @proconnect-gouv/proconnect.registre_national_entreprises@4.1.1

## 17.1.0

### Minor Changes

- [#2424](https://github.com/proconnect-gouv/proconnect-identite/pull/2424) [`97bfc2c`](https://github.com/proconnect-gouv/proconnect-identite/commit/97bfc2ca795440d853f8e295f26f2be7a5048b67) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Ajoute la colonne `users.totp_display_name`, le champ `totp_display_name` à `UserSchema` (`null` par défaut) et `authenticators.rename`, qui renomme une clé d'accès sans toucher à ses compteurs. La réinitialisation de la double authentification remet aussi ce nom à `null`.

## 17.0.0

### Major Changes

- [#2414](https://github.com/proconnect-gouv/proconnect-identite/pull/2414) [`1b8f27b`](https://github.com/proconnect-gouv/proconnect-identite/commit/1b8f27b1ebba511ae4fda064460e7f9d38d5fa88) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findEmailInDeliverabilityWhiteListFactory` (`repositories/email-deliverability-whitelist`) et l'entrée `email_deliverability_whitelist` de `connectors` : la vérification de délivrabilité lit maintenant la base en Drizzle depuis l'application.

- [#2416](https://github.com/proconnect-gouv/proconnect-identite/pull/2416) [`34cded0`](https://github.com/proconnect-gouv/proconnect-identite/commit/34cded02cb672ca85f29718379f2a7dd54175fc3) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findByResetPasswordTokenFactory` (`repositories/user`) et l'entrée `users.findByResetPasswordToken` de `connectors` : la réinitialisation de mot de passe lit maintenant la base en Drizzle depuis l'application.

- [#2419](https://github.com/proconnect-gouv/proconnect-identite/pull/2419) [`d60638e`](https://github.com/proconnect-gouv/proconnect-identite/commit/d60638e523dfd4018aa7b33367001c9181bad961) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findBySiretFactory` (`repositories/organization`) et l'entrée `organizations.findBySiret` de `connectors` : la garde de navigation lit maintenant la base en Drizzle depuis l'application.

- [#2420](https://github.com/proconnect-gouv/proconnect-identite/pull/2420) [`3e728cb`](https://github.com/proconnect-gouv/proconnect-identite/commit/3e728cb5acd3254e3fef5665f32ac57dd45e2291) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findPendingByUserIdFactory` (`repositories/organization`) et l'entrée `organizations.findPendingByUserId` de `connectors` : la page des organisations lit maintenant la base en Drizzle depuis l'application.

- [#2417](https://github.com/proconnect-gouv/proconnect-identite/pull/2417) [`678828a`](https://github.com/proconnect-gouv/proconnect-identite/commit/678828a72299c2b41f421aa048981c9fd6b73ad3) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findPendingModerationFactory` (`repositories/moderation`) et l'entrée `moderations.findPending` de `connectors` : la décision d'adhésion lit maintenant la base en Drizzle depuis l'application.

- [#2418](https://github.com/proconnect-gouv/proconnect-identite/pull/2418) [`8577ae3`](https://github.com/proconnect-gouv/proconnect-identite/commit/8577ae3f1fe900d0a242e04d97755a7b4c96fc7d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findRejectedModerationFactory` (`repositories/moderation`) et l'entrée `moderations.findRejected` de `connectors` : la décision d'adhésion lit maintenant la base en Drizzle depuis l'application.

- [#2535](https://github.com/proconnect-gouv/proconnect-identite/pull/2535) [`83f822e`](https://github.com/proconnect-gouv/proconnect-identite/commit/83f822e5ff3f5b82071491b4baf16e36aab2cf81) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `updateAuthenticatorFactory` (`repositories/authenticator`), exposé aussi par `connectors` (`authenticators.update`). L'application identite met à jour le compteur d'une clé d'accès avec Drizzle.

## 16.0.0

### Major Changes

- [#2453](https://github.com/proconnect-gouv/proconnect-identite/pull/2453) [`918ab32`](https://github.com/proconnect-gouv/proconnect-identite/commit/918ab32555b01df0363e8d531b6c6a4331ef0970) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Remplace `getMemberIdsPromotedByDomain` (`services/organization`) par `getMembershipChangesByDomainVerification({ domain, members, verification_type })`, la règle unique de ce qu'un domaine validé ou refusé fait aux membres de l'organisation dont l'email est sur ce domaine. Pour un type validé, elle renvoie `{ kind: "domain_approved", promoted_members, verification_type }` avec les membres non vérifiés ou `domain_not_verified_yet` ; pour un type refusé, `{ kind: "domain_refused", removed_members, verification_type }` avec tous les membres du domaine, quel que soit leur rattachement.

- [#2429](https://github.com/proconnect-gouv/proconnect-identite/pull/2429) [`304e89d`](https://github.com/proconnect-gouv/proconnect-identite/commit/304e89d2169c5a112af5d1465799151ebf9a871a) Thanks [@douglasduteil](https://github.com/douglasduteil)! - AuthorizationRequestOutcomeEnum gagne la valeur signed_out : une ligne de users_oidc_clients avec outcome = 'signed_out' enregistre une déconnexion demandée par un service ; un match exhaustif sur l'enum doit traiter ce cas. Ajout de la colonne sid à users_oidc_clients (identifiant de session oidc-provider propre au service) : BaseAuthorizationRequest gagne sid obligatoire, et upsertAuthorizationRequest le conserve quand une écriture suivante de la même interaction n'en a pas

### Minor Changes

- [#2445](https://github.com/proconnect-gouv/proconnect-identite/pull/2445) [`efdd64d`](https://github.com/proconnect-gouv/proconnect-identite/commit/efdd64d8c342b586c76ac4e6717323d4486bf16d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Le runtime ajoute `certificationDirigeantActivities` (schémas zod des actions `certification_dirigeant.certified`, `.close_matched`, `.not_matched` et `.not_covered`) et `getCertificationDirigeantActivity`, qui transforme le résultat de `processCertificationDirigeant` en l'une de ces actions. `outcome` porte le registre consulté, la raison d'un échec et, pour une correspondance partielle seulement, `diff` : pour chaque critère discordant, la valeur FranceConnect et celle du registre, telles que reçues (`raw`) et telles que comparées (`compared`). Ces schémas ne font pas encore partie de `activityContextSchemas` : l'application qui les écrit les passe à `createIdentiteRuntime` comme ses propres actions, et un lecteur du journal les ajoute à ses schémas. identite exporte `compareCriteria`, d'où `certificationScore` tire désormais ses critères concordants.

## 15.0.0

### Major Changes

- [#2396](https://github.com/proconnect-gouv/proconnect-identite/pull/2396) [`33604f3`](https://github.com/proconnect-gouv/proconnect-identite/commit/33604f32fb4393ec60e413f0b7bace8e94ac22fc) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `findByVerifiedEmailDomainFactory` (`repositories/organization`) et l'entrée `organizations.findByVerifiedEmailDomain` de `connectors` : les suggestions d'organisation lisent maintenant la base en Drizzle depuis l'application.

- [#2394](https://github.com/proconnect-gouv/proconnect-identite/pull/2394) [`c1167a1`](https://github.com/proconnect-gouv/proconnect-identite/commit/c1167a150b16060ca704059e98040414bbf7a009) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire le champ `has_been_greeted` de `BaseUserOrganizationLink` et des requêtes de `repositories/organization` et `repositories/user_organisation` : la colonne n'existe plus.

## 14.0.0

### Major Changes

- [#2387](https://github.com/proconnect-gouv/proconnect-identite/pull/2387) [`e4b4789`](https://github.com/proconnect-gouv/proconnect-identite/commit/e4b4789b5eb0ad01d9b4ce216fe81cce40a2c70b) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `createUserOrganizationFactory` (`repositories/user_organisation`), exposé aussi par `connectors`. L'application identite rattache maintenant un membre à une organisation avec `addMembership` du runtime, qui crée le rattachement et écrit la ligne `member.joined` dans la même transaction.

- [#2390](https://github.com/proconnect-gouv/proconnect-identite/pull/2390) [`03426c3`](https://github.com/proconnect-gouv/proconnect-identite/commit/03426c325f3439e0ee9587a2088d51e62589fe04) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `createModerationFactory` (`repositories/moderation`), exposé aussi par `connectors`. L'application identite ouvre maintenant une modération avec `openModeration` du runtime, qui crée la modération et écrit la ligne `moderation.opened` dans la même transaction.

- [#2389](https://github.com/proconnect-gouv/proconnect-identite/pull/2389) [`cc30f4f`](https://github.com/proconnect-gouv/proconnect-identite/commit/cc30f4f98277b7833b7ca5949f5617916be3b2e2) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `deleteUserFactory` (`repositories/user`), exposé aussi par `connectors`. L'application identite supprime maintenant un compte avec `deleteUser` du runtime, qui fait la suppression et écrit la ligne `user.deleted` dans la même transaction.

- [#2386](https://github.com/proconnect-gouv/proconnect-identite/pull/2386) [`0791585`](https://github.com/proconnect-gouv/proconnect-identite/commit/0791585ecd627035cb1a633dbc20956a08f58ad7) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `deleteFranceconnectUserinfoFactory` et `upsertFranceconnectUserinfoFactory` (`repositories/franceconnect_userinfo`), exposés aussi par `connectors`. L'application identite relie et délie maintenant une identité FranceConnect avec `connectFranceConnect` et `disconnectFranceConnect` du runtime, qui écrivent la ligne `franceconnect.connected` ou `franceconnect.disconnected` dans la même transaction que la modification.

- [#2384](https://github.com/proconnect-gouv/proconnect-identite/pull/2384) [`27b202a`](https://github.com/proconnect-gouv/proconnect-identite/commit/27b202a9a33f7143c9e62e4831e24341ce320749) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `deleteUserOrganizationFactory` (`repositories/user_organisation`), exposé aussi par `connectors`. L'application identite supprime maintenant un rattachement avec `removeMembership` du runtime, qui fait la suppression et écrit la ligne `member.removed` dans la même transaction.

- [#2391](https://github.com/proconnect-gouv/proconnect-identite/pull/2391) [`c8d53f1`](https://github.com/proconnect-gouv/proconnect-identite/commit/c8d53f17eeb1b0caff4b5e9031f7cee2b31dec1b) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `updateUserOrganizationFactory` (`repositories/user_organisation`), exposé aussi par `connectors`. L'application identite modifie maintenant un rattachement avec `updateMembership` du runtime, qui fait la modification et écrit la ligne `member.updated` dans la même transaction.

## 13.0.0

### Major Changes

- [#2372](https://github.com/proconnect-gouv/proconnect-identite/pull/2372) [`a31ca3e`](https://github.com/proconnect-gouv/proconnect-identite/commit/a31ca3e90bcd2b874e754159d3597a720f7a62b0) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Retire `markDomainAsVerifiedFactory` (`managers/organization`) et `assignUserVerificationTypeToDomainFactory` (`managers/user`), ainsi que les repositories qu'ils étaient seuls à utiliser (`email_domains.deleteEmailDomainsByVerificationTypes`, `organizations.findUsers`), sans appelant depuis que les deux applications passent par `markDomainAsVerified` du runtime.

## 12.0.0

### Major Changes

- [#2362](https://github.com/proconnect-gouv/proconnect-identite/pull/2362) [`da31f6d`](https://github.com/proconnect-gouv/proconnect-identite/commit/da31f6d036c7569c0184962bb9bc6d14d12f04a1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - `getOrganizationInfo` et `processCertificationDirigeant` renvoient leurs issues au lieu d'écrire dans la console ou de lever des erreurs.

  Migration :
  - `getOrganizationInfo` renvoie un `OrganizationInfoLookup` : faites un `match` sur `kind` au lieu d'attraper `InvalidSiretError`, `NotFoundError` ou `ApiEntrepriseConnectionError`.
    - `found` : les données sont dans `organization_info` ; `rne.kind` vaut `enriched`, ou `failed` avec l'`exception` du registre national des entreprises.
    - `invalid_siret` : le SIRET ou SIREN est mal formé ou refusé par entreprise.api.gouv.fr ; `exception` est une `InvalidSiretError` dont la `cause` porte le refus d'entreprise.api.gouv.fr.
    - `not_diffusible` : l'établissement n'est pas diffusible.
    - `api_entreprise_failed` : entreprise.api.gouv.fr a échoué, avec l'`exception`.
  - `processCertificationDirigeant` ajoute `details.source_selection` (`SourceSelection`) : `preferred`, ou `fallback` avec l'`exception` du registre national des entreprises quand les mandataires viennent d'entreprise.api.gouv.fr.
  - Les erreurs `InvalidSiretError`, `NotFoundError` et `ApiEntrepriseConnectionError` restent exportées.

### Minor Changes

- [#2365](https://github.com/proconnect-gouv/proconnect-identite/pull/2365) [`e47d7dd`](https://github.com/proconnect-gouv/proconnect-identite/commit/e47d7dd69c76c7b8c8dc8094c8ec4ac574278e75) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajoute `getMemberIdsPromotedByDomain` dans `services/organization` : à partir d'un domaine et des membres d'une organisation, renvoie les identifiants des membres à promouvoir au rattachement `domain`.

## 11.0.0

### Major Changes

- [#2345](https://github.com/proconnect-gouv/proconnect-identite/pull/2345) [`434653c`](https://github.com/proconnect-gouv/proconnect-identite/commit/434653cb36cc334edf2bdf81df47fe4904f4c6cc) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ajout des colonnes interaction_cid et outcome à users_oidc_clients, avec un index unique partiel sur interaction_cid ; addConnection devient upsertAuthorizationRequest (met à jour la ligne d'une même interaction au lieu d'en ajouter une), les types Connection et BaseConnection deviennent AuthorizationRequest et BaseAuthorizationRequest avec interaction_cid et outcome obligatoires ; AuthorizationRequestOutcomeEnum (zod) partage les valeurs de outcome

## 10.5.0

### Minor Changes

- [#2242](https://github.com/proconnect-gouv/proconnect-identite/pull/2242) [`31652e6`](https://github.com/proconnect-gouv/proconnect-identite/commit/31652e608dd645911f7cd5710fc5395c81bb8a5f) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ajout du schéma zod UserSchema, le type User en est dérivé

## 10.4.0

### Minor Changes

- [#2154](https://github.com/proconnect-gouv/proconnect-identite/pull/2154) [`6894647`](https://github.com/proconnect-gouv/proconnect-identite/commit/6894647574f1482cf9a7064dc5188d09cf9ded2a) Thanks [@douglasduteil](https://github.com/douglasduteil)! - suppression des paramètres inutilisés additionalWhereClause et additionalParams de findUsersByOrganization

### Patch Changes

- Updated dependencies [[`d7a9f69`](https://github.com/proconnect-gouv/proconnect-identite/commit/d7a9f69111ae9fe6b9c99a38e64258acc0663686)]:
  - @proconnect-gouv/proconnect.core@1.1.0

## 10.3.0

### Minor Changes

- [#2175](https://github.com/proconnect-gouv/proconnect-identite/pull/2175) [`ab7f8af`](https://github.com/proconnect-gouv/proconnect-identite/commit/ab7f8af1394f815d9b7fa25726d7b482cc80b632) Thanks [@rdubigny](https://github.com/rdubigny)! - ajout de la fonction getUserOrganization dans les repositories

## 10.2.2

### Patch Changes

- [#2170](https://github.com/proconnect-gouv/proconnect-identite/pull/2170) [`5fc628d`](https://github.com/proconnect-gouv/proconnect-identite/commit/5fc628d82e7b2ae0bcc1961d5d7a7e3f1fd0c7d2) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - renommage de la variable allowLocalhost pour FranceConnect en allowInsecureRequests
- Updated dependencies [[`9a0ca7c`](https://github.com/proconnect-gouv/proconnect-identite/commit/9a0ca7c55d8ad6dd70cd49f6ddf470a4ee436f42)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.5

## 10.2.1

### Patch Changes

- [#2174](https://github.com/proconnect-gouv/proconnect-identite/pull/2174) [`bdc9f6d`](https://github.com/proconnect-gouv/proconnect-identite/commit/bdc9f6d34c80b3a5fe1bb3ad9f97212a8e913932) Thanks [@Dev-next-gen](https://github.com/Dev-next-gen)! - normalizeText retire tous les diacritiques (ñ, ã, á, ř…) et traite pareil les accents composés et décomposés
- Updated dependencies [[`4c83789`](https://github.com/proconnect-gouv/proconnect-identite/commit/4c837898d9c1e2781525aed02d7b53cc4f755f11)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.4

## 10.2.0

### Minor Changes

- [#2082](https://github.com/proconnect-gouv/proconnect-identite/pull/2082) [`7abdcbe`](https://github.com/proconnect-gouv/proconnect-identite/commit/7abdcbe0a863f5955f6b5f46b547d70d1d748a91) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - récupération de la dénomination usuelle de l'établissement dans les organization info

### Patch Changes

- Updated dependencies [[`7abdcbe`](https://github.com/proconnect-gouv/proconnect-identite/commit/7abdcbe0a863f5955f6b5f46b547d70d1d748a91)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.3.0
  - @proconnect-gouv/proconnect.registre_national_entreprises@4.1.0

## 10.1.0

### Minor Changes

- [#2131](https://github.com/proconnect-gouv/proconnect-identite/pull/2131) [`02a93a0`](https://github.com/proconnect-gouv/proconnect-identite/commit/02a93a026cea553396241c2642a339f7713ecc95) Thanks [@rdubigny](https://github.com/rdubigny)! - réusinage de la vérification par email du contact officiel

## 10.0.2

### Patch Changes

- [#2129](https://github.com/proconnect-gouv/proconnect-identite/pull/2129) [`bab7ae7`](https://github.com/proconnect-gouv/proconnect-identite/commit/bab7ae77defd41e0821bc94e4423b47eb0a83f66) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - suppression de l'utilisation du fichier operateur_lolf.json et prise en compte du tag isAdministrationEtat du Grist

- Updated dependencies [[`bab7ae7`](https://github.com/proconnect-gouv/proconnect-identite/commit/bab7ae77defd41e0821bc94e4423b47eb0a83f66)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.2

## 10.0.1

### Patch Changes

- [#2094](https://github.com/proconnect-gouv/proconnect-identite/pull/2094) [`0afc6b7`](https://github.com/proconnect-gouv/proconnect-identite/commit/0afc6b76accb00b2e1ca38e86c78041f2478b256) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add authenticator factories and Authenticator/BaseAuthenticator types to package

- [#2097](https://github.com/proconnect-gouv/proconnect-identite/pull/2097) [`71acb32`](https://github.com/proconnect-gouv/proconnect-identite/commit/71acb32f32b482184d754ac072cba4cb74066b8c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add findEmailInDeliverabilityWhiteListFactory

- [#2095](https://github.com/proconnect-gouv/proconnect-identite/pull/2095) [`1c684a3`](https://github.com/proconnect-gouv/proconnect-identite/commit/1c684a39934267e41905f665f12620b8710ed417) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add moderation factories and ModerationNotFoundError to package

- [#2096](https://github.com/proconnect-gouv/proconnect-identite/pull/2096) [`9e04136`](https://github.com/proconnect-gouv/proconnect-identite/commit/9e04136e70f8c8dfcfd1e6d1211069378f4b621c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add oidc-client factories and OidcClient/BaseConnection/Connection types to package

- [#2093](https://github.com/proconnect-gouv/proconnect-identite/pull/2093) [`a397677`](https://github.com/proconnect-gouv/proconnect-identite/commit/a397677b9f26b9a45131afff072b42e1c2b81594) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add findBySiretFactory, findPendingByUserIdFactory, findByVerifiedEmailDomainFactory, getUserOrganizationLinkFactory

- [#2090](https://github.com/proconnect-gouv/proconnect-identite/pull/2090) [`32c84ff`](https://github.com/proconnect-gouv/proconnect-identite/commit/32c84ff83ceabe1183279d25747086db55e76684) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add deleteUserFactory, findByMagicLinkTokenFactory and findByResetPasswordTokenFactory

- [#2089](https://github.com/proconnect-gouv/proconnect-identite/pull/2089) [`6234667`](https://github.com/proconnect-gouv/proconnect-identite/commit/62346672fac844e82c2bc830c0e712a97e52498e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - add deleteUserOrganizationFactory and wire upsert/linkUserToOrganization into connectors context

- Updated dependencies [[`60483ba`](https://github.com/proconnect-gouv/proconnect-identite/commit/60483bac96811590a0b89958caca1039e6501162), [`f61beba`](https://github.com/proconnect-gouv/proconnect-identite/commit/f61bebaf88b6e354eb778528fc358ee0349d154a)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.1

## 10.0.0

### Major Changes

- [#1984](https://github.com/proconnect-gouv/proconnect-identite/pull/1984) [`e8f9cad`](https://github.com/proconnect-gouv/proconnect-identite/commit/e8f9cad9f1ea03229d1c019b6649ae553e3c2a5d) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - suppression de l'ancien script de calcul de is_service_public et des fichiers liés

### Patch Changes

- Updated dependencies [[`e8f9cad`](https://github.com/proconnect-gouv/proconnect-identite/commit/e8f9cad9f1ea03229d1c019b6649ae553e3c2a5d)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@3.0.0

## 9.1.3

### Patch Changes

- [#1985](https://github.com/proconnect-gouv/proconnect-identite/pull/1985) [`9cfb337`](https://github.com/proconnect-gouv/proconnect-identite/commit/9cfb3370ef88ba44235eae83b26d6dbd7c31b139) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔧 Simplification du type du paramètre de `isOrganizationCoveredByCertificationDirigeant` : `Organization` → `Pick<Organization, "cached_categorie_juridique">`

## 9.1.2

### Patch Changes

- [#1969](https://github.com/proconnect-gouv/proconnect-identite/pull/1969) [`8b22b17`](https://github.com/proconnect-gouv/proconnect-identite/commit/8b22b17fabfaf82ce8cabf0dcb154041216d9c1d) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ajout de whitelist d'administrations d'état

- Updated dependencies [[`8b22b17`](https://github.com/proconnect-gouv/proconnect-identite/commit/8b22b17fabfaf82ce8cabf0dcb154041216d9c1d)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@2.0.2

## 9.1.1

### Patch Changes

- [#1931](https://github.com/proconnect-gouv/proconnect-identite/pull/1931) [`40be4f7`](https://github.com/proconnect-gouv/proconnect-identite/commit/40be4f7cdd4ce339637e28155a4163edfc14848c) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - 🗃️ Renseigne allow_editing à true pour les modérations avec un motif de refus connu

## 9.1.0

### Minor Changes

- [#1934](https://github.com/proconnect-gouv/proconnect-identite/pull/1934) [`169a4a5`](https://github.com/proconnect-gouv/proconnect-identite/commit/169a4a5927ef29b90c9a155433c9b2a5cfff2ca6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Les exports `*Types` sont renommés selon une convention uniforme : tableaux `as const` → `*Values`, schémas Zod → `*Enum`.

  | Avant                                   | Après                                                                           |
  | --------------------------------------- | ------------------------------------------------------------------------------- |
  | `LinkTypes`                             | `LinkEnum`                                                                      |
  | `StrongLinkTypes`                       | `StrongLinkValues`                                                              |
  | `WeakLinkTypes`                         | `WeakLinkValues`                                                                |
  | `SuperWeakLinkTypes`                    | `SuperWeakLinkValues` + `SuperWeakLinkEnum`                                     |
  | `UnverifiedLinkTypes`                   | `UnverifiedLinkValues` + `UnverifiedLinkEnum`                                   |
  | `EmailDomainApprovedVerificationTypes`  | `EmailDomainApprovedVerificationEnum`                                           |
  | `EmailDomainPendingVerificationTypes`   | `EmailDomainPendingVerificationValues` + `EmailDomainPendingVerificationEnum`   |
  | `EmailDomainRejectedVerificationTypes`  | `EmailDomainRejectedVerificationValues` + `EmailDomainRejectedVerificationEnum` |
  | `EmailDomainNoPendingVerificationTypes` | `EmailDomainNoPendingVerificationEnum`                                          |
  | `EmailDomainVerificationTypes`          | `EmailDomainVerificationEnum`                                                   |

## 9.0.0

### Patch Changes

- Updated dependencies [[`39588a4`](https://github.com/proconnect-gouv/proconnect-identite/commit/39588a45f4e9737b5577ad0c7a8635a88b59cff0)]:
  - @proconnect-gouv/proconnect.registre_national_entreprises@4.0.0

## 8.1.1

### Patch Changes

- [#1956](https://github.com/proconnect-gouv/proconnect-identite/pull/1956) [`c6edfcd`](https://github.com/proconnect-gouv/proconnect-identite/commit/c6edfcde00c5c5ff0eed2d72f3f9f44d89d8b77a) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ajout temporaire des JSON et du calcul legacy is-service-public pour pouvoir utiliser les deux versions du calcul en même temps

- Updated dependencies [[`c6edfcd`](https://github.com/proconnect-gouv/proconnect-identite/commit/c6edfcde00c5c5ff0eed2d72f3f9f44d89d8b77a)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@2.0.1

## 8.1.0

### Minor Changes

- [#1954](https://github.com/proconnect-gouv/proconnect-identite/pull/1954) [`3afca9b`](https://github.com/proconnect-gouv/proconnect-identite/commit/3afca9b8ba11ffbbeaae5834a6b8cabe810c55db) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - ✨ Ajoute le champ end_user_reason, qui correspond à la raison de refus d'une modération et le champs allow_editing qui autorise ou non l'utilisateur à éditer ses informations personnelles

## 8.0.0

### Major Changes

- [#1952](https://github.com/proconnect-gouv/proconnect-identite/pull/1952) [`969ed75`](https://github.com/proconnect-gouv/proconnect-identite/commit/969ed759bc129a2807074c50cba690cd47639bfc) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - - évolution du calcul du statut "administration" et ajout des statuts "collectivite territoriale", "administration d'état" et "service public administratif"
  - renommage de la fonction `isPublicService` en `computeServicePublicInfo`

### Patch Changes

- Updated dependencies [[`969ed75`](https://github.com/proconnect-gouv/proconnect-identite/commit/969ed759bc129a2807074c50cba690cd47639bfc)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@2.0.0

## 7.0.1

### Patch Changes

- [`c7e2d88`](https://github.com/proconnect-gouv/proconnect-identite/commit/c7e2d8870de0da81999001100e39e321eaffe740) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Correction de l'import de `pg` en `import type` dans `contexts.ts` pour éviter que le barrel `types` n'embarque `pg` dans les bundles navigateur.

- Updated dependencies [[`144fbc3`](https://github.com/proconnect-gouv/proconnect-identite/commit/144fbc324c404bf505b379fdbaca1a5bac85adec)]:
  - @proconnect-gouv/proconnect.annuaire_entreprises@1.1.5

## 7.0.0

### Patch Changes

- Updated dependencies [[`3bed9d7`](https://github.com/proconnect-gouv/proconnect-identite/commit/3bed9d70aa5cf97c6a8f1af3e8d8777da9863a00)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.2.0

## 6.0.0

### Patch Changes

- Updated dependencies [[`fff1869`](https://github.com/proconnect-gouv/proconnect-identite/commit/fff1869650e1c8e02e17671898a6e6d3217a15f2)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.1.0

## 5.0.0

### Major Changes

- [#1890](https://github.com/proconnect-gouv/proconnect-identite/pull/1890) [`33390bc`](https://github.com/proconnect-gouv/proconnect-identite/commit/33390bce208d6b7871ee4d7f7aeeb4307d8765fc) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - renomme is-syndicat-communal en is-small-etablissement-public

### Patch Changes

- [#1896](https://github.com/proconnect-gouv/proconnect-identite/pull/1896) [`a047317`](https://github.com/proconnect-gouv/proconnect-identite/commit/a0473170cd8a6d51fefde56724588fa232a00c51) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Les peerDependencies sont optionnelles et le devtools.typescript est retiré des dépendances

## 4.0.0

### Major Changes

- [#1853](https://github.com/proconnect-gouv/proconnect-identite/pull/1853) [`a1b3e74`](https://github.com/proconnect-gouv/proconnect-identite/commit/a1b3e74c2240f69b5b0a748228bc07ff8e04b3c1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajout des API INSEE et RNE au contexte global de l'application

### Patch Changes

- Updated dependencies [[`a1b3e74`](https://github.com/proconnect-gouv/proconnect-identite/commit/a1b3e74c2240f69b5b0a748228bc07ff8e04b3c1)]:
  - @proconnect-gouv/proconnect.registre_national_entreprises@3.0.0

## 3.0.0

### Major Changes

- [#1843](https://github.com/proconnect-gouv/proconnect-identite/pull/1843) [`c07b628`](https://github.com/proconnect-gouv/proconnect-identite/commit/c07b628d7daac833faa728d814132842a6518566) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Changement de nom des apis

## 2.0.0

### Major Changes

- [#1844](https://github.com/proconnect-gouv/proconnect-identite/pull/1844) [`a957ae4`](https://github.com/proconnect-gouv/proconnect-identite/commit/a957ae4c60f0c1567e02102173dae12f84f5be18) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Utilisation d'un context global pour utiliser les managers

## 1.7.1

### Patch Changes

- [#1858](https://github.com/proconnect-gouv/proconnect-identite/pull/1858) [`91607a8`](https://github.com/proconnect-gouv/proconnect-identite/commit/91607a8ee6193f1fad76a874a09d043ba179d826) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - Le typage de la fonction isPublicService oblige à passer tous les paramètres de Organization à la fonction, alors que seuls trois d'entre eux nous intéresse

## 1.7.0

### Minor Changes

- [#1762](https://github.com/proconnect-gouv/proconnect-identite/pull/1762) [`8d3fc90`](https://github.com/proconnect-gouv/proconnect-identite/commit/8d3fc90e8e1302ed3193b69baeecce66df0e9e1a) Thanks [@rdubigny](https://github.com/rdubigny)! - Les verification_type de la table email_domains ne peuvent plus être null. Ils prennent la valeur not_verified_yet à la place. On décommissione aussi la function forceJoinOrganization disponible via API au profil d'une logique centralisée dans Hyyypertool.

## 1.6.2

### Patch Changes

- [#1766](https://github.com/proconnect-gouv/proconnect-identite/pull/1766) [`68dcd88`](https://github.com/proconnect-gouv/proconnect-identite/commit/68dcd887dafaa3124b691d18c647a9a037d87541) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ajout de barrel file au dossier adapters

## 1.6.0

### Minor Changes

- [#1764](https://github.com/proconnect-gouv/proconnect-identite/pull/1764) [`6484e64`](https://github.com/proconnect-gouv/proconnect-identite/commit/6484e64f558493b5963d32681dab645484b87693) Thanks [@rdubigny](https://github.com/rdubigny)! - Ajout d'une catégorie SuperWeakLinkTypes pour gérer les cas des domaines non vérifiés

## 1.5.0

### Minor Changes

- [#1720](https://github.com/proconnect-gouv/proconnect-identite/pull/1720) [`164a80a`](https://github.com/proconnect-gouv/proconnect-identite/commit/164a80a9b23a4fdd8f9adb11ab752608d8ec4735) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajout du lien « Domaine d'ordre professionnel » entre organisation et profile

### Patch Changes

- [#1736](https://github.com/proconnect-gouv/proconnect-identite/pull/1736) [`8c5923a`](https://github.com/proconnect-gouv/proconnect-identite/commit/8c5923a8d0384026b5c7f82a6b918d9cf9350a62) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Ajout du type verified_by_coop_mediation_numerique

## 1.4.0

### Minor Changes

- [#1694](https://github.com/proconnect-gouv/proconnect-identite/pull/1694) [`789f41f`](https://github.com/proconnect-gouv/proconnect-identite/commit/789f41fb10c20594c4336a1e800f4dfcc40f870d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajout des types Moderation avec des schémas Zod pour la validation à l'exécution

  Exporte `ModerationSchema`, `ModerationStatusSchema`, `ModerationTypeSchema` et leurs types TypeScript correspondants.

## 1.3.0

### Minor Changes

- [#1702](https://github.com/proconnect-gouv/proconnect-identite/pull/1702) [`8aa56f4`](https://github.com/proconnect-gouv/proconnect-identite/commit/8aa56f456bed0f13a00dc6e68c8699166d478e75) Thanks [@rdubigny](https://github.com/rdubigny)! - 🗃️ users_organizations.verification_type ne peut plus être null

  ✏️ renommage du schema pour les verification_type

## 1.2.0

### Minor Changes

- [#1577](https://github.com/proconnect-gouv/proconnect-identite/pull/1577) [`e2cc9d1`](https://github.com/proconnect-gouv/proconnect-identite/commit/e2cc9d1fec67acb4f6bf7bb437bf78da8f816c3f) Thanks [@arnaud-robin](https://github.com/arnaud-robin)! - 🧪 Mise a jour de l'algo de certification

## 1.1.0

### Minor Changes

- [#1449](https://github.com/proconnect-gouv/proconnect-identite/pull/1449) [`a12697c`](https://github.com/proconnect-gouv/proconnect-identite/commit/a12697c3785aea1bb737afec8ce52111132ec807) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajout de la fonction `isPublicService` pour identifier les services publics

  Nouvelle fonction exportée permettant de déterminer si une organisation est un service public en fonction de sa nature juridique, son statut administratif et des listes de référence officielles.

  Inspirée par https://github.com/annuaire-entreprises-data-gouv-fr/search-infra/blob/f1e56ac476b0b1730115f7b1f0667e8509ee5379/workflows/data_pipelines/elasticsearch/data_enrichment.py#L155-L189

  ```
  import { isPublicService } from "@proconnect-gouv/proconnect.identite/services/organization";

  isPublicService(my_oganization) =>> true/false
  ```

## 1.0.0

### Major Changes

- [#1455](https://github.com/proconnect-gouv/proconnect-identite/pull/1455) [`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Première version officiel des packages `@proconnect-gouv/*`

## 0.9.0

### Minor Changes

- [#1385](https://github.com/proconnect-gouv/proconnect-identite/pull/1385) [`5906294`](https://github.com/proconnect-gouv/proconnect-identite/commit/5906294b6618d0d2cc1865a836886a35d740feb4) Thanks [@dependabot](https://github.com/apps/dependabot)! - feat: migration vers Zod v4

  Migration de Zod v3 vers v4 - les utilisateurs du package doivent s'assurer que leur projet est compatible avec Zod v4 si ils importent des schémas ou types depuis ce package.

## 0.8.1

### Patch Changes

- [#1317](https://github.com/proconnect-gouv/proconnect-identite/pull/1317) [`749329f`](https://github.com/proconnect-gouv/proconnect-identite/commit/749329f4279db13151d42337e578cacbed8d2a26) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Correction du sélecteur lors de la suppression de domaines de vérification

  see [`b5893a5`](https://github.com/proconnect-gouv/proconnect-identite/commit/b5893a5412faeea47afd8b4c9683bae47d389089)

## 0.8.0

### Minor Changes

- [#1284](https://github.com/proconnect-gouv/proconnect-identite/pull/1284) [`30db367`](https://github.com/proconnect-gouv/proconnect-identite/commit/30db367114350ae67fbdf3a283858addfab56d26) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Renomme la vérification type "receipt_sent" en "proof_received"

## 0.7.0

### Minor Changes

- [#1282](https://github.com/proconnect-gouv/proconnect-identite/pull/1282) [`a3b52c3`](https://github.com/proconnect-gouv/proconnect-identite/commit/a3b52c33470f24bbe164d2435c717cb1f2f0a932) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Ajoute deux nouveaux types de vérification
  - in_liste_dirigeants_rne : Liste des dirigeants RNE
  - receipt_sent : Justificatif transmis

## 0.6.0

### Minor Changes

- [#1251](https://github.com/proconnect-gouv/proconnect-identite/pull/1251) [`2bd56c8`](https://github.com/proconnect-gouv/proconnect-identite/commit/2bd56c8c857fd7a819cbc787faf030547e18023c) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - Centralize handling of email domains verification (addition, deletion, update for a specific domain)

## 0.5.3

### Patch Changes

- [#1252](https://github.com/proconnect-gouv/proconnect-identite/pull/1252) [`d2d6759`](https://github.com/proconnect-gouv/proconnect-identite/commit/d2d6759458b98ccc153005537ac2f5d063d0495a) Thanks [@rdubigny](https://github.com/rdubigny)! - La vérification de domaine official_contact permet de créer un lien vérifié avec le type "domain" plutôt qu'un lien non vérifié lors d'une validation du domaine par hyyypertool.

## 0.5.2

### Patch Changes

- [#1021](https://github.com/proconnect-gouv/proconnect-identite/pull/1021) [`86ad73c`](https://github.com/proconnect-gouv/proconnect-identite/commit/86ad73c9bb43f7171c0bda7b06fba14837449c1e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ❎ Les erreurs sont nommées

## 0.5.1

### Patch Changes

- [#990](https://github.com/proconnect-gouv/proconnect-identite/pull/990) [`5ad2bd9`](https://github.com/proconnect-gouv/proconnect-identite/commit/5ad2bd9031d9b01902401990ba79affb0082eb43) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Correction d'un code d'erreur
  - si l'organisation est introuvable, `markDomainAsVerifiedFactory` retourne une erreur `NotFoundError` au lieu de `InseeNotFoundError`

## 0.5.0

### Minor Changes

- [#988](https://github.com/proconnect-gouv/proconnect-identite/pull/988) [`375ea4e`](https://github.com/proconnect-gouv/proconnect-identite/commit/375ea4e3c134bc70ae0bbda09663cc50fd511c59) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Prélevement d'un partie du buisness proconnect identité

## 0.4.0

### Minor Changes

- [#983](https://github.com/proconnect-gouv/proconnect-identite/pull/983) [`5f866a6`](https://github.com/proconnect-gouv/proconnect-identite/commit/5f866a6c57642229f8ccf8d517dc55519e7abee8) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Prélevement d'un partie du buisness proconnect identité

## 0.3.2

### Patch Changes

- [#975](https://github.com/proconnect-gouv/proconnect-identite/pull/975) [`8e57ecc`](https://github.com/proconnect-gouv/proconnect-identite/commit/8e57eccff4d3d614a4264b63f2583a63f82a88e6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage de moncomptepro en proconnect-identite

## 0.3.1

### Patch Changes

- [#964](https://github.com/proconnect-gouv/proconnect-identite/pull/964) [`eb63af3`](https://github.com/proconnect-gouv/proconnect-identite/commit/eb63af3bf33139adece820c1cfadf3ee387713f1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🧑‍💻 Ajout du package @gouvfr-lasuite/proconnect.devtools.typescript

  Partage de la configuration de TypeScript entre les packages.

## 0.3.0

### Minor Changes

- [#913](https://github.com/proconnect-gouv/proconnect-identite/pull/913) [`21d47b6`](https://github.com/proconnect-gouv/proconnect-identite/commit/21d47b6c00670b7bbea1ce1f59b96a91c59bbe7a) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Prélevement d'un partie du buisness proconnect identité

  Dans le cadres la migration du script d'import de comptes coop, une partie de du buisness proconnect est déplacées dans le package `@gouvfr-lasuite/proconnect.identite` pour permettre leur réutilisation dans Hyyypertool.
