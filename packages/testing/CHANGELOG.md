# @proconnect-gouv/proconnect.testing

## 2.1.4

### Patch Changes

- Updated dependencies [[`fca023c`](https://github.com/proconnect-gouv/proconnect-identite/commit/fca023ce69b61722b6d766fa87f19debc8923638)]:
  - @proconnect-gouv/proconnect.api_entreprise@3.0.0

## 2.1.3

### Patch Changes

- [#2614](https://github.com/proconnect-gouv/proconnect-identite/pull/2614) [`d5227ea`](https://github.com/proconnect-gouv/proconnect-identite/commit/d5227ead81c79a4a1a857f5353d92191e9450f39) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Le serveur de test refuse les requêtes de plus de 16 Ko

- [#2609](https://github.com/proconnect-gouv/proconnect-identite/pull/2609) [`18353cd`](https://github.com/proconnect-gouv/proconnect-identite/commit/18353cde2e350e10bb54ff5c45abd0d31e76f3a9) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Toutes les pages du serveur de test interdisent l'exécution de scripts

- [#2610](https://github.com/proconnect-gouv/proconnect-identite/pull/2610) [`e0e21e3`](https://github.com/proconnect-gouv/proconnect-identite/commit/e0e21e373214b939f375104f214a7354a6787356) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Le faux FranceConnect délivre des codes aléatoires et n'en garde que les 1000 derniers

- [#2607](https://github.com/proconnect-gouv/proconnect-identite/pull/2607) [`7e5d7b0`](https://github.com/proconnect-gouv/proconnect-identite/commit/7e5d7b0a8d21fa1e74aac2b4b9babcafb8ad7c9e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Le faux FranceConnect refuse les `redirect_uri` et `post_logout_redirect_uri` hors de l'hôte qui l'appelle

- [#2608](https://github.com/proconnect-gouv/proconnect-identite/pull/2608) [`3974946`](https://github.com/proconnect-gouv/proconnect-identite/commit/397494617d3dc36ebca450374c449f9d0466f956) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Le faux FranceConnect répond `400 invalid_grant` à un code inconnu ou à une `redirect_uri` différente, et 500 sans détail quand une route échoue

- [#2615](https://github.com/proconnect-gouv/proconnect-identite/pull/2615) [`5ce4908`](https://github.com/proconnect-gouv/proconnect-identite/commit/5ce49086adc7c34574b37ebc31b2cdefc807c260) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🐛 Le faux FranceConnect répond 401 au lieu de 500 à un jeton d'accès invalide

- [#2611](https://github.com/proconnect-gouv/proconnect-identite/pull/2611) [`3f3d387`](https://github.com/proconnect-gouv/proconnect-identite/commit/3f3d387b66d17d489447a33b83da0fa02173319f) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Le faux FranceConnect renvoie l'identité choisie par chaque visiteur, liée à son jeton d'accès, au lieu de la dernière identité choisie par n'importe qui

## 2.1.2

### Patch Changes

- [#2585](https://github.com/proconnect-gouv/proconnect-identite/pull/2585) [`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 🔒 Publication via npm trusted publishing (OIDC) au lieu d'un jeton npm
- Updated dependencies [[`01ed18b`](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.3.1

## 2.1.1

### Patch Changes

- [#2283](https://github.com/proconnect-gouv/proconnect-identite/pull/2283) [`252c2a6`](https://github.com/proconnect-gouv/proconnect-identite/commit/252c2a645248400e79a3d92ca01b1432bd86c33e) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Répond 500 au lieu de 200 quand une route du serveur de test échoue, sans exposer le détail de l'erreur

- [#2282](https://github.com/proconnect-gouv/proconnect-identite/pull/2282) [`0836b82`](https://github.com/proconnect-gouv/proconnect-identite/commit/0836b825456145f795f294e3f7409434300ec026) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Limite la lecture des fixtures aux identifiants connus pour empêcher la traversée de chemin (`..%2F`)

## 2.1.0

### Minor Changes

- [#2082](https://github.com/proconnect-gouv/proconnect-identite/pull/2082) [`7abdcbe`](https://github.com/proconnect-gouv/proconnect-identite/commit/7abdcbe0a863f5955f6b5f46b547d70d1d748a91) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - récupération de la dénomination usuelle de l'établissement dans les organization info

### Patch Changes

- Updated dependencies [[`7abdcbe`](https://github.com/proconnect-gouv/proconnect-identite/commit/7abdcbe0a863f5955f6b5f46b547d70d1d748a91)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.3.0

## 2.0.2

### Patch Changes

- Updated dependencies [[`3bed9d7`](https://github.com/proconnect-gouv/proconnect-identite/commit/3bed9d70aa5cf97c6a8f1af3e8d8777da9863a00)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.2.0

## 2.0.1

### Patch Changes

- Updated dependencies [[`fff1869`](https://github.com/proconnect-gouv/proconnect-identite/commit/fff1869650e1c8e02e17671898a6e6d3217a15f2)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.1.0

## 2.0.0

### Major Changes

- [#1853](https://github.com/proconnect-gouv/proconnect-identite/pull/1853) [`a1b3e74`](https://github.com/proconnect-gouv/proconnect-identite/commit/a1b3e74c2240f69b5b0a748228bc07ff8e04b3c1) Thanks [@douglasduteil](https://github.com/douglasduteil)! - Ajout des API INSEE et RNE au contexte global de l'application

## 1.0.5

### Patch Changes

- Updated dependencies [[`c07b628`](https://github.com/proconnect-gouv/proconnect-identite/commit/c07b628d7daac833faa728d814132842a6518566), [`f0823f8`](https://github.com/proconnect-gouv/proconnect-identite/commit/f0823f88744cda92ffafe28314de9e337d275059)]:
  - @proconnect-gouv/proconnect.api_entreprise@2.0.0

## 1.0.4

### Patch Changes

- [#1802](https://github.com/proconnect-gouv/proconnect-identite/pull/1802) [`36662f0`](https://github.com/proconnect-gouv/proconnect-identite/commit/36662f04f0ef28b8fe9b985f9400b0d1589d163a) Thanks [@BenoitSerrano](https://github.com/BenoitSerrano)! - Harmonise l'export du package testing

## 1.0.3

### Patch Changes

- [#1797](https://github.com/proconnect-gouv/proconnect-identite/pull/1797) [`73dd007`](https://github.com/proconnect-gouv/proconnect-identite/commit/73dd007ae50eeb2508cef307614d6e44b48da21d) Thanks [@rdubigny](https://github.com/rdubigny)! - ajout de données entreprises

## 1.0.2

### Patch Changes

- Updated dependencies [[`d8c7658`](https://github.com/proconnect-gouv/proconnect-identite/commit/d8c7658ecc922888a4fc4772ca2b36f883034a07)]:
  - @proconnect-gouv/proconnect.api_entreprise@1.1.1

## 1.0.1

### Patch Changes

- Updated dependencies [[`7d78714`](https://github.com/proconnect-gouv/proconnect-identite/commit/7d787149db88e8fcfeaeb840c8d6c15db72834b1)]:
  - @proconnect-gouv/proconnect.api_entreprise@1.1.0

## 1.0.0

### Major Changes

- [#1455](https://github.com/proconnect-gouv/proconnect-identite/pull/1455) [`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02) Thanks [@douglasduteil](https://github.com/douglasduteil)! - 📦 Première version officiel des packages `@proconnect-gouv/*`

### Patch Changes

- Updated dependencies [[`38fffb0`](https://github.com/proconnect-gouv/proconnect-identite/commit/38fffb00ca5a5d2341a662f684d2555bbfb5ff02)]:
  - @proconnect-gouv/proconnect.entreprise@1.0.0
