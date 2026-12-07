---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` les schémas `user.passkey_added` et `user.passkey_removed`, que l’application identite journalise maintenant quand un utilisateur ajoute ou retire une clé d’accès. Chaque ligne nomme la clé (`credential_id`, `display_name`) : `outcome` pour celle ajoutée, avec le modèle d’authentificateur (`aaguid`), `outcome.previous` pour celle retirée. `user.passkey_removed` et `user.totp_removed` disent aussi si le retrait du dernier second facteur a désactivé la double authentification obligatoire (`outcome.force_2fa_disabled`), dans la même transaction.
