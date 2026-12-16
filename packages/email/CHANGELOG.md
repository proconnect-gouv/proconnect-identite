# @proconnect-gouv/proconnect.email

## 1.6.0

### Minor Changes

- [#2670](https://github.com/proconnect-gouv/proconnect-identite/pull/2670) [`4b713d1`](https://github.com/proconnect-gouv/proconnect-identite/commit/4b713d15860f65050f660bd42a53466e5fb8aa26) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ✨ Ajout du template AuthorizeDeviceXdaLink pour autoriser un nouvel appareil non sécurisé, en remplacement du template VerifiedDeviceLink qui est supprimé

## 1.5.2

### Patch Changes

- [#2587](https://github.com/proconnect-gouv/proconnect-identite/pull/2587) [`422fb79`](https://github.com/proconnect-gouv/proconnect-identite/commit/422fb799180c6e9fa8bea675683789a34fff6864) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - 💬 Le template VerifiedDeviceLink attend désormais une URL complète dans `xda_link` (avec `https://`) et mentionne les postes Néo

- [#2590](https://github.com/proconnect-gouv/proconnect-identite/pull/2590) [`747afd5`](https://github.com/proconnect-gouv/proconnect-identite/commit/747afd544070736823f2ff744dbd5ec837bfded3) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - 💬 Le template VerifiedDeviceLink indique d'ignorer l'email si l'utilisateur n'est pas à l'origine de la demande

## 1.5.1

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm

## 1.5.0

### Minor Changes

- [#2556](https://github.com/proconnect-gouv/proconnect-identite/pull/2556) [`eccfd87`](https://github.com/proconnect-gouv/proconnect-identite/commit/eccfd878a510446a924ba34e9f4f1d5b9dfe1042) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ✨ Ajout d'un template d'email pour signaler une connexion depuis un nouvel appareil

## 1.4.0

### Minor Changes

- [#2492](https://github.com/proconnect-gouv/proconnect-identite/pull/2492) [`eaf50e3`](https://github.com/proconnect-gouv/proconnect-identite/commit/eaf50e34c413782e1a64ef8bb518d66b82669174) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ✨ Ajout d'un template d'email pour se connecter via un appareil vérifié

## 1.3.1

### Patch Changes

- [#2437](https://github.com/proconnect-gouv/proconnect-identite/pull/2437) [`6a6cbaa`](https://github.com/proconnect-gouv/proconnect-identite/commit/6a6cbaa79559059c39171c54d826fc3ac7d2537d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 L'email « Vous avez quitté une organisation » affiche un vrai retour à la ligne au lieu d'un `<br />` littéral ; seul le nom de l'organisation reste échappé.

## 1.3.0

### Minor Changes

- [#2134](https://github.com/proconnect-gouv/proconnect-identite/pull/2134) [`d6c3b4d`](https://github.com/proconnect-gouv/proconnect-identite/commit/d6c3b4d9e312d11025754448a0ba27c552d4f005) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Send confirmation email when a user's password has been reset

- [#2135](https://github.com/proconnect-gouv/proconnect-identite/pull/2135) [`ff19302`](https://github.com/proconnect-gouv/proconnect-identite/commit/ff19302166915dce3f08ce4f969e2d147daf0e1b) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Send confirmation email when a user quits an organization

## 1.2.1

### Patch Changes

- [#2163](https://github.com/proconnect-gouv/proconnect-identite/pull/2163) [`cc9c03c`](https://github.com/proconnect-gouv/proconnect-identite/commit/cc9c03c16fb8c6f668eedf9cf436fa38a9e98bfc) Thanks [@rebeccadumazert](https://github.com/rebeccadumazert)! - Include the deleted/added access key name in security alert emails

## 1.2.0

### Minor Changes

- [#2079](https://github.com/proconnect-gouv/proconnect-identite/pull/2079) [`20d3064`](https://github.com/proconnect-gouv/proconnect-identite/commit/20d30643f5f65e817b8282d5581633e951e88af1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ajout d'un template "annulation de demande de rattachement"

## 1.1.1

### Patch Changes

- [#2066](https://github.com/proconnect-gouv/proconnect-identite/pull/2066) [`01e1bc8`](https://github.com/proconnect-gouv/proconnect-identite/commit/01e1bc89c7c2f9ed82a2f68424eaed5570ad705d) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - ajout d'un template "OTP e-mail"

## 1.1.0

### Minor Changes

- [#2057](https://github.com/proconnect-gouv/proconnect-identite/pull/2057) [`b0a51d1`](https://github.com/proconnect-gouv/proconnect-identite/commit/b0a51d19633f8908c9886425ea8bad2aa526aae1) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - suppression du paramètre baseurl passé à tous les templates de mails

## 1.0.2

### Patch Changes

- [#2045](https://github.com/proconnect-gouv/proconnect-identite/pull/2045) [`9b7a924`](https://github.com/proconnect-gouv/proconnect-identite/commit/9b7a924c9d902bf766905efc8a223cc8d1793010) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - suppression d'une typo dans l'email de vérification d'adresse e-mail

## 1.0.1

### Patch Changes

- [#2017](https://github.com/proconnect-gouv/proconnect-identite/pull/2017) [`dc34297`](https://github.com/proconnect-gouv/proconnect-identite/commit/dc34297083123a05821167baddf51a781f807308) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Rend le package installable de manière autonome hors du monorepo

  Passe la résolution de modules TypeScript en `NodeNext` et ajoute les extensions `.js` explicites sur les imports relatifs (requis par Node ESM). Marque le package public (`private: false`), limite le tarball publié au dossier `dist` via `files`, et déplace `@kitajs/ts-html-plugin` en dépendance de développement.

## 1.0.0

### Major Changes

- [#1455](https://github.com/proconnect-gouv/proconnect-identite/pull/1455) [`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Première version officiel des packages `@proconnect-gouv/*`

## 0.1.2

### Patch Changes

- [#975](https://github.com/proconnect-gouv/proconnect-identite/pull/975) [`8e57ecc`](https://github.com/proconnect-gouv/proconnect-identite/commit/8e57eccff4d3d614a4264b63f2583a63f82a88e6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage de moncomptepro en proconnect-identite

## 0.1.1

### Patch Changes

- [#964](https://github.com/proconnect-gouv/proconnect-identite/pull/964) [`eb63af3`](https://github.com/proconnect-gouv/proconnect-identite/commit/eb63af3bf33139adece820c1cfadf3ee387713f1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🧑‍💻 Ajout du package @gouvfr-lasuite/proconnect.devtools.typescript

  Partage de la configuration de TypeScript entre les packages.

## 0.1.0

### Minor Changes

- [#871](https://github.com/proconnect-gouv/proconnect-identite/pull/871) [`ea29c8d`](https://github.com/proconnect-gouv/proconnect-identite/commit/ea29c8d6f5f63d7affef692470e9ac03763d0835) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage des paquets en ProConnect

## 0.0.2

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`1485472`](https://github.com/proconnect-gouv/proconnect-identite/commit/148547212ceddeda41f8bef96e09d585aee9922d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Utilisation du scope gouvfr-lasuite

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`ff8471e`](https://github.com/proconnect-gouv/proconnect-identite/commit/ff8471e80a0f753a102ca41964fbb43b37f1d05e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`8dc08a9`](https://github.com/proconnect-gouv/proconnect-identite/commit/8dc08a93da4f19ebaa0120912da58e9352474111) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`ff8a534`](https://github.com/proconnect-gouv/proconnect-identite/commit/ff8a5344eb163bfe38e217d9d15e31c5d5a0261f) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajout de la provenance sur NPM

## 0.0.2-alpha.2

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`8dc08a9`](https://github.com/proconnect-gouv/proconnect-identite/commit/8dc08a93da4f19ebaa0120912da58e9352474111) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

## 0.0.2-alpha.1

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`ff8471e`](https://github.com/proconnect-gouv/proconnect-identite/commit/ff8471e80a0f753a102ca41964fbb43b37f1d05e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`ff8a534`](https://github.com/proconnect-gouv/proconnect-identite/commit/ff8a5344eb163bfe38e217d9d15e31c5d5a0261f) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajout de la provenance sur NPM

## 0.0.2-alpha.0

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`1485472`](https://github.com/proconnect-gouv/proconnect-identite/commit/148547212ceddeda41f8bef96e09d585aee9922d) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Utilisation du scope gouvfr-lasuite

## 0.0.1

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`12210db`](https://github.com/proconnect-gouv/proconnect-identite/commit/12210db70259929426bc1272d9594557b71869a7) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🦋 Utilisation de [changesets](https://github.com/changesets/changesets) pour versionner et générer un journal des modifications du code

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`9d709d3`](https://github.com/proconnect-gouv/proconnect-identite/commit/9d709d35dfcfd02f13fcf08ad7d5bc2758ae3a47) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`fc99d9a`](https://github.com/proconnect-gouv/proconnect-identite/commit/fc99d9a466ef61fe07430960eb17f8c499b3a542) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Utilisation de @gouvfr-lasuite/moncomptepro.email comme package test

## 0.0.1-alpha.2

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`fc99d9a`](https://github.com/proconnect-gouv/proconnect-identite/commit/fc99d9a466ef61fe07430960eb17f8c499b3a542) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Utilisation de @gouvfr-lasuite/moncomptepro.email comme package test

## 0.0.1-alpha.1

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`9d709d3`](https://github.com/proconnect-gouv/proconnect-identite/commit/9d709d35dfcfd02f13fcf08ad7d5bc2758ae3a47) Thanks [@douglasduteil](https://github.com/douglasduteil)! - (Test de publication)

## 0.0.1-alpha.0

### Patch Changes

- [#831](https://github.com/proconnect-gouv/proconnect-identite/pull/831) [`12210db`](https://github.com/proconnect-gouv/proconnect-identite/commit/12210db70259929426bc1272d9594557b71869a7) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🦋 Utilisation de [changesets](https://github.com/changesets/changesets) pour versionner et générer un journal des modifications du code
