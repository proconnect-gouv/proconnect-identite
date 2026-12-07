---
"@proconnect-gouv/proconnect.identite": major
---

Retire `createRecoveryWordsFactory` et `deleteRecoveryWordsByUserIdFactory` (`repositories/recovery-words`), exposés aussi par `connectors` (`recovery_words.create` et `.deleteByUserId`). L'application identite génère maintenant les mots de secours par la procédure `user.recovery_words_regenerated` ; `recovery_words.findByUserId` reste.
