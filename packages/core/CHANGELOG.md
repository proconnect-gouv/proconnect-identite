# @proconnect-gouv/proconnect.core

## 1.1.3

### Patch Changes

- [#2594](https://github.com/proconnect-gouv/proconnect-identite/pull/2594) [`9b1432c`](https://github.com/proconnect-gouv/proconnect-identite/commit/9b1432c7b9a74b4abedba917a840d084a274134c) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ `mostUsedFreeEmailDomains` contient 42 domaines de messagerie gratuite courants de plus, dont `yopmail.com`

## 1.1.2

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm

## 1.1.1

### Patch Changes

- [#2313](https://github.com/proconnect-gouv/proconnect-identite/pull/2313) [`3209f59`](https://github.com/proconnect-gouv/proconnect-identite/commit/3209f59646da2171eb8ddad48f8e1d75d996f5d4) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 les listes de domaines sont de nouveau incluses dans le build : depuis la 1.0.1, `services/email` et `services/suggestion` chargeaient les fichiers `.ts` de `src/data`, ce qui cassait les projets qui les importent

## 1.1.0

### Minor Changes

- [#2246](https://github.com/proconnect-gouv/proconnect-identite/pull/2246) [`d7a9f69`](https://github.com/proconnect-gouv/proconnect-identite/commit/d7a9f69111ae9fe6b9c99a38e64258acc0663686) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 les fonctions isAFreeDomain et getEmailDomain sont plus robustes et acceptent une plus grande variété de paramètres

## 1.0.2

### Patch Changes

- [#2186](https://github.com/proconnect-gouv/proconnect-identite/pull/2186) [`f0764ad`](https://github.com/proconnect-gouv/proconnect-identite/commit/f0764ad3f9f91f3cdf51289a182ea0362b3c295f) Thanks [@douglasduteil](https://github.com/douglasduteil)! - la liste des fournisseurs de messagerie grand public couverts par isAFreeDomain passe de 15 à 67 domaines

## 1.0.1

### Patch Changes

- [#2173](https://github.com/proconnect-gouv/proconnect-identite/pull/2173) [`d5be1ab`](https://github.com/proconnect-gouv/proconnect-identite/commit/d5be1ab1deeedd682ef2c538a548a495bdaef3bf) Thanks [@Dev-next-gen](https://github.com/Dev-next-gen)! - isEmailValid refuse les adresses dont un @ en trop laisse une partie vide

## 1.0.0

### Major Changes

- [#1455](https://github.com/proconnect-gouv/proconnect-identite/pull/1455) [`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Première version officiel des packages `@proconnect-gouv/*`

## 0.6.0

### Minor Changes

- [#1325](https://github.com/proconnect-gouv/proconnect-identite/pull/1325) [`44b039f`](https://github.com/proconnect-gouv/proconnect-identite/commit/44b039fd25607b001d85d9ea5ef725a6d347cf78) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajouter l'export du dossier data pour permettre l'import direct des domaines d'emails gratuits les plus utilisés

  Cette modification permet aux outils externes (comme hyyypertool) d'importer directement les données de domaines d'emails gratuits sans avoir besoin de dupliquer les listes.

  **Nouveaux exports disponibles :**
  - `@gouvfr-lasuite/proconnect.core/data` - export barrel pour toutes les données

  **Utilisation :**

  ```typescript
  import { mostUsedFreeEmailDomains } from "@gouvfr-lasuite/proconnect.core/data";
  ```

  Cette amélioration résout la dette technique de migration et centralise la gestion des domaines d'emails gratuits.

## 0.5.0

### Minor Changes

- [#1021](https://github.com/proconnect-gouv/proconnect-identite/pull/1021) [`86ad73c`](https://github.com/proconnect-gouv/proconnect-identite/commit/86ad73c9bb43f7171c0bda7b06fba14837449c1e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajout du service oidc

## 0.4.0

### Minor Changes

- [#983](https://github.com/proconnect-gouv/proconnect-identite/pull/983) [`5f866a6`](https://github.com/proconnect-gouv/proconnect-identite/commit/5f866a6c57642229f8ccf8d517dc55519e7abee8) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Prélevement de la fonction getEmailDomain

  Permet l'extraction du domain d'un email.

  ```ts
  import { getEmailDomain } from "@gouvfr-lasuite/proconnect.core/services/email";

  getEmailDomain("lion.eljonson@darkangels.world"); // darkangels.world
  ```

## 0.3.4

### Patch Changes

- [#975](https://github.com/proconnect-gouv/proconnect-identite/pull/975) [`8e57ecc`](https://github.com/proconnect-gouv/proconnect-identite/commit/8e57eccff4d3d614a4264b63f2583a63f82a88e6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage de moncomptepro en proconnect-identite

## 0.3.3

### Patch Changes

- [#964](https://github.com/proconnect-gouv/proconnect-identite/pull/964) [`eb63af3`](https://github.com/proconnect-gouv/proconnect-identite/commit/eb63af3bf33139adece820c1cfadf3ee387713f1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🧑‍💻 Ajout du package @gouvfr-lasuite/proconnect.devtools.typescript

  Partage de la configuration de TypeScript entre les packages.

## 0.3.2

### Patch Changes

- [#934](https://github.com/proconnect-gouv/proconnect-identite/pull/934) [`78ba52f`](https://github.com/proconnect-gouv/proconnect-identite/commit/78ba52f246fbb54e7b778347d47b9e05a55f6a71) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦️ Ajout du champs typesVersions dans le package.json

  Bien que [le champ `exports` est prioritaire sur typesVersions dans les version TypeScript >=4.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#exports-is-prioritized-over-typesversions), pour PCF, il est nécessaire de le spécifier pour rendre Jest heureux...

## 0.3.1

### Patch Changes

- [#931](https://github.com/proconnect-gouv/proconnect-identite/pull/931) [`9e2f382`](https://github.com/proconnect-gouv/proconnect-identite/commit/9e2f382a896330868e91f18c14978874e78691a9) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦️ Publication d'une version cjs du core

## 0.3.0

### Minor Changes

- [#911](https://github.com/proconnect-gouv/proconnect-identite/pull/911) [`c406e75`](https://github.com/proconnect-gouv/proconnect-identite/commit/c406e7528fd74ee7efc49fb3dca7ddfa7cf32ddd) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 👮 Accueillons l'équipe de sécurité de ProConnect

  Dans le cadres la migration du script d'import de comptes coop, une partie des fonctions de validation sont déplacées dans le package `@gouvfr-lasuite/proconnect.core/security` pour permettre leur réutilisation dans Hyyypertool.

### Patch Changes

- [#909](https://github.com/proconnect-gouv/proconnect-identite/pull/909) [`eaa069d`](https://github.com/proconnect-gouv/proconnect-identite/commit/eaa069dc8a19134bd2b30ba1a4c451dc6d13f2ec) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ restriction des exports de fichier

  Seul les index peuvent être importé. Cela permet de réduire les confusions d'auto-import dans la majorité des IDEs.

- [#879](https://github.com/proconnect-gouv/proconnect-identite/pull/879) [`7a1aca3`](https://github.com/proconnect-gouv/proconnect-identite/commit/7a1aca395ed260ad77bd764e160eda48a66c54f9) Thanks [@douglasduteil](https://github.com/douglasduteil)! - :recycle: force la compatibilité avec Node.js

## 0.2.0

### Minor Changes

- [#871](https://github.com/proconnect-gouv/proconnect-identite/pull/871) [`ea29c8d`](https://github.com/proconnect-gouv/proconnect-identite/commit/ea29c8d6f5f63d7affef692470e9ac03763d0835) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage des paquets en ProConnect

## 0.1.0

### Minor Changes

- [#861](https://github.com/proconnect-gouv/proconnect-identite/pull/861) [`f00ff7b`](https://github.com/proconnect-gouv/proconnect-identite/commit/f00ff7bed2d79f53712793c98f3a171d2a666748) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ✨ Ajout du service de suggestion

## 0.0.3

### Patch Changes

- [#852](https://github.com/proconnect-gouv/proconnect-identite/pull/852) [`e8eddc8`](https://github.com/proconnect-gouv/proconnect-identite/commit/e8eddc802ed0fc56ecf127aa76730cc9bdb51089) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Correction de bugs et amélioration des performances

## 0.0.2

### Patch Changes

- [#849](https://github.com/proconnect-gouv/proconnect-identite/pull/849) [`6af924b`](https://github.com/proconnect-gouv/proconnect-identite/commit/6af924bec7a5fa74cfc07adcdc6eda7ac725ba0e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ouverture du coeur

## 0.0.1

### Patch Changes

- [#847](https://github.com/proconnect-gouv/proconnect-identite/pull/847) [`8e9e944`](https://github.com/proconnect-gouv/proconnect-identite/commit/8e9e944e99ae27b5f5fbb225885826a2e933d076) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Premier publication du coeur du system
