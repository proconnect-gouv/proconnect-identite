---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` le schéma `user.email_verified`, que l’application identite journalise maintenant quand un utilisateur prouve qu’il contrôle son adresse email : par le code envoyé par email ou par un lien de connexion (`inputs.method`), et s’il l’avait déjà vérifiée (`outcome.previous.email_verified`). Un lien de connexion utilisé par un utilisateur déjà vérifié ne laisse pas de ligne.
