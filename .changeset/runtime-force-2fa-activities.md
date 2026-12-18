---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` les schémas `user.force_2fa_enabled` et `user.force_2fa_disabled`, que l’application identite journalise maintenant quand l’utilisateur active ou désactive la double authentification obligatoire. Quand elle tombe parce que l’utilisateur retire son dernier second facteur ou récupère son compte, c’est la ligne de ce retrait qui le dit (`outcome.force_2fa_disabled`, `outcome.previous.force_2fa`).
