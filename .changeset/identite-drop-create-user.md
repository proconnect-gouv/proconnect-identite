---
"@proconnect-gouv/proconnect.identite": major
---

Retire `createUserFactory` et son type `CreateUserHandler` (`repositories/user`), exposés aussi par `connectors` (`users.create`). L’application identite crée maintenant les comptes par la procédure `user.created`.
