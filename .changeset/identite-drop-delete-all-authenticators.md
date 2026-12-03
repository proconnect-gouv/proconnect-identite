---
"@proconnect-gouv/proconnect.identite": major
---

Retire `deleteAllAuthenticatorsByUserIdFactory` (`repositories/authenticator`), exposé aussi par `connectors` (`authenticators.deleteAllByUserId`). L'application identite supprime maintenant les clés d’accès d’un compte récupéré dans la procédure `user.account_recovered`.
