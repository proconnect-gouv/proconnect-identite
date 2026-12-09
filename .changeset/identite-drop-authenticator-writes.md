---
"@proconnect-gouv/proconnect.identite": major
---

Retire `createAuthenticatorFactory`, `deleteAuthenticatorFactory` et `renameAuthenticatorFactory` (`repositories/authenticator`), exposés aussi par `connectors` (`authenticators.create`, `.delete` et `.rename`). L'application identite ajoute et retire maintenant les clés d’accès par les procédures `user.passkey_added` et `user.passkey_removed`, et les renomme avec Drizzle ; `authenticators.find` et `.findByUserId` restent.
