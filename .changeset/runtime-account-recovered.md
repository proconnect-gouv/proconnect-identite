---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Publie dans `activityContextSchemas` le schéma `user.account_recovered` : l’utilisateur récupère son compte avec ses mots de secours, et la ligne garde ce qui a été retiré (`previous` : nombre de clés d’accès, application d’authentification configurée, double authentification obligatoire). Les récupérations précédentes restent des lignes `user.force_2fa_disabled` de raison `account_recovery`.
