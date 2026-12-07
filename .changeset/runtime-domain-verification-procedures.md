---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Remplace `runtime.as(acteur).changeEmailDomainVerification({ domain, organization_id, verification_type })` par deux procédures : `runtime.as(acteur).domain.verified.mutate(…)` pour un type de vérification approuvé et `domain.refused.mutate(…)` pour un type refusé. Mêmes écritures et mêmes lignes de journal : la ligne `domain.verified` ou `domain.refused`, puis une ligne `member.promoted` ou `member.removed` par membre, sous l’acteur `{ type: "app", job }` et liée à la première par `cause_activity_id`. `domain.verified` renvoie `email_domain_id`, `promoted_user_ids` et `replaced_verification_types`, `domain.refused` seulement `activity_id` ; les deux renvoient `organization_not_found` pour une organisation inconnue. Une procédure peut maintenant déclarer dans `journal.caused` les lignes qu’elle cause pour d’autres : le runtime les écrit après la sienne et rejette une action inconnue.
