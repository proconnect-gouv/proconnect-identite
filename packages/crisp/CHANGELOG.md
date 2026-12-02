# @proconnect-gouv/proconnect.crisp

## 1.1.1

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm

## 1.1.0

### Minor Changes

- [#2552](https://github.com/proconnect-gouv/proconnect-identite/pull/2552) [`b057d1e`](https://github.com/proconnect-gouv/proconnect-identite/commit/b057d1e0a9d4e93f52c137b6240b72763e105f0e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Le corps de `send_message` accepte maintenant `type: "note"` comme `type: "text"`, avec un contenu textuel. Les notes privées n'ont plus besoin d'un cast côté appelant.

## 1.0.2

### Patch Changes

- [#2442](https://github.com/proconnect-gouv/proconnect-identite/pull/2442) [`2ac857c`](https://github.com/proconnect-gouv/proconnect-identite/commit/2ac857cc546755575b2472c5082725fc3dc5abb2) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajoute la raison renvoyée par Crisp (par exemple `invalid_data`) au message d'erreur quand le statut HTTP n'est pas OK. Un corps qui n'est pas du JSON, comme une page HTML, n'est pas recopié.

## 1.0.1

### Patch Changes

- [#1558](https://github.com/proconnect-gouv/proconnect-identite/pull/1558) [`103bb14`](https://github.com/proconnect-gouv/proconnect-identite/commit/103bb14d47e36b555a97b4d4badbcc593075772e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Ajout d'un timeout par default de 10s sur les appels API

## 1.0.0

### Major Changes

- [#1455](https://github.com/proconnect-gouv/proconnect-identite/pull/1455) [`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Première version officiel des packages `@proconnect-gouv/*`

## 0.5.0

### Minor Changes

- [#992](https://github.com/proconnect-gouv/proconnect-identite/pull/992) [`9f3ddf9`](https://github.com/proconnect-gouv/proconnect-identite/commit/9f3ddf9e95f26598b19a17302b5cc5f8b710a6a5) Thanks [@douglasduteil](https://github.com/douglasduteil)! - ♻️ Export des types du paquet

## 0.4.2

### Patch Changes

- [#975](https://github.com/proconnect-gouv/proconnect-identite/pull/975) [`8e57ecc`](https://github.com/proconnect-gouv/proconnect-identite/commit/8e57eccff4d3d614a4264b63f2583a63f82a88e6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 Renommage de moncomptepro en proconnect-identite

## 0.4.1

### Patch Changes

- [#964](https://github.com/proconnect-gouv/proconnect-identite/pull/964) [`eb63af3`](https://github.com/proconnect-gouv/proconnect-identite/commit/eb63af3bf33139adece820c1cfadf3ee387713f1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🧑‍💻 Ajout du package @gouvfr-lasuite/proconnect.devtools.typescript

  Partage de la configuration de TypeScript entre les packages.

## 0.4.0

### Minor Changes

- [#928](https://github.com/proconnect-gouv/proconnect-identite/pull/928) [`9a719d8`](https://github.com/proconnect-gouv/proconnect-identite/commit/9a719d8a5a97cb7eed1eb7c7ef9a3bd797c9c664) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🚚 @douglasduteil/crisp => @gouvfr-lasuite/proconnect.crisp

  Déplacement du package SDK Crisp [@douglasduteil/crisp](/home/x/zzz/github/douglasduteil/crisp) vers `@gouvfr-lasuite/proconnect.crisp`.
