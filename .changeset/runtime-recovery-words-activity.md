---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` le schéma `user.recovery_words_regenerated`, que l’application identite journalise maintenant quand un utilisateur génère ses mots de secours. La ligne dit si des mots précédents existaient et ont été invalidés (`outcome.previous.recovery_words_configured`).
