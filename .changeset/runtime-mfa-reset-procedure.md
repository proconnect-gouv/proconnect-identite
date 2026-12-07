---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Remplace `runtime.as(acteur).resetMfa({ user_id })` par la procédure `runtime.as(acteur).user.mfa_reset.mutate({ user_id })`. Même écriture, même ligne `user.mfa_reset` et mêmes résultats (`mfa_reset` avec `previous` et `activity_id`, ou `user_not_found`) ; `resetMfaFactory` disparaît et le schéma `user.mfa_reset` reste publié dans `activityContextSchemas`.
