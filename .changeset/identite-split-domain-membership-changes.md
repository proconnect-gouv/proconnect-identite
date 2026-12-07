---
"@proconnect-gouv/proconnect.identite": major
---

Remplace `getMembershipChangesByDomainVerification` (`services/organization`) par `getPromotedMembersByDomain` (les membres non vérifiés ou faiblement liés du domaine, promus quand il est approuvé) et `getRemovedMembersByDomain` (tous les membres du domaine, retirés quand il est refusé).
