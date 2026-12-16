---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

`member.joined` et `member.updated` n’acceptent plus que les types de vérification de `LinkEnum` comme `verification_type`. Un renouvellement `member.updated` avec `renew_verification: true` et sans `verification_type` renouvelle le type de vérification actuel du rattachement.
