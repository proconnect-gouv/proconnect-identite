---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

`activityContextSchemas` inclut désormais les schémas `certification_dirigeant.certified`, `.close_matched`, `.not_covered` et `.not_matched` : une application qui lit le journal avec `activityContextSchemas` reconnaît ces lignes sans ajouter `certificationDirigeantActivities` elle-même, et une procédure qui les écrit doit journaliser avec un schéma de même type.
