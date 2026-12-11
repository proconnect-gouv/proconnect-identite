# @proconnect-gouv/proconnect.identite.database

## 3.1.2

### Patch Changes

- [#2601](https://github.com/proconnect-gouv/proconnect-identite/pull/2601) [`04cf4ef`](https://github.com/proconnect-gouv/proconnect-identite/commit/04cf4ef49566cfcda5163012eacf506b2c2f5717) Thanks [@rdubigny](https://github.com/rdubigny)! - ⚡️ Ajout des index `idx_users_magic_link_token` et `idx_authenticators_user_id`

## 3.1.1

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm

## 3.1.0

### Minor Changes

- [#2424](https://github.com/proconnect-gouv/proconnect-identite/pull/2424) [`97bfc2c`](https://github.com/proconnect-gouv/proconnect-identite/commit/97bfc2ca795440d853f8e295f26f2be7a5048b67) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Ajoute la colonne `users.totp_display_name`, le champ `totp_display_name` à `UserSchema` (`null` par défaut) et `authenticators.rename`, qui renomme une clé d'accès sans toucher à ses compteurs. La réinitialisation de la double authentification remet aussi ce nom à `null`.

## 3.0.0

### Major Changes

- [#2474](https://github.com/proconnect-gouv/proconnect-identite/pull/2474) [`b214548`](https://github.com/proconnect-gouv/proconnect-identite/commit/b214548ebe9fbcf93cff73053502fcb3e2643ab5) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Les colonnes horodatées de `users` (`created_at`, `updated_at`, `email_verified_at`, `last_sign_in_at`, `magic_link_sent_at`, `reset_password_sent_at`, `totp_key_verified_at`, `verify_email_sent_at`) sont typées en `Date` : Drizzle convertit les timestamps à la lecture, et une écriture `.returning()` renvoie directement un `User`. `build:schema` réapplique ce typage après `drizzle-kit pull`.

## 2.1.0

### Minor Changes

- [#2429](https://github.com/proconnect-gouv/proconnect-identite/pull/2429) [`304e89d`](https://github.com/proconnect-gouv/proconnect-identite/commit/304e89d2169c5a112af5d1465799151ebf9a871a) Thanks [@douglasduteil](https://github.com/douglasduteil)! - AuthorizationRequestOutcomeEnum gagne la valeur signed_out : une ligne de users_oidc_clients avec outcome = 'signed_out' enregistre une déconnexion demandée par un service ; un match exhaustif sur l'enum doit traiter ce cas. Ajout de la colonne sid à users_oidc_clients (identifiant de session oidc-provider propre au service) : BaseAuthorizationRequest gagne sid obligatoire, et upsertAuthorizationRequest le conserve quand une écriture suivante de la même interaction n'en a pas

## 2.0.0

### Major Changes

- [#2394](https://github.com/proconnect-gouv/proconnect-identite/pull/2394) [`c1167a1`](https://github.com/proconnect-gouv/proconnect-identite/commit/c1167a150b16060ca704059e98040414bbf7a009) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Supprime la colonne `has_been_greeted` de `users_organizations` : plus aucun code ne la lit ni ne l'écrit.

## 1.12.0

### Minor Changes

- [#2370](https://github.com/proconnect-gouv/proconnect-identite/pull/2370) [`d3dd8ca`](https://github.com/proconnect-gouv/proconnect-identite/commit/d3dd8cada634db4d3ed9a08d3b6f0ff4000ea97c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajoute la colonne `cause_activity_id` (entier, sans clé étrangère) à `activity_logs` : une ligne écrite en conséquence d'une autre action pointe vers la ligne de cette action.

## 1.11.0

### Minor Changes

- [#2369](https://github.com/proconnect-gouv/proconnect-identite/pull/2369) [`6971b21`](https://github.com/proconnect-gouv/proconnect-identite/commit/6971b2172c4aeeb7a58f121e88d9d4548fbb87b3) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajoute la table `activity_logs`, journal des actions (`action`, `actor_type`, `actor_ref`, `app` — l'application qui écrit la ligne —, `context` en `jsonb`, `created_at`, et `user_id`, `organization_id`, `moderation_id`, `interaction_cid` sans clé étrangère), avec les index `(organization_id, created_at)` et `(user_id, created_at)`, au schéma SQL et au schéma Drizzle.

## 1.10.1

### Patch Changes

- [#2365](https://github.com/proconnect-gouv/proconnect-identite/pull/2365) [`e47d7dd`](https://github.com/proconnect-gouv/proconnect-identite/commit/e47d7dd69c76c7b8c8dc8094c8ec4ac574278e75) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Développement avec `drizzle-orm` 0.45.4, la version utilisée par `@proconnect-gouv/proconnect.identite.runtime`.

## 1.10.0

### Minor Changes

- [#2345](https://github.com/proconnect-gouv/proconnect-identite/pull/2345) [`434653c`](https://github.com/proconnect-gouv/proconnect-identite/commit/434653cb36cc334edf2bdf81df47fe4904f4c6cc) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ajout des colonnes interaction_cid et outcome à users_oidc_clients, avec un index unique partiel sur interaction_cid ; addConnection devient upsertAuthorizationRequest (met à jour la ligne d'une même interaction au lieu d'en ajouter une), les types Connection et BaseConnection deviennent AuthorizationRequest et BaseAuthorizationRequest avec interaction_cid et outcome obligatoires ; AuthorizationRequestOutcomeEnum (zod) partage les valeurs de outcome

## 1.9.0

### Minor Changes

- [#2172](https://github.com/proconnect-gouv/proconnect-identite/pull/2172) [`679aa8a`](https://github.com/proconnect-gouv/proconnect-identite/commit/679aa8a857070ae1e361142f1279a130e4c8f222) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Ajoute la table recovery_words pour les mots de récupération

## 1.8.1

### Patch Changes

- [#2228](https://github.com/proconnect-gouv/proconnect-identite/pull/2228) [`0ac21e3`](https://github.com/proconnect-gouv/proconnect-identite/commit/0ac21e342a4942ef88863250971b1d34bded6535) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - met à jour le schéma pour inclure cached_denomination_usuelle_etablissement_principal

## 1.8.0

### Minor Changes

- [#2131](https://github.com/proconnect-gouv/proconnect-identite/pull/2131) [`02a93a0`](https://github.com/proconnect-gouv/proconnect-identite/commit/02a93a026cea553396241c2642a339f7713ecc95) Thanks [@rdubigny](https://github.com/rdubigny)! - réusinage de la vérification par email du contact officiel

## 1.7.0

### Minor Changes

- [#1989](https://github.com/proconnect-gouv/proconnect-identite/pull/1989) [`a1431c3`](https://github.com/proconnect-gouv/proconnect-identite/commit/a1431c3663e7eeeaebd71265195accee8466f326) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚀 Ajout d'un index composite sur les connexions des utilisateurs

  Ajoute un index `(user_id, created_at DESC)` sur la table `users_oidc_clients` pour accélérer la requête de listing des connexions d'un utilisateur triée par date de création, évitant un parcours séquentiel de la table.

## 1.6.0

### Minor Changes

- [#1981](https://github.com/proconnect-gouv/proconnect-identite/pull/1981) [`ebebea3`](https://github.com/proconnect-gouv/proconnect-identite/commit/ebebea3c34852a1629729c1391509385bd17647e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🗃️ le champ allow_editing sur la table modérations est falsy par défaut

## 1.5.1

### Patch Changes

- [#1931](https://github.com/proconnect-gouv/proconnect-identite/pull/1931) [`40be4f7`](https://github.com/proconnect-gouv/proconnect-identite/commit/40be4f7cdd4ce339637e28155a4163edfc14848c) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - 🗃️ Renseigne allow_editing à true pour les modérations avec un motif de refus connu

## 1.5.0

### Minor Changes

- [#1954](https://github.com/proconnect-gouv/proconnect-identite/pull/1954) [`3afca9b`](https://github.com/proconnect-gouv/proconnect-identite/commit/3afca9b8ba11ffbbeaae5834a6b8cabe810c55db) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - ✨ Ajoute le champ end_user_reason, qui correspond à la raison de refus d'une modération et le champs allow_editing qui autorise ou non l'utilisateur à éditer ses informations personnelles

## 1.4.0

### Minor Changes

- [#1839](https://github.com/proconnect-gouv/proconnect-identite/pull/1839) [`e19a159`](https://github.com/proconnect-gouv/proconnect-identite/commit/e19a1599db569874e2bf01cf7dc74505498a807c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🗃️ Ajout de la colonne sp_name dans la table modération.

## 1.3.0

### Minor Changes

- [#1784](https://github.com/proconnect-gouv/proconnect-identite/pull/1784) [`3fab3e6`](https://github.com/proconnect-gouv/proconnect-identite/commit/3fab3e63f5deb094f819a64d4770c9ee5e980f73) Thanks [@rdubigny](https://github.com/rdubigny)! - Add not null constraint on email domain verification type.

## 1.2.0

### Minor Changes

- [#1636](https://github.com/proconnect-gouv/proconnect-identite/pull/1636) [`e553196`](https://github.com/proconnect-gouv/proconnect-identite/commit/e553196b25db8ded9c0efe8609dce4b3cc4d8559) Thanks [@rdubigny](https://github.com/rdubigny)! - ajout des champs sp_name et user_ip_address dans la table users_oidc_clients

## 1.1.0

### Minor Changes

- [#1701](https://github.com/proconnect-gouv/proconnect-identite/pull/1701) [`bd4edba`](https://github.com/proconnect-gouv/proconnect-identite/commit/bd4edba10eb1b3ad5093f2ce26578d3f6ff5377c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🗃️ users_organizations.verification_type ne peut plus être null

## 1.0.0

### Major Changes

- [#1577](https://github.com/proconnect-gouv/proconnect-identite/pull/1577) [`e2cc9d1`](https://github.com/proconnect-gouv/proconnect-identite/commit/e2cc9d1fec67acb4f6bf7bb437bf78da8f816c3f) Thanks [@arnaud-robin](https://github.com/arnaud-robin)! - ✨ Ajout du champs birthcountry

## 0.1.0

### Minor Changes

- [#1544](https://github.com/proconnect-gouv/proconnect-identite/pull/1544) [`c37cbeb`](https://github.com/proconnect-gouv/proconnect-identite/commit/c37cbeb0ef833a3f3704ad83af3147f6a64cd428) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Ajoute la table email_deliverability_whitelist afin que le support puisse gérer la whitelist des domaines email

- [#1526](https://github.com/proconnect-gouv/proconnect-identite/pull/1526) [`f1c0907`](https://github.com/proconnect-gouv/proconnect-identite/commit/f1c0907cfcb2e931d229f51b60abd42302dc6d2a) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajoute le champ status à la table modérations pour suivre l'état des modérations (en attente, approuvée, rejetée, inconnu)

  Par défaut, toutes les modérations ont le statut inconnu : les données de la table ne permettent pas de savoir si une modération a été approuvée ou rejetée.
