---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` le schéma `user.created`, que l’application identite journalise maintenant à chaque création de compte : par mot de passe ou par lien de connexion (`inputs.source`). La ligne a pour acteur l’application (`actor_type: "app"`, `actor_ref: "user.signup"`) et pour cible le nouveau compte (`user_id`).
