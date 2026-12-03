---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` les schémas `user.totp_added` et `user.totp_removed`, que l’application identite journalise maintenant quand un utilisateur ajoute, remplace ou retire son application d’authentification. Chaque ligne nomme l’application : `inputs.totp_display_name` pour celle ajoutée, `outcome.previous.totp_display_name` pour celle remplacée ou retirée ; `outcome.previous.totp_configured` distingue un remplacement d’un ajout.
