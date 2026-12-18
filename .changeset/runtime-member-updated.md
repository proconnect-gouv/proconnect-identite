---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Remplace la commande `updateMembership` par la procédure `member.updated` : `runtime.as(acteur).member.updated.mutate({ organization_id, user_id, … })` modifie le rattachement et écrit la même ligne `member.updated` qu’avant. `updateMembership` n’est plus disponible sur `as(acteur)` et `verification_type` n’accepte plus que les valeurs de `LinkEnum`. Un renouvellement (`renew_verification: true`) sans `verification_type` renouvelle le type de vérification actuel du rattachement.
