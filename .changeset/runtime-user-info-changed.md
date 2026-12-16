---
"@proconnect-gouv/proconnect.identite.runtime": minor
---

Retire la commande `updatePersonalInformations` : l’application identite modifie maintenant les informations personnelles avec sa propre procédure `user.info_changed`. Le schéma `user.info_changed` reste publié ; sa forme est décrite dans le changement « ne journalise plus que les champs modifiés ».
