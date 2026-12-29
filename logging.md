# Logs de ProConnect Identité

Ce document indique à quelle action correspond chaque log de ProConnect Identité (PCI). Il s'adresse d'abord à l'équipe CSIRT qui reçoit ces logs.

## L'essentiel

- Chaque log applicatif est un objet JSON sur une ligne.
- Il en existe trois types : les **requêtes HTTP**, les **événements nommés** et les **messages techniques**.
- **Une connexion réussie ou un mot de passe erroné ne produit pas d'événement nommé.** Ces actions se lisent dans les requêtes HTTP (voir [Retrouver une action](#retrouver-une-action)).
- Les requêtes HTTP ne contiennent pas l'identité de l'utilisateur. Pour savoir qui a fait quoi, il faut souvent demander à l'équipe ProConnect une recherche en base (voir [Données d'audit en base](#données-daudit-en-base)).

Les logs partent de la sortie standard de l'application et sont transmis au CSIRT par `proconnect-logstash`, sur le port 1960. Les logs PostgreSQL (port 1961) et Redis (port 1964) sont des flux distincts, non décrits ici.

## Reconnaître le type d'un log

| Type              | Comment le reconnaître                     | Contenu                                                                |
| ----------------- | ------------------------------------------ | ---------------------------------------------------------------------- |
| Requête HTTP      | `event.name` vaut `http.request.completed` | Une ligne par requête terminée, sauf les fichiers statiques de `/dist` |
| Événement nommé   | `event.name` a une autre valeur            | Un fait précis, le plus souvent une anomalie ou un refus               |
| Message technique | pas de `event.name`, un champ `msg`        | Erreur ou information de fonctionnement                                |

Champs communs :

| Champ       | Signification                                                                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `timestamp` | Date UTC au format ISO 8601                                                                                                            |
| `level`     | `trace`, `debug`, `info`, `warn`, `error` ou `fatal`. Par défaut, seuls les logs à partir de `info` sont émis                          |
| `trace_id`  | Identifiant de la requête, commun à tous les logs qu'elle produit. Il change à chaque requête : il ne permet pas de suivre une session |

Les événements nommés sont tous au niveau `info`, y compris ceux qui signalent un refus : **ne pas filtrer sur `level` pour détecter des anomalies**.

### Champs d'une requête HTTP

| Champ                         | Signification                                                          |
| ----------------------------- | ---------------------------------------------------------------------- |
| `client.address`              | Adresse IP du client                                                   |
| `http.request.method`         | Méthode HTTP                                                           |
| `url`                         | Chemin et paramètres de la requête                                     |
| `http.response.status_code`   | Code de réponse (`null` si la connexion a été coupée avant la réponse) |
| `http.request.header.referer` | Page d'origine                                                         |
| `user_agent.original`         | Navigateur ou client HTTP                                              |
| `duration_ms`                 | Durée de traitement en millisecondes                                   |
| `http.response.body.size`     | Taille de la réponse en octets                                         |
| `network.protocol.version`    | Version HTTP                                                           |

### Champs d'un événement nommé

`http.route` donne la route concernée. Les autres champs dépendent de l'événement et sont listés plus bas. L'adresse IP n'y figure pas : elle se trouve dans la requête HTTP de même `trace_id`.

### Champs d'une erreur

`exception.type`, `exception.message`, `exception.stacktrace` et `exception.causes` complètent `msg`.

## Retrouver une action

Un formulaire envoyé (`POST`) répond en général par une redirection (`302`), **que l'action ait réussi ou échoué**, et la destination n'est pas dans le log. Le résultat se lit dans la requête `GET` suivante du même client (même `client.address` et même `user_agent.original`), souvent grâce au paramètre `notification`.

Limites de cette méthode :

- un client qui ne suit pas les redirections, comme un script d'attaque, ne laisse pas de trace explicite de l'échec. Il faut alors s'appuyer sur le volume de `POST`, les réponses `429` et les événements `rate_limit.*` ;
- plusieurs personnes peuvent partager une adresse IP ;
- le paramètre `notification` est dans l'URL, donc falsifiable. Seul, sans le `POST` qui précède, il ne prouve rien.

### Connexion et déconnexion

| Action                                          | Requête                                           | Résultat visible ensuite                                                                                    |
| ----------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Demande de connexion venant d'un service        | `/oauth/authorize`                                |                                                                                                             |
| Saisie de l'email                               | `POST /users/start-sign-in`                       | Compte existant : `/users/sign-in`. Nouveau compte : `/users/sign-up`. Refus : `notification=invalid_email` |
| Connexion par mot de passe                      | `POST /users/sign-in`                             | Échec : `/users/sign-in?notification=invalid_credentials`                                                   |
| Demande de lien de connexion                    | `POST /users/send-magic-link`                     | Envoi : `/users/magic-link-sent` et événement `magic_link.token.sent`                                       |
| Connexion par lien                              | `POST /users/sign-in-with-magic-link`             | Échec : `/users/start-sign-in?notification=invalid_magic_link`                                              |
| Connexion par clé d'accès (passkey)             | `POST /users/sign-in-with-passkey`                | Échec : `/users/sign-in?notification=invalid_passkey` ou `passkey_not_found`                                |
| Second facteur, code à usage unique             | `POST /users/2fa-sign-in-with-totp`               | Échec : `/users/2fa-sign-in?notification=invalid_totp_token`                                                |
| Second facteur, clé d'accès                     | `POST /users/2fa-sign-in-with-passkey`            | Échec : `/users/2fa-sign-in?notification=invalid_passkey` ou `passkey_not_found`                            |
| Vérification de l'email par code                | `POST /users/verify-email`                        | Échec : `/users/verify-email?notification=invalid_verify_email_code`                                        |
| Fin du parcours, retour vers le service         | `/interaction/<id>/login`                         |                                                                                                             |
| Échange du code contre un jeton, par le service | `POST /oauth/token`                               | Code de réponse `4xx` en cas de refus. L'adresse IP est celle du serveur appelant                           |
| Lecture de l'identité, par le service           | `/oauth/userinfo`                                 | Idem                                                                                                        |
| Déconnexion                                     | `/oauth/logout` puis `POST /oauth/logout/confirm` | `notification=logout_success`, sauf si la déconnexion vient d'un service                                    |

Une connexion est probablement réussie lorsque le `POST` n'est suivi d'aucune notification d'échec et que le client poursuit son parcours. La confirmation se trouve en base.

### Gestion du compte

| Action                                                                       | Requête                                                                            | Résultat visible ensuite                                                                                                                                        |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Création de compte ou premier mot de passe                                   | `POST /users/sign-up`                                                              | Échec : `notification=email_unavailable`, `weak_password`, `leaked_password` ou `invalid_credentials`                                                           |
| Demande de réinitialisation du mot de passe                                  | `POST /users/reset-password`                                                       | `notification=reset_password_email_sent`, **même si le compte n'existe pas**. L'événement `change_password.reset_token.sent` n'est émis que si le compte existe |
| Changement du mot de passe                                                   | `POST /users/change-password`                                                      | Succès : `notification=password_change_success`. Échec : `invalid_token`, `weak_password` ou `leaked_password`                                                  |
| Ajout d'un code à usage unique                                               | `POST /totp-configuration` ou `POST /users/totp-configuration`                     | Échec : `notification=invalid_totp_token`                                                                                                                       |
| Suppression du code à usage unique                                           | `POST /delete-totp-configuration`                                                  | `notification=authenticator_successfully_deleted`                                                                                                               |
| Ajout d'une clé d'accès                                                      | `POST /passkeys/verify-registration` ou `POST /users/passkeys/verify-registration` | Échec : `notification=invalid_passkey`                                                                                                                          |
| Suppression d'une clé d'accès                                                | `POST /delete-passkeys/<id>`                                                       | `notification=passkey_successfully_deleted`                                                                                                                     |
| Activation ou désactivation de la double authentification systématique       | `POST /set-force-2fa`                                                              | `notification=2fa_successfully_enabled` ou `2fa_successfully_disabled`                                                                                          |
| Récupération du compte par mots de secours, **qui retire le second facteur** | `POST /users/recover-user-account`                                                 | Succès : `/users/account-recovered`. Échec : `notification=invalid_recovery_words`                                                                              |
| Modification des informations personnelles                                   | `POST /personal-information` ou `POST /users/personal-information`                 | Depuis le compte : `notification=personal_information_update_success`. Échec : `invalid_personal_informations`                                                  |
| Suppression du compte                                                        | `POST /users/delete`                                                               | `notification=user_successfully_deleted` et message `user <email> successfully deleted`                                                                         |

### Organisations

| Action                                     | Requête                              | Résultat visible ensuite                                                                                                                                                       |
| ------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Demande de rattachement à une organisation | `POST /users/join-organization`      | Refus ou attente : page dédiée (`/users/unable-to-auto-join-organization`, `/users/moderation-rejected`, `/users/domain-not-allowed-for-organization`, etc.) ou `notification` |
| Choix de l'organisation                    | `POST /users/select-organization`    | Échec : `notification=organization_not_linked`                                                                                                                                 |
| Départ d'une organisation                  | `POST /users/quit-organization/<id>` | Succès : `notification=quit_organization_success`                                                                                                                              |
| Annulation d'une demande de rattachement   | `POST /users/cancel-moderation/<id>` | Succès : `notification=cancel_moderation_success`                                                                                                                              |

## Événements nommés

### À surveiller en priorité

Un événement isolé est le plus souvent bénin (lien périmé, onglet resté ouvert). C'est la répétition qui est significative.

| `event.name`                                      | Signification                                                                                                                                                     | Champs                                          |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `rate_limit.ip.exceeded`                          | Trop de requêtes depuis une adresse IP                                                                                                                            | `key_prefix`, `ms_before_next`                  |
| `rate_limit.email.exceeded`                       | Trop de tentatives pour un même email                                                                                                                             | `key_prefix`, `ms_before_next`                  |
| `rate_limit.store.unavailable`                    | Le compteur de requêtes (Redis) ne répond pas. Les requêtes sont refusées (`429`)                                                                                 | `key_prefix`, `error.type`                      |
| `csrf.token.invalid`                              | Formulaire refusé : jeton anti-CSRF absent ou incorrect (`403`)                                                                                                   | `method`, `has_body_token`, `has_session_token` |
| `session.redirect_to.untrusted`                   | Redirection vers une adresse non autorisée, bloquée                                                                                                               | `redirect_to`                                   |
| `moderation.access.forbidden`                     | Un utilisateur a visé la demande de rattachement d'un autre (`403`)                                                                                               | `moderation_id`, `user_id`                      |
| `organization.select.not_linked`                  | Un utilisateur a choisi une organisation à laquelle il n'est pas rattaché                                                                                         | `organization_id`, `user_id`                    |
| `organization.quit.not_linked`                    | Un utilisateur a voulu quitter une organisation à laquelle il n'est pas rattaché                                                                                  | `organization_id`, `user_id`                    |
| `magic_link.token.not_found`                      | Lien de connexion inconnu ou déjà utilisé                                                                                                                         |                                                 |
| `change_password.reset_token.not_found`           | Lien de réinitialisation inconnu, remplacé ou déjà utilisé                                                                                                        |                                                 |
| `webauthn.authentication.authenticator_not_found` | Clé d'accès inconnue pour ce compte                                                                                                                               | `credential_id`                                 |
| `webauthn.authentication.verification_failed`     | Signature de la clé d'accès refusée                                                                                                                               | `error.type`, `error.message`                   |
| `franceconnect.logout.state_mismatch`             | Retour de déconnexion FranceConnect ne correspondant pas à la session                                                                                             | `has_session_state`                             |
| `oidc.request.<erreur>`                           | Demande de connexion refusée, par exemple `oidc.request.invalid_client` (service inconnu) ou `oidc.request.invalid_redirect_uri` (adresse de retour non déclarée) | `client_id`, `error_description`                |

Les événements `rate_limit.*.exceeded` sont émis **une seule fois par dépassement**, et non à chaque requête refusée. Pour mesurer l'ampleur, compter les réponses `429`.

`key_prefix` indique la limite atteinte :

| `key_prefix`                                           | Limite                                                        | Seuil                              |
| ------------------------------------------------------ | ------------------------------------------------------------- | ---------------------------------- |
| `rate-limiter-password`                                | Connexion par mot de passe                                    | 10 en 5 min par email              |
| `rate-limiter-verify-email`                            | Saisie du code de vérification de l'email                     | 10 en 5 min par email              |
| `rate-limiter-totp`                                    | Saisie d'un code à usage unique                               | 5 en 15 min par email              |
| `rate-limiter-recovery-words`                          | Saisie des mots de secours                                    | 5 en 15 min par email              |
| `rate-limiter-reset-password`                          | Demande de réinitialisation du mot de passe                   | 5 en 15 min par email              |
| `rate-limiter-send-email-verification`                 | Envoi du code de vérification                                 | 5 en 15 min par email              |
| `rate-limiter-send-magic-link`                         | Envoi d'un lien de connexion                                  | 5 en 15 min par email              |
| `rate-limiter-official-contact-email-verification`     | Vérification par l'email officiel de l'organisation           | 5 en 15 min par email              |
| `ip-rate-limiter-magic-link`                           | Connexion par lien                                            | Par minute et par IP, configurable |
| `ip-rate-limiter-ip-default`                           | Navigation générale                                           | Par minute et par IP, configurable |
| `ip-rate-limiter-machine`                              | Appels des services (`/oauth/token`, `/oauth/userinfo`, etc.) | Par minute et par IP, configurable |
| `ip-rate-limiter-external`, `ip-rate-limiter-rne-ping` | Tests de disponibilité des API externes                       | Par minute et par IP, configurable |

### Authentification

| `event.name`                                    | Signification                                                                   | Champs                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------ |
| `verify_email.token.sent`                       | Code de vérification de l'email généré, juste avant l'envoi                     | `user_id`                                  |
| `magic_link.token.sent`                         | Lien de connexion généré, juste avant l'envoi                                   | `user_id`                                  |
| `magic_link.token.expired`                      | Lien de connexion périmé                                                        | `user_id`                                  |
| `change_password.reset_token.sent`              | Lien de réinitialisation du mot de passe généré, juste avant l'envoi            | `user_id`                                  |
| `change_password.reset_token.expired`           | Lien de réinitialisation périmé                                                 | `user_id`                                  |
| `change_password.reset_token.missing`           | Page de changement du mot de passe ouverte sans jeton                           | `error`                                    |
| `webauthn.registration.verification_failed`     | Échec de l'ajout d'une clé d'accès                                              | `error.type`                               |
| `webauthn.authentication.challenge_missing`     | Clé d'accès présentée sans demande préalable, ou demande déjà consommée         |                                            |
| `webauthn.authentication_options.email_missing` | Demande d'authentification par clé d'accès sans email en session (`401`)        |                                            |
| `interaction.session.mismatch`                  | La session correspond à une autre demande de connexion, le parcours est relancé | `interaction_id`, `session_interaction_id` |
| `interaction.session.not_found`                 | Demande de connexion expirée avant la fin du parcours                           | `interaction_id`                           |

### FranceConnect et informations personnelles

| `event.name`                          | Signification                                        | Champs  |
| ------------------------------------- | ---------------------------------------------------- | ------- |
| `franceconnect.login.aborted`         | L'utilisateur a abandonné chez FranceConnect         |         |
| `franceconnect.login.query_invalid`   | Retour de FranceConnect sans les paramètres attendus | `error` |
| `franceconnect.login.session_missing` | Retour de FranceConnect sans session correspondante  | `error` |
| `franceconnect.logout.state_missing`  | Retour de déconnexion FranceConnect sans `state`     | `error` |
| `personal_information.invalid`        | Nom ou prénom refusé                                 | `error` |

### Certification dirigeant

Vérification que l'utilisateur dirige bien l'organisation.

| `event.name`                                   | Signification                                                         | Champs                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `certification_dirigeant.certified`            | Identité reconnue comme dirigeante                                    | `activity_id`, `organization_id`                                                               |
| `certification_dirigeant.close_matched`        | Identité proche mais non identique, refus                             | `activity_id`, `organization_id`                                                               |
| `certification_dirigeant.not_matched`          | Aucun dirigeant correspondant, refus                                  | `activity_id`, `organization_id`                                                               |
| `certification_dirigeant.not_covered`          | Type d'organisation non pris en charge                                | `activity_id`, `organization_id`                                                               |
| `certification_dirigeant.member.joined`        | Dirigeant rattaché à l'organisation                                   | `activity_id`, `organization_id`, `user_id`                                                    |
| `certification_dirigeant.member.updated`       | Rattachement existant passé au type « dirigeant »                     | `activity_id`, `organization_id`, `user_id`, `previous_verification_type`, `verification_type` |
| `certification_dirigeant.member.unchanged`     | Rattachement déjà à jour                                              | `organization_id`, `user_id`                                                                   |
| `certification_dirigeant.membership.not_found` | Rattachement introuvable lors de la mise à jour                       | `organization_id`, `user_id`                                                                   |
| `certification_dirigeant.rne.unavailable`      | Registre national des entreprises indisponible, autre source utilisée | `siren`, `source`                                                                              |

`activity_id` renvoie à la table `activity_logs`.

### Rattachement à une organisation

| `event.name`                                                | Signification                                                                                       | Champs                                                                                                            |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `join.official_contact_domain.verified`                     | Domaine email validé pour une commune grâce à son contact officiel. Des membres peuvent être promus | `activity_id`, `domain`, `email_domain_id`, `organization_id`, `promoted_user_ids`, `replaced_verification_types` |
| `organization.join.already_member`                          | Utilisateur déjà membre                                                                             | `siret`                                                                                                           |
| `organization.join.moderation_pending`                      | Demande déjà en attente de modération                                                               | `moderation_id`                                                                                                   |
| `organization.page_query.invalid`                           | Paramètres d'URL invalides sur une page d'organisation                                              | `error`                                                                                                           |
| `organization.api_entreprise.unavailable`                   | API Entreprise indisponible                                                                         | `error.type`, `siret`                                                                                             |
| `moderation.cancel.not_found`                               | Annulation d'une demande introuvable ou déjà traitée                                                | `moderation_id`, `user_id`                                                                                        |
| `moderation.reopen.not_found`                               | Réouverture d'une demande introuvable ou déjà traitée                                               | `moderation_id`, `user_id`                                                                                        |
| `official_contact.verification.missing`                     | Aucune vérification par contact officiel en cours                                                   | `user_id`                                                                                                         |
| `official_contact.organization.not_found`                   | Organisation à vérifier introuvable                                                                 | `organization_id`                                                                                                 |
| `official_contact.page_query.invalid`                       | Paramètres d'URL invalides                                                                          | `error`                                                                                                           |
| `official_contact.code.invalid_format`                      | Code mal formé. Un code bien formé mais faux ne produit pas cet événement                           | `error`                                                                                                           |
| `official_contact.annuaire.unavailable`                     | Annuaire indisponible                                                                               | `organization_id`, `error.type`                                                                                   |
| `official_contact.annuaire.contact_email_not_found`         | Pas d'email de contact dans l'annuaire                                                              | `organization_id`                                                                                                 |
| `join.annuaire_service_public.unavailable`                  | Annuaire du service public indisponible                                                             | `cog`, `error.type`, `organization_id`                                                                            |
| `join.annuaire_service_public.contact_email_not_found`      | Pas d'email de contact pour cette commune                                                           | `cog`, `error.type`, `organization_id`                                                                            |
| `join.annuaire_education_nationale.unavailable`             | Annuaire de l'Éducation nationale indisponible                                                      | `error.type`, `organization_id`, `siret`                                                                          |
| `join.annuaire_education_nationale.contact_email_not_found` | Pas d'email de contact pour cet établissement                                                       | `error.type`, `organization_id`, `siret`                                                                          |
| `join.annuaire_education_nationale.contact_email_invalid`   | Email de contact invalide dans l'annuaire                                                           | `error.type`, `organization_id`, `siret`                                                                          |

## Messages techniques utiles

| Début ou contenu de `msg`                                           | Niveau  | Signification                                                    |
| ------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- |
| `user <email> successfully deleted`                                 | `info`  | Compte supprimé par son utilisateur                              |
| `Email address "<email>" is safe to send`                           | `info`  | Email accepté lors d'une première saisie (aucun compte existant) |
| `Email address "<email>" is NOT safe to send`                       | `warn`  | Email refusé lors d'une première saisie                          |
| `interaction.stored.not_found`                                      | `info`  | Demande de connexion expirée au moment de l'authentification     |
| `api_rne.company_request.failed`, `api_rne.pouvoirs_request.failed` | `warn`  | Échec d'appel au registre national des entreprises               |
| `Database error:`                                                   | `error` | Erreur de connexion à PostgreSQL                                 |
| `application is listening on port`                                  | `info`  | Démarrage de l'application                                       |

Toute erreur renvoyée à un utilisateur (`403`, `429`, `500`, etc.) par le gestionnaire d'erreurs produit aussi un message `error`.

## Données d'audit en base

Ces données ne sont **pas** dans les logs transmis au CSIRT. Elles sont à demander à l'équipe ProConnect, en précisant la période et l'adresse IP, l'email ou le `user_id`.

- **`users_oidc_clients`** : demandes de connexion aux services, avec utilisateur, service, organisation, adresse IP, date et issue (réussite, déconnexion). C'est la référence pour savoir qui s'est connecté à quoi.
- **`activity_logs`** : modifications sensibles, avec auteur, date, utilisateur et organisation concernés. Actions enregistrées :
  - compte : `user.password_changed`, `user.info_changed`, `user.mfa_reset`, `user.deleted` ;
  - rattachements : `member.joined`, `member.updated`, `member.promoted`, `member.removed` ;
  - domaines email : `domain.verified`, `domain.refused` ;
  - modération : `moderation.opened` ;
  - FranceConnect : `franceconnect.connected`, `franceconnect.disconnected` ;
  - certification dirigeant : `certification_dirigeant.*`.

## Données sensibles présentes dans les logs

- **Jetons à usage unique**, dans `url` : `magic_link_token` (`/users/sign-in-with-magic-link`) et `reset_password_token` (`/users/change-password`). Tant qu'ils sont valides et non utilisés, ils donnent accès au compte. Le `code` de retour de FranceConnect y figure aussi.
- **Emails**, dans certains messages techniques et paramètres d'URL.
- **Adresses IP** et identifiants d'utilisateurs.

Ne pas recopier ces valeurs dans un ticket ou un message.

## Exemple

Trop de tentatives de mot de passe sur un même compte (valeurs fictives, champs réduits). Le `trace_id` commun relie l'événement à l'adresse IP :

```json
{"level":"info","event.name":"rate_limit.email.exceeded","http.route":"POST /users/sign-in","key_prefix":"rate-limiter-password","ms_before_next":212000,"timestamp":"2026-01-15T09:30:00.120Z","trace_id":"4bf92f3577b34da6a3ce929d0e0e4736"}
{"client.address":"192.0.2.10","event.name":"http.request.completed","http.request.method":"POST","http.response.status_code":429,"level":"info","timestamp":"2026-01-15T09:30:00.131Z","trace_id":"4bf92f3577b34da6a3ce929d0e0e4736","url":"/users/sign-in"}
```

## Maintenir ce document

Les événements nommés sont émis par la fonction `track()` de [`src/services/log.ts`](./src/services/log.ts), les requêtes HTTP par `morgan` dans [`src/index.ts`](./src/index.ts). Tout ajout, renommage ou suppression d'un appel à `track()` doit être reporté ici.
