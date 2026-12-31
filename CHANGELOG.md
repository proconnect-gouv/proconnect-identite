# Changelog

## [2026.12.12](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.11...2026.12.12) (2026-12-31)

### Ajouté

- ✨ allow temporarily blocking account creation ([0567550](https://github.com/proconnect-gouv/proconnect-identite/commit/056755003ff7b3e6de28e3ae02583ea14e172450))

### Modifié

- ♻️ share the change email button between views ([6fd7f11](https://github.com/proconnect-gouv/proconnect-identite/commit/6fd7f1153ba7adcecbc3ca454c8ccba58d77cf9c))

### Dépendances

- ⬆️ Bump hono ([73add3a](https://github.com/proconnect-gouv/proconnect-identite/commit/73add3a8a5845571567cbbd53eb6f3218f8671a1))
- ⬆️ Bump helmet from 8.3.0 to 8.3.1 ([9babc2a](https://github.com/proconnect-gouv/proconnect-identite/commit/9babc2a25d3de3978d90e4a0e245c7a0eaafbeab))
- ⬆️ Bump cypress-io/github-action from v7.4.10 to v7.4.11 ([827ced5](https://github.com/proconnect-gouv/proconnect-identite/commit/827ced59a9a2322033ba667e715cbaf477af9025))
- ⬆️ Bump bcryptjs from 3.0.2 to 3.0.3 ([bd08e0c](https://github.com/proconnect-gouv/proconnect-identite/commit/bd08e0c087b3be10e009a4c17921183a183b2ba1))
- ⬆️ Bump @types/node from 26.6.11 to 26.6.12 ([4ae5cce](https://github.com/proconnect-gouv/proconnect-identite/commit/4ae5ccece686800b5afca986f1388b3e6e123499))
- ⬆️ Bump @kitajs/html to v4.2.13 ([5ab7bf3](https://github.com/proconnect-gouv/proconnect-identite/commit/5ab7bf336d6de90ac8c75c80ebad20179004ae54))
- ⬆️ Bump ghcr.io/proconnect-gouv/proconnect-test-client from 264b8ab to 7dd133c ([db12a5d](https://github.com/proconnect-gouv/proconnect-identite/commit/db12a5def0a9a0a7ddd5c83c0fdc29044477049c))
- ⬆️ Bump axios [SECURITY] ([4b0e195](https://github.com/proconnect-gouv/proconnect-identite/commit/4b0e195fa31f42ff56b0b519c9c23628a0bcfd25))
- ⬆️ Bump hono from 4.13.16 to 4.13.28 [SECURITY] ([ed36be9](https://github.com/proconnect-gouv/proconnect-identite/commit/ed36be9b34f775e3a3bcb7ea1faa849e5bd4f5cf))

### CI/CD

- 👷 check that every changed package is covered by a changeset on pull requests ([10c29cc](https://github.com/proconnect-gouv/proconnect-identite/commit/10c29cc39269db478ebeff918e6bcf2b0817715d))

### Divers

- Bump postcss-selector-parser from 7.1.6 to 7.2.1 ([2c1c19f](https://github.com/proconnect-gouv/proconnect-identite/commit/2c1c19f84728897a24dba521fd053dadb4dde272))
- 🔐 support several keys in SYMMETRIC_ENCRYPTION_KEY and re-encrypt TOTP keys ([6c838f2](https://github.com/proconnect-gouv/proconnect-identite/commit/6c838f207158ad4cb09d7670d3c1397cf4a84cf3))
- 🛡️ rate limit magic link sign-in attempts by ip ([2cd4db7](https://github.com/proconnect-gouv/proconnect-identite/commit/2cd4db74d9b97acaa45fae274f571dece5b4d3db))
- Bump semver from 7.8.5 to 7.8.6 ([9bdaf0e](https://github.com/proconnect-gouv/proconnect-identite/commit/9bdaf0e29631b34ff4c9398fb3ec8a1fd3830add))

## [2026.12.11](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.10...2026.12.11) (2026-12-22)

### Changements

- ✨ Les utilisateurices ayant configuré un code à usage unique sont invité·es à ajouter une clé d’accès, au plus une fois par mois et trois fois au total

### Ajouté

- ✨ Suggest adding a passkey to TOTP users every month ([#2148](https://github.com/proconnect-gouv/proconnect-identite/issues/2148)) ([2993b67](https://github.com/proconnect-gouv/proconnect-identite/commit/2993b67830dbb4c42693d014148cf89b2e41d7e1))

### Documentation

- 📝 Add changeset for passkey suggestion ([#2705](https://github.com/proconnect-gouv/proconnect-identite/issues/2705)) ([3e8da44](https://github.com/proconnect-gouv/proconnect-identite/commit/3e8da44557d0d806cc9e8c896e5b052f7941c509))

## [2026.12.10](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.9...2026.12.10) (2026-12-18)

### Changements

- ✨ Ajout d’une méthode de connexion renforcée simplifié : avec un code à usage unique, une clé d’accès s’ajoute directement depuis « Compte et connexion », et avec une clé d’accès, l’option « Je ne sais pas » n’est plus proposée

### Ajouté

- ✨ Show a snowflake loader in December ([251c981](https://github.com/proconnect-gouv/proconnect-identite/commit/251c9810622b9ec569a249482962e2c9dd14796f))
- ✨ Add a passkey directly from the account page when a TOTP is configured ([#2669](https://github.com/proconnect-gouv/proconnect-identite/issues/2669)) ([88e5c16](https://github.com/proconnect-gouv/proconnect-identite/commit/88e5c161f1fcd42017704e4ed648f510513a85ca))

### Modifié

- 💄 Modernize the autosubmit loader ([d48f550](https://github.com/proconnect-gouv/proconnect-identite/commit/d48f550905dee5362bfda5163d5c7c87ae82e8df))
- 💄 Show a loader while redirecting to the service provider ([2e71e9f](https://github.com/proconnect-gouv/proconnect-identite/commit/2e71e9f86a83e14bbb2db4a668c491d47b574c53))

### Corrigé

- 🔒 Require Node.js 26.15.1 to fix the JSON.parse vulnerability ([af857ae](https://github.com/proconnect-gouv/proconnect-identite/commit/af857ae518880a3d5138dea6c47be76f75f9fb33))
- 🔒 Trust only the proxy headers Scalingo sets ([69ac799](https://github.com/proconnect-gouv/proconnect-identite/commit/69ac79952418a2917ff69d8a16dc656272c0e3eb))
- 🔒 Bind the session to the interaction it ends ([3d37d4f](https://github.com/proconnect-gouv/proconnect-identite/commit/3d37d4f4365139cb2a2ff3b994435fafcd19e819))

### Supprimé

- 🔥 ci: remove the monthly lockfile refresh workflow ([#2696](https://github.com/proconnect-gouv/proconnect-identite/issues/2696)) ([ab47fd4](https://github.com/proconnect-gouv/proconnect-identite/commit/ab47fd439dc87999f6e12273059458ac26d3158d))
- 🔥 Remove the session.authorizations organization fallback ([976d0bc](https://github.com/proconnect-gouv/proconnect-identite/commit/976d0bc093c3a0c587d3fc3ede4d8c9d138b41b0))
- 🔥 drop catch blocks that only forward errors to next ([#2694](https://github.com/proconnect-gouv/proconnect-identite/issues/2694)) ([ab04ea2](https://github.com/proconnect-gouv/proconnect-identite/commit/ab04ea205d3fb48dfb2faf30eb3d470f4d352556))
- ➖ replace moment and moment-timezone with Intl and Temporal ([fb3acaa](https://github.com/proconnect-gouv/proconnect-identite/commit/fb3acaa2323a22daa875bf367f7c69452e4e5f90))

### Dépendances

- ⬆️ Bump @types/cookie-parser from 1.4.9 to 1.4.10 ([#2678](https://github.com/proconnect-gouv/proconnect-identite/issues/2678)) ([a4f174d](https://github.com/proconnect-gouv/proconnect-identite/commit/a4f174da51ca29624248b9dc3a07ee49723b5bd5))
- ⬆️ Bump @types/lodash from 4.17.24 to 4.17.28 ([#2679](https://github.com/proconnect-gouv/proconnect-identite/issues/2679)) ([59e472e](https://github.com/proconnect-gouv/proconnect-identite/commit/59e472ed0fb5c5667e321ecd86d180da3afeb78b))
- ⬆️ Bump @types/nodemailer from 7.0.11 to 7.0.12 ([#2680](https://github.com/proconnect-gouv/proconnect-identite/issues/2680)) ([731b784](https://github.com/proconnect-gouv/proconnect-identite/commit/731b784a1b0c9b860a322251020d2676146c2523))
- ⬆️ Bump @types/qrcode from 1.5.6 to 1.5.6 ([#2681](https://github.com/proconnect-gouv/proconnect-identite/issues/2681)) ([ebb9878](https://github.com/proconnect-gouv/proconnect-identite/commit/ebb98787f1e8a3c613174cea80bb1a9ccc4120f3))
- ⬆️ Bump @changesets/changelog-github from 2.0.0 to 2.0.1 ([#2677](https://github.com/proconnect-gouv/proconnect-identite/issues/2677)) ([f82b68d](https://github.com/proconnect-gouv/proconnect-identite/commit/f82b68d035157ceaf210a77ef2f8286be51f937e))
- ⬆️ Bump @types/yargs from 17.0.33 to 17.0.35 ([#2682](https://github.com/proconnect-gouv/proconnect-identite/issues/2682)) ([8fc381a](https://github.com/proconnect-gouv/proconnect-identite/commit/8fc381aeb3f0402c7ee54e4bb265d41174e34beb))
- ⬆️ Bump proconnect-gouv/release-action from v1.3.2 to v1.3.3 ([#2683](https://github.com/proconnect-gouv/proconnect-identite/issues/2683)) ([d79214d](https://github.com/proconnect-gouv/proconnect-identite/commit/d79214da943fc0a70d581541b5587febb81010b8))
- ⬆️ Bump vite from 7.3.7 to 7.3.8 ([850f788](https://github.com/proconnect-gouv/proconnect-identite/commit/850f788a124f5e146998bd5a04ae89596477e74d))

### Divers

- 🔊 track each reset-password, magic-link and email-code send per account ([#2533](https://github.com/proconnect-gouv/proconnect-identite/issues/2533)) ([9635967](https://github.com/proconnect-gouv/proconnect-identite/commit/9635967542641b020a5cd33e986663f87a33ac34))

## [2026.12.9](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.8...2026.12.9) (2026-12-15)

### Changements

- 💄 La clé de configuration TOTP s’affiche désormais à côté du QR code, avec un bouton pour la copier

### Modifié

- 💄 Make TOTP configuration key accessible alongside the QR code ([#2595](https://github.com/proconnect-gouv/proconnect-identite/issues/2595)) ([ba7cf5f](https://github.com/proconnect-gouv/proconnect-identite/commit/ba7cf5fd8114bbdc9617c29fe7053e8f3a94f5b4))

### Corrigé

- 🔒 Ignore unknown X-Forwarded-Host values ([ed58a79](https://github.com/proconnect-gouv/proconnect-identite/commit/ed58a792703d5ffe17900a0ff51ec73a9acfc601))

## [2026.12.8](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.7...2026.12.8) (2026-12-14)

### Changements

- ℹ️ Un domaine d’organisation ne garde plus de ligne « non vérifié » à côté de son statut « contact officiel ».

### Modifié

- ♻️ replace the VerifiedDeviceLink email template with AuthorizeDeviceXdaLink ([4b713d1](https://github.com/proconnect-gouv/proconnect-identite/commit/4b713d15860f65050f660bd42a53466e5fb8aa26))

### Supprimé

- 🔥 move ApiEntrepriseConnectionError out of the api_entreprise package ([#2671](https://github.com/proconnect-gouv/proconnect-identite/issues/2671)) ([fca023c](https://github.com/proconnect-gouv/proconnect-identite/commit/fca023ce69b61722b6d766fa87f19debc8923638))

### Dépendances

- :arrow_up: Bump oidc-provider and @types/oidc-provider ([63a6ffb](https://github.com/proconnect-gouv/proconnect-identite/commit/63a6ffbd072ced59e493c2bcf5b384960293812a))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2668](https://github.com/proconnect-gouv/proconnect-identite/issues/2668)) ([8b4f10b](https://github.com/proconnect-gouv/proconnect-identite/commit/8b4f10bd84cba54b7258b15e7801d44a3e4de932))
- ⬆️ Bump drizzle-orm from 0.44.0 to 0.45.4 ([#2663](https://github.com/proconnect-gouv/proconnect-identite/issues/2663)) ([9ab4e68](https://github.com/proconnect-gouv/proconnect-identite/commit/9ab4e6871dd28a3ed3dacd9a90d3742f664ab652))
- ⬆️ Bump yargs from 18.0.0 to 18.2.0 ([#2665](https://github.com/proconnect-gouv/proconnect-identite/issues/2665)) ([53d68ce](https://github.com/proconnect-gouv/proconnect-identite/commit/53d68ce3cab34c77047b54f31f44b08d3f355d29))
- ⬆️ Bump zx to v8.8.5 ([#2666](https://github.com/proconnect-gouv/proconnect-identite/issues/2666)) ([779fe05](https://github.com/proconnect-gouv/proconnect-identite/commit/779fe05c81900435aeb1d7bf8164ab347d106af7))
- ⬆️ Bump reproducible-containers/buildkit-cache-dance from v3.0.0 to v3.4.0 ([#2664](https://github.com/proconnect-gouv/proconnect-identite/issues/2664)) ([a79a52d](https://github.com/proconnect-gouv/proconnect-identite/commit/a79a52d6a7345f57397f87912848d7a1735c3374))
- ⬆️ Bump npm-run-all2 from 8.0.4 to 9.1.0 ([#2667](https://github.com/proconnect-gouv/proconnect-identite/issues/2667)) ([29144a7](https://github.com/proconnect-gouv/proconnect-identite/commit/29144a776d84ab66ae805889b4b38a16237f0132))
- ⬆️ Bump concurrently from 10.0.6 to 10.1.0 ([#2658](https://github.com/proconnect-gouv/proconnect-identite/issues/2658)) ([f57cd6d](https://github.com/proconnect-gouv/proconnect-identite/commit/f57cd6df5a23886ab2007d7d79c8326cef346770))
- ⬆️ Bump prettier ([#2661](https://github.com/proconnect-gouv/proconnect-identite/issues/2661)) ([46dd6c3](https://github.com/proconnect-gouv/proconnect-identite/commit/46dd6c309a55892a5dcc6d29b5e6562fdaed30b8))
- ⬆️ Bump @changesets/cli from 3.0.3 to 3.1.0 ([#2657](https://github.com/proconnect-gouv/proconnect-identite/issues/2657)) ([64e094a](https://github.com/proconnect-gouv/proconnect-identite/commit/64e094a6b830f8acc422d7d16d5a9fea2ac1ca35))
- ⬆️ Bump http-errors from 2.0.1 to 2.0.1 ([#2656](https://github.com/proconnect-gouv/proconnect-identite/issues/2656)) ([c02dc99](https://github.com/proconnect-gouv/proconnect-identite/commit/c02dc99502b20d598c4a9ff60d15fe7315e99291))
- ⬆️ Bump cypress from 16.4.0 to 16.5.0 ([#2659](https://github.com/proconnect-gouv/proconnect-identite/issues/2659)) ([4ee4421](https://github.com/proconnect-gouv/proconnect-identite/commit/4ee4421ea35c62dcd177115fb93dab33cd7bc7a9))
- ⬆️ Bump ghcr.io/proconnect-gouv/proconnect-test-client from a000b03 to 264b8ab ([#2655](https://github.com/proconnect-gouv/proconnect-identite/issues/2655)) ([af9b8b1](https://github.com/proconnect-gouv/proconnect-identite/commit/af9b8b15c1863fbb845d4950fb221fc07b765508))
- ⬆️ Bump peter-evans/create-pull-request from v8.0.0 to v8.1.3 ([#2660](https://github.com/proconnect-gouv/proconnect-identite/issues/2660)) ([17e240e](https://github.com/proconnect-gouv/proconnect-identite/commit/17e240e01aa4aabcccbd6ede585a0e5e2143989d))

### Divers

- 🗃️ delete pending rows of official contact domains ([#2673](https://github.com/proconnect-gouv/proconnect-identite/issues/2673)) ([a0a4da6](https://github.com/proconnect-gouv/proconnect-identite/commit/a0a4da696f63d850d81056029d40435942a3005c))

## [2026.12.7](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.6...2026.12.7) (2026-12-09)

### Changements

- 💄 Suppression du point après un email dans une notification afin d'éviter la confusion chez les utilisateurices

### Modifié

- 💄 Removes the point after the email address in the email verification notification ([#2653](https://github.com/proconnect-gouv/proconnect-identite/issues/2653)) ([f41d2bf](https://github.com/proconnect-gouv/proconnect-identite/commit/f41d2bf0e00da42719adff7f4f4fa78f9f6e00bc))

## [2026.12.6](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.5...2026.12.6) (2026-12-09)

### Changements

- ℹ️ Les domaines vérifiés par courrier Trackdéchets n’apparaissent plus en double comme domaines vérifiés dans les organisations concernées.
- ℹ️ Un domaine d’organisation ne garde plus une ligne périmée à côté de son statut actuel : « en attente » disparaît devant « vérifié », « externe » devant « courrier Trackdéchets », et entre « contact officiel » et « vérifié » seul le plus récent reste.

### Modifié

- 🔧 run the trackdechets duplicates deletion as the last migration ([343ce99](https://github.com/proconnect-gouv/proconnect-identite/commit/343ce9992a78869c80bff078f58bb431080db602))

### Supprimé

- ➖ remove @kitajs/ts-html-plugin ([#2649](https://github.com/proconnect-gouv/proconnect-identite/issues/2649)) ([ad55b1f](https://github.com/proconnect-gouv/proconnect-identite/commit/ad55b1fd308bf32f6d0dcb8c7533949a522c089d))

### Dépendances

- ⬆️ upgrade TypeScript from 5 to 6 ([8c57997](https://github.com/proconnect-gouv/proconnect-identite/commit/8c579975d0a780c0f9838ee1d26bc1974b3bcbb9))
- ⬆️ Bump pkgroll from 2.22.0 to 2.29.1 ([#2651](https://github.com/proconnect-gouv/proconnect-identite/issues/2651)) ([b7fa8d9](https://github.com/proconnect-gouv/proconnect-identite/commit/b7fa8d96de47ff22d1eef9d30a45b00edf140bf5))
- ⬆️ Bump openapi-typescript from 7.9.1 to 7.13.0 ([#2650](https://github.com/proconnect-gouv/proconnect-identite/issues/2650)) ([a6f8e3b](https://github.com/proconnect-gouv/proconnect-identite/commit/a6f8e3bfdc9b4c6d568a23459268696ddd157192))
- ⬆️ Bump actions/labeler from v5.0.0 to v7.0.0 ([#2646](https://github.com/proconnect-gouv/proconnect-identite/issues/2646)) ([46d6b87](https://github.com/proconnect-gouv/proconnect-identite/commit/46d6b87f585e433898c127882ec3c779f294c329))
- ⬆️ Bump docker/login-action from v4.0.0 to v4.8.0 ([#2642](https://github.com/proconnect-gouv/proconnect-identite/issues/2642)) ([0d00d88](https://github.com/proconnect-gouv/proconnect-identite/commit/0d00d88c0def534dbcf172d8bb7d92065183168b))
- ⬆️ Bump docker/setup-buildx-action from v4.0.0 to v4.4.1 ([#2644](https://github.com/proconnect-gouv/proconnect-identite/issues/2644)) ([7a47103](https://github.com/proconnect-gouv/proconnect-identite/commit/7a47103e59b55399a3135f41f2aa29cc04154cd3))
- ⬆️ Bump actions/setup-node from v7.0.0 to v7.2.0 ([#2641](https://github.com/proconnect-gouv/proconnect-identite/issues/2641)) ([f95556c](https://github.com/proconnect-gouv/proconnect-identite/commit/f95556c030492aad79ffeb834b5f4ce1bc136c87))
- ⬆️ Bump docker/metadata-action from v6.0.0 to v6.2.0 ([#2643](https://github.com/proconnect-gouv/proconnect-identite/issues/2643)) ([69f90e3](https://github.com/proconnect-gouv/proconnect-identite/commit/69f90e343325b824f6ed9c4111b08a8e6d748f80))
- ⬆️ Bump docker/setup-qemu-action from v4.0.0 to v4.4.0 ([#2645](https://github.com/proconnect-gouv/proconnect-identite/issues/2645)) ([d4f1c09](https://github.com/proconnect-gouv/proconnect-identite/commit/d4f1c0967f5c7414ca6041484eb2902da71e7789))
- ⬆️ Bump actions/upload-artifact from v7.0.0 to v7.0.2 ([#2640](https://github.com/proconnect-gouv/proconnect-identite/issues/2640)) ([49cefdd](https://github.com/proconnect-gouv/proconnect-identite/commit/49cefdde89507f9df1ddc608b762021305657787))
- ⬆️ Bump actions/checkout from v7.0.0 to v7.0.1 ([#2639](https://github.com/proconnect-gouv/proconnect-identite/issues/2639)) ([2348be6](https://github.com/proconnect-gouv/proconnect-identite/commit/2348be67fbf399eb9ea1cedb73917b5467e3e75a))
- ⬆️ upgrade Node.js from 24 to 26 ([#2635](https://github.com/proconnect-gouv/proconnect-identite/issues/2635)) ([a62b2d0](https://github.com/proconnect-gouv/proconnect-identite/commit/a62b2d0e138197e12394b1c1b17de794659abeeb))

### CI/CD

- 💚 Fix the MFA user journeys spec path ([a67e585](https://github.com/proconnect-gouv/proconnect-identite/commit/a67e58597ccbc7312847cc89e6d1e13103298092))

### Divers

- 🗃️ delete superseded email domain rows ([ef5a287](https://github.com/proconnect-gouv/proconnect-identite/commit/ef5a287a1e9204626829ddd6b33da161dee42d63))
- Pin cypress-io/github-action from v7.4.10 to ([#2637](https://github.com/proconnect-gouv/proconnect-identite/issues/2637)) ([0edc051](https://github.com/proconnect-gouv/proconnect-identite/commit/0edc0514d23fde5a339437bcfffac837b4cdf5fe))
- 🗃️ delete verified duplicates of trackdechets domains ([5b0fb2c](https://github.com/proconnect-gouv/proconnect-identite/commit/5b0fb2c52cd7e142e3d172f7443d7cede2eaf43b))

## [2026.12.5](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.4...2026.12.5) (2026-12-08)

### Modifié

- 🔧 take the dependency groups from the shared renovate preset ([#2624](https://github.com/proconnect-gouv/proconnect-identite/issues/2624)) ([cc90463](https://github.com/proconnect-gouv/proconnect-identite/commit/cc9046325a29bf7f9712768bd37ee645ff55786a))
- 🔧 take the semver action pinning from the shared renovate preset ([#2623](https://github.com/proconnect-gouv/proconnect-identite/issues/2623)) ([a9d3035](https://github.com/proconnect-gouv/proconnect-identite/commit/a9d30359df4c8aacb047b76cc142ff965eee831a))
- 🔧 group related renovate bumps and pin actions to full versions ([#2619](https://github.com/proconnect-gouv/proconnect-identite/issues/2619)) ([c6c78c9](https://github.com/proconnect-gouv/proconnect-identite/commit/c6c78c94855dd88e2f7cb0351135ef373f73eb0d))
- 🔧 Remove SMTP sender addresses from preprod and sandbox files ([afbb4bb](https://github.com/proconnect-gouv/proconnect-identite/commit/afbb4bbf67111afdb9bfb4362189c69557919c8f))

### Corrigé

- 🐛 Answer 401 to an unreadable access token on the FranceConnect mock userinfo ([#2615](https://github.com/proconnect-gouv/proconnect-identite/issues/2615)) ([5ce4908](https://github.com/proconnect-gouv/proconnect-identite/commit/5ce49086adc7c34574b37ebc31b2cdefc807c260))
- 🔒 Refuse requests larger than 16 KB on the testing server ([#2614](https://github.com/proconnect-gouv/proconnect-identite/issues/2614)) ([d5227ea](https://github.com/proconnect-gouv/proconnect-identite/commit/d5227ead81c79a4a1a857f5353d92191e9450f39))
- 🔒 Return the identity of the signed-in visitor from the FranceConnect mock userinfo ([#2611](https://github.com/proconnect-gouv/proconnect-identite/issues/2611)) ([3f3d387](https://github.com/proconnect-gouv/proconnect-identite/commit/3f3d387b66d17d489447a33b83da0fa02173319f))
- 🔒 Forbid scripts on every testing page ([#2609](https://github.com/proconnect-gouv/proconnect-identite/issues/2609)) ([18353cd](https://github.com/proconnect-gouv/proconnect-identite/commit/18353cde2e350e10bb54ff5c45abd0d31e76f3a9))
- 🔒 Issue random codes from the FranceConnect mock and cap how many it keeps ([#2610](https://github.com/proconnect-gouv/proconnect-identite/issues/2610)) ([e0e21e3](https://github.com/proconnect-gouv/proconnect-identite/commit/e0e21e373214b939f375104f214a7354a6787356))
- 🔒 Answer OAuth errors from the FranceConnect mock token endpoint ([#2608](https://github.com/proconnect-gouv/proconnect-identite/issues/2608)) ([3974946](https://github.com/proconnect-gouv/proconnect-identite/commit/397494617d3dc36ebca450374c449f9d0466f956))
- 🔒 Only redirect to the host that called the FranceConnect mock ([#2607](https://github.com/proconnect-gouv/proconnect-identite/issues/2607)) ([7e5d7b0](https://github.com/proconnect-gouv/proconnect-identite/commit/7e5d7b0a8d21fa1e74aac2b4b9babcafb8ad7c9e))

### Dépendances

- :arrow_up: Bump @changesets/changelog-github from 0.6.0 to 2.0.0 ([#2597](https://github.com/proconnect-gouv/proconnect-identite/issues/2597)) ([e088fd2](https://github.com/proconnect-gouv/proconnect-identite/commit/e088fd26a690855240de9ee56cd68d19223a9dde))

### Documentation

- 📝 List the routes the testing server actually serves ([#2616](https://github.com/proconnect-gouv/proconnect-identite/issues/2616)) ([eafa7a9](https://github.com/proconnect-gouv/proconnect-identite/commit/eafa7a9c61dd42443fccf4c637f9733202518b50))

### CI/CD

- 👷 Record the MFA user journeys every evening ([db24e94](https://github.com/proconnect-gouv/proconnect-identite/commit/db24e941ba16a508bb19418a3f9bffc00aee8d3d))

### Divers

- Pin dependencies ([#2617](https://github.com/proconnect-gouv/proconnect-identite/issues/2617)) ([4870f8f](https://github.com/proconnect-gouv/proconnect-identite/commit/4870f8f2b626e8d46430b378a82b779132dbc72f))
- 🤖 Configure Renovate ([#2426](https://github.com/proconnect-gouv/proconnect-identite/issues/2426)) ([65cd49c](https://github.com/proconnect-gouv/proconnect-identite/commit/65cd49c4ec772e06be29728e0832413ca51e308e))
- 🔐 Add grist user to fixtures ([30e4d67](https://github.com/proconnect-gouv/proconnect-identite/commit/30e4d67fe502e34a20f1bb2239f7e5293c0e5427))

## [2026.12.4](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.3...2026.12.4) (2026-12-07)

### Modifié

- 🔧 Version the showcase mocked API credentials ([4a02b6d](https://github.com/proconnect-gouv/proconnect-identite/commit/4a02b6d35658f74dcea383f97f88533712875586))

## [2026.12.3](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.2...2026.12.3) (2026-12-07)

### Changements

- ✨ Si vous ne savez pas quelle méthode de connexion renforcée choisir, ProConnect vous recommande directement celle qui convient à votre ordinateur

### Ajouté

- ✨ add common free email domains to mostUsedFreeEmailDomains ([#2594](https://github.com/proconnect-gouv/proconnect-identite/issues/2594)) ([9b1432c](https://github.com/proconnect-gouv/proconnect-identite/commit/9b1432c7b9a74b4abedba917a840d084a274134c))
- ✨ Redirect MFA decision helper based on detected OS ([#2551](https://github.com/proconnect-gouv/proconnect-identite/issues/2551)) ([ab62fe7](https://github.com/proconnect-gouv/proconnect-identite/commit/ab62fe704d236d06200dcc795146a2e2794c6388))

### Modifié

- ⚡ Index magic link tokens and authenticator user ids ([#2601](https://github.com/proconnect-gouv/proconnect-identite/issues/2601)) ([04cf4ef](https://github.com/proconnect-gouv/proconnect-identite/commit/04cf4ef49566cfcda5163012eacf506b2c2f5717))
- 🔧 Require DEPLOY_ENV to start the app ([bf5a92d](https://github.com/proconnect-gouv/proconnect-identite/commit/bf5a92d6664b6c957992d94e76237f854a443383))
- 🔧 Align env files across environments ([4158d74](https://github.com/proconnect-gouv/proconnect-identite/commit/4158d74471798b3920619a386e7b6029dec36df0))
- 🔧 Move env defaults into per-environment .env files ([660a1a4](https://github.com/proconnect-gouv/proconnect-identite/commit/660a1a4b5a97fd4a2389728dd2bbf274778fa559))

### Dépendances

- :arrow_up: Bump @tsconfig/strictest from 2.0.8 to 2.0.9 ([#2596](https://github.com/proconnect-gouv/proconnect-identite/issues/2596)) ([004a522](https://github.com/proconnect-gouv/proconnect-identite/commit/004a522f5cb552b399087b76bbdd6fa29742d0af))
- :arrow_up: Bump ts-pattern from 5.9.0 to 5.9.2 ([#2599](https://github.com/proconnect-gouv/proconnect-identite/issues/2599)) ([7dadd43](https://github.com/proconnect-gouv/proconnect-identite/commit/7dadd4395722e1e241374f3809bd6a752552f7ef))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2592](https://github.com/proconnect-gouv/proconnect-identite/issues/2592)) ([f4cc749](https://github.com/proconnect-gouv/proconnect-identite/commit/f4cc749d5e82d394ac6c7144728f0c33ddb0da07))

### CI/CD

- 💚 Set DEPLOY_ENV in the container structure test ([9b9db8d](https://github.com/proconnect-gouv/proconnect-identite/commit/9b9db8d5ad5bbf62562a468eeb2e5a4f38aed47b))

### Divers

- Bump nixpkgs from `2786a2a` to `c555305` ([#2600](https://github.com/proconnect-gouv/proconnect-identite/issues/2600)) ([586270a](https://github.com/proconnect-gouv/proconnect-identite/commit/586270a848b1d6ab2e7cbdd83ef103f81697454f))

## [2026.12.2](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.1...2026.12.2) (2026-12-03)

### Divers

- 💬 tell users to ignore the verified device email if they did not ask for it ([747afd5](https://github.com/proconnect-gouv/proconnect-identite/commit/747afd544070736823f2ff744dbd5ec837bfded3))
- 💬 pass the full xda link to the verified device email ([422fb79](https://github.com/proconnect-gouv/proconnect-identite/commit/422fb799180c6e9fa8bea675683789a34fff6864))

## [2026.12.1](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.12.0...2026.12.1) (2026-12-02)

### Ajouté

- ✨ Add an email template to notify a sign-in from a new XDA device ([eccfd87](https://github.com/proconnect-gouv/proconnect-identite/commit/eccfd878a510446a924ba34e9f4f1d5b9dfe1042))
- ✨ accept private notes in crisp send-message type ([#2552](https://github.com/proconnect-gouv/proconnect-identite/issues/2552)) ([b057d1e](https://github.com/proconnect-gouv/proconnect-identite/commit/b057d1e0a9d4e93f52c137b6240b72763e105f0e))

### Supprimé

- 🔥 remove the npm token from the release workflow ([#2585](https://github.com/proconnect-gouv/proconnect-identite/issues/2585)) ([01ed18b](https://github.com/proconnect-gouv/proconnect-identite/commit/01ed18bd538420e4736e29311e7f4bd63b1eecc6))

### Dépendances

- :arrow_up: Bump cross-spawn from 7.0.6 to 7.1.2 ([#2577](https://github.com/proconnect-gouv/proconnect-identite/issues/2577)) ([34fce99](https://github.com/proconnect-gouv/proconnect-identite/commit/34fce99fb17c7d78511cea7ec1cdd1dc65af8e02))
- :arrow_up: Bump openid-client from 6.8.8 to 6.9.1 ([483008e](https://github.com/proconnect-gouv/proconnect-identite/commit/483008ef8777f277cde299e92a7ff6d92dd920aa))
- :arrow_up: Bump rate-limiter-flexible from 11.2.3 to 11.5.0 ([c313b87](https://github.com/proconnect-gouv/proconnect-identite/commit/c313b87c8a508bb271219054dbb4429ec010438b))
- :arrow_up: Bump axios from 1.20.0 to 1.21.1 ([7cda045](https://github.com/proconnect-gouv/proconnect-identite/commit/7cda04541b43b6490fab2b96cf92598f1473a387))

## [2026.12.0](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.5...2026.12.0) (2026-12-01)

### Dépendances

- :arrow_up: Bump @hono/node-server from 2.1.6 to 2.1.11 ([#2574](https://github.com/proconnect-gouv/proconnect-identite/issues/2574)) ([9e09e8b](https://github.com/proconnect-gouv/proconnect-identite/commit/9e09e8b3385ab26669ca24b9057054be6c1f9a41))

### Documentation

- 📝 Document the app release in the README ([3505f95](https://github.com/proconnect-gouv/proconnect-identite/commit/3505f95ccf420b6f731e17639383181668fe7339))

### Divers

- 💬 announce a one-week average delay for moderation requests ([#2576](https://github.com/proconnect-gouv/proconnect-identite/issues/2576)) ([e476de1](https://github.com/proconnect-gouv/proconnect-identite/commit/e476de1de3fa979f97044529793a0e6314ff2318))

## [2026.11.5](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.4...2026.11.5) (2026-11-27)

### Changements

- 🐛 Une adresse email au format invalide refusée à la connexion renvoie désormais vers la page de connexion avec un message d'erreur, au lieu de permettre de créer un compte avec cette adresse par lien magique ou à l'inscription.

### Ajouté

- ✨ Name and rename 2FA methods ([#2424](https://github.com/proconnect-gouv/proconnect-identite/issues/2424)) ([97bfc2c](https://github.com/proconnect-gouv/proconnect-identite/commit/97bfc2ca795440d853f8e295f26f2be7a5048b67))

### Modifié

- ♻️ create imported accounts with one inline Drizzle insert ([#2510](https://github.com/proconnect-gouv/proconnect-identite/issues/2510)) ([8c67002](https://github.com/proconnect-gouv/proconnect-identite/commit/8c670020a52173e8dbc94a9465d5ef783ace1307))
- ♻️ write the Inclusion Connect welcome and onboarding flags inline with Drizzle ([#2509](https://github.com/proconnect-gouv/proconnect-identite/issues/2509)) ([5d461c9](https://github.com/proconnect-gouv/proconnect-identite/commit/5d461c96444a1f3b83de766234b1c910f7f3d932))

### Corrigé

- 🐛 check the session email before prompting for credentials ([44e4912](https://github.com/proconnect-gouv/proconnect-identite/commit/44e4912d7f5f869fed928b1477d9f62096c6cba8))

### Dépendances

- :arrow_up: Bump @changesets/cli from 3.0.2 to 3.0.3 ([#2568](https://github.com/proconnect-gouv/proconnect-identite/issues/2568)) ([710a732](https://github.com/proconnect-gouv/proconnect-identite/commit/710a7329fc6306d4417626febda1712bef234f48))
- :arrow_up: Bump proconnect-gouv/release-action/version ([#2563](https://github.com/proconnect-gouv/proconnect-identite/issues/2563)) ([b51d82a](https://github.com/proconnect-gouv/proconnect-identite/commit/b51d82a6ab8bdff2cc820c38e956de703fd402d9))
- :arrow_up: Bump proconnect-gouv/release-action/select-mode ([#2566](https://github.com/proconnect-gouv/proconnect-identite/issues/2566)) ([8b9791c](https://github.com/proconnect-gouv/proconnect-identite/commit/8b9791c408175dd4b565c8935fd6c5abbf4c5d11))
- :arrow_up: Bump proconnect-gouv/release-action/publish ([#2564](https://github.com/proconnect-gouv/proconnect-identite/issues/2564)) ([e27a790](https://github.com/proconnect-gouv/proconnect-identite/commit/e27a790791966cc7603db78924dd7d145b6fd318))
- :arrow_up: Bump proconnect-gouv/proconnect-test-client ([#2538](https://github.com/proconnect-gouv/proconnect-identite/issues/2538)) ([b368965](https://github.com/proconnect-gouv/proconnect-identite/commit/b3689653fa0749b71631a34c90b26c8d514f7c7a))
- ⬆️ Bump cypress from 15.15.0 to 16.3.0 ([#2542](https://github.com/proconnect-gouv/proconnect-identite/issues/2542)) ([5e60e09](https://github.com/proconnect-gouv/proconnect-identite/commit/5e60e0942c32bc7fb7fc459316d2fb051ae32760))

### Divers

- Bump flake-utils from `11707dc` to `cd48955` ([#2561](https://github.com/proconnect-gouv/proconnect-identite/issues/2561)) ([3404da5](https://github.com/proconnect-gouv/proconnect-identite/commit/3404da5ccc33567740c0c13f23f307604fe1d2cd))
- Bump nixpkgs from `34ab990` to `2786a2a` ([#2567](https://github.com/proconnect-gouv/proconnect-identite/issues/2567)) ([2c9795f](https://github.com/proconnect-gouv/proconnect-identite/commit/2c9795f58eb8cd6583361ceb7529edf550a4fba2))
- 🐧 Add a flake for nix users ([#2117](https://github.com/proconnect-gouv/proconnect-identite/issues/2117)) ([a0670fc](https://github.com/proconnect-gouv/proconnect-identite/commit/a0670fcdc452ac190360e87472e2fbb0ed3e9eef))
- 💬 Replace "passkey" with "clé d’accès" ([64ed912](https://github.com/proconnect-gouv/proconnect-identite/commit/64ed9124545db46f435bba70d3b29fc0cdc36287))

## [2026.11.4](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.3...2026.11.4) (2026-11-26)

### Supprimé

- 🔥 re-add notification to fix ci ([9ed1626](https://github.com/proconnect-gouv/proconnect-identite/commit/9ed1626ad4a3cd6a73cc861556ce290487828da8))

## [2026.11.3](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.2...2026.11.3) (2026-11-26)

### Changements

- 🐛 Chaque connexion est désormais comptée, même lorsque deux connexions au même compte ont lieu au même moment.

### Modifié

- 🏗️ Store the chosen organization per grant ([f955284](https://github.com/proconnect-gouv/proconnect-identite/commit/f955284fc749f53104f13848aa3d0efbc36f7c5a))
- ♻️ update the passkey counter inline and drop the authenticator update factory ([#2535](https://github.com/proconnect-gouv/proconnect-identite/issues/2535)) ([83f822e](https://github.com/proconnect-gouv/proconnect-identite/commit/83f822e5ff3f5b82071491b4baf16e36aab2cf81))
- ♻️ drop the pending organizations lookup factory ([#2420](https://github.com/proconnect-gouv/proconnect-identite/issues/2420)) ([3e728cb](https://github.com/proconnect-gouv/proconnect-identite/commit/3e728cb5acd3254e3fef5665f32ac57dd45e2291))
- ♻️ drop the organization SIRET lookup factory ([#2419](https://github.com/proconnect-gouv/proconnect-identite/issues/2419)) ([d60638e](https://github.com/proconnect-gouv/proconnect-identite/commit/d60638e523dfd4018aa7b33367001c9181bad961))
- ♻️ drop the pending moderation lookup factory ([#2417](https://github.com/proconnect-gouv/proconnect-identite/issues/2417)) ([678828a](https://github.com/proconnect-gouv/proconnect-identite/commit/678828a72299c2b41f421aa048981c9fd6b73ad3))
- ♻️ drop the reset-password token lookup factory ([#2416](https://github.com/proconnect-gouv/proconnect-identite/issues/2416)) ([34cded0](https://github.com/proconnect-gouv/proconnect-identite/commit/34cded02cb672ca85f29718379f2a7dd54175fc3))
- ♻️ drop the rejected moderation lookup factory ([#2418](https://github.com/proconnect-gouv/proconnect-identite/issues/2418)) ([8577ae3](https://github.com/proconnect-gouv/proconnect-identite/commit/8577ae3f1fe900d0a242e04d97755a7b4c96fc7d))
- ♻️ drop the email deliverability whitelist factory ([#2414](https://github.com/proconnect-gouv/proconnect-identite/issues/2414)) ([1b8f27b](https://github.com/proconnect-gouv/proconnect-identite/commit/1b8f27b1ebba511ae4fda064460e7f9d38d5fa88))
- ♻️ Replace custom CSS utilities with DSFR classes ([c8bdd8d](https://github.com/proconnect-gouv/proconnect-identite/commit/c8bdd8df17d79d9680504b021cb998b61c5a76b5))

### Corrigé

- 🐛 Send "Revenir au début" back to the right starting page ([#2524](https://github.com/proconnect-gouv/proconnect-identite/issues/2524)) ([7cb3099](https://github.com/proconnect-gouv/proconnect-identite/commit/7cb30997d9892873cb25b6625d6f74f924b76ac8))
- 🐛 Link recovery words verification page back to home ([#2523](https://github.com/proconnect-gouv/proconnect-identite/issues/2523)) ([f9c6d4f](https://github.com/proconnect-gouv/proconnect-identite/commit/f9c6d4f0cd390822050893d238dbc4664252f437))
- 🐛 count every sign-in, even when two happen at once ([#2532](https://github.com/proconnect-gouv/proconnect-identite/issues/2532)) ([5f6ccba](https://github.com/proconnect-gouv/proconnect-identite/commit/5f6ccba98bcaadaa622abf66c9945379f836d8f4))
- 🐛 include the crisp error reason in failed request errors ([#2442](https://github.com/proconnect-gouv/proconnect-identite/issues/2442)) ([2ac857c](https://github.com/proconnect-gouv/proconnect-identite/commit/2ac857cc546755575b2472c5082725fc3dc5abb2))

### Supprimé

- 🔥 leave domain.removed to the app that records it ([#2459](https://github.com/proconnect-gouv/proconnect-identite/issues/2459)) ([67f0314](https://github.com/proconnect-gouv/proconnect-identite/commit/67f0314b11fbea53509e453f1d7fd500ff276827))
- 🔥 Remove unused cypress-axe accessibility support ([#2548](https://github.com/proconnect-gouv/proconnect-identite/issues/2548)) ([85a1d4a](https://github.com/proconnect-gouv/proconnect-identite/commit/85a1d4a0af8d7f796f46308f8d01e4db5680a1cc))

### Dépendances

- ⬆️ Synchronisation du Grist contenant la liste des administrations ([e99f185](https://github.com/proconnect-gouv/proconnect-identite/commit/e99f18557009db9739646be66f9b1e0bde50489f))
- :arrow_up: Bump prettier-plugin-sql from 0.19.2 to 0.20.0 ([#2540](https://github.com/proconnect-gouv/proconnect-identite/issues/2540)) ([b3cf370](https://github.com/proconnect-gouv/proconnect-identite/commit/b3cf370d286758ba82ad2bca7baaef0d07681532))
- :arrow_up: Bump cypress-io/github-action from 7.4.9 to 7.4.10 ([#2539](https://github.com/proconnect-gouv/proconnect-identite/issues/2539)) ([f02ae4f](https://github.com/proconnect-gouv/proconnect-identite/commit/f02ae4f0ae05fd42dcce47ff8112088f0e6111fc))
- ⬆️ Bump prettier from 3.8.3 to 3.9.10 ([#2381](https://github.com/proconnect-gouv/proconnect-identite/issues/2381)) ([4c28b1f](https://github.com/proconnect-gouv/proconnect-identite/commit/4c28b1f021fae28515d1e07878f3cfc65bcfaf04))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2525](https://github.com/proconnect-gouv/proconnect-identite/issues/2525)) ([f0d7e30](https://github.com/proconnect-gouv/proconnect-identite/commit/f0d7e308dbd94fa6d729371d9806fd5915eb0c40))

### CI/CD

- 👷 Cover the grant expiry consequences in e2e ([3b69dff](https://github.com/proconnect-gouv/proconnect-identite/commit/3b69dffd6725dd7b38833bb193a0de1b5852b9a1))
- 👷 Add the consent skip and grant expiry e2e tests ([fb7bdce](https://github.com/proconnect-gouv/proconnect-identite/commit/fb7bdce27d9656e29ca594f0c72c72a24dcf57e1))

### Divers

- 💬 Replace "2FA" wording with "connexion renforcée" ([49771e5](https://github.com/proconnect-gouv/proconnect-identite/commit/49771e51189d4c07dde6df569271ed79c448ce1c))
- 🚨 Format the authorized-organization union type ([#2547](https://github.com/proconnect-gouv/proconnect-identite/issues/2547)) ([df35834](https://github.com/proconnect-gouv/proconnect-identite/commit/df358341a937d583f8e65116c9c2b140bd99d4fe))
- 🚸 Improve TOTP sign-in instructions ([5ced3dc](https://github.com/proconnect-gouv/proconnect-identite/commit/5ced3dce3f6fb3dbd8b90ba2d7c946af273e7c3f))
- 💬 Reword support links and recovery words emails ([#2515](https://github.com/proconnect-gouv/proconnect-identite/issues/2515)) ([11dda6d](https://github.com/proconnect-gouv/proconnect-identite/commit/11dda6d8144059c84dc152f044c0ecfbb39fee77))
- 🚸 Warn that recovering the account does not sign the user in ([d05e71d](https://github.com/proconnect-gouv/proconnect-identite/commit/d05e71deb55e397010c4f9976d81cccb7d80dcc8))

## [2026.11.2](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.1...2026.11.2) (2026-11-17)

### Changements

- 🐛 Le script d'import des domaines ajoute désormais les domaines encore inconnus d'une organisation au lieu de réinsérer ceux qu'elle connaît déjà.

### Modifié

- 🚚 Rename recovery words sign-in to recover account ([#2495](https://github.com/proconnect-gouv/proconnect-identite/issues/2495)) ([e2c9179](https://github.com/proconnect-gouv/proconnect-identite/commit/e2c917957b68dc986606b0f04b02220e93e1a638))

### Corrigé

- 🐛 Bring the user back to the recovery words incentive after 2FA ([b9dc332](https://github.com/proconnect-gouv/proconnect-identite/commit/b9dc3321a1e6126161fa34b6016231b607ebeaa4))
- 🐛 Fix mailto subjects encoding and translate them to French ([#2507](https://github.com/proconnect-gouv/proconnect-identite/issues/2507)) ([53f9248](https://github.com/proconnect-gouv/proconnect-identite/commit/53f9248489248a2c8a3862f50568fe3f7e792f87))
- 🐛 import a domain only when its organization does not know it yet ([#2503](https://github.com/proconnect-gouv/proconnect-identite/issues/2503)) ([36eb139](https://github.com/proconnect-gouv/proconnect-identite/commit/36eb1395bc53036880808fe1000e8d77f08764a4))

### Supprimé

- 🔥 Remove beta badge from recovery words ([#2516](https://github.com/proconnect-gouv/proconnect-identite/issues/2516)) ([d2df2ff](https://github.com/proconnect-gouv/proconnect-identite/commit/d2df2ff1503c9a1eb0993cbd66c1d5b0e72950fa))
- 🔥 Remove the dashboard recovery words setup routes ([f23944a](https://github.com/proconnect-gouv/proconnect-identite/commit/f23944adbe35e7efdd77370bfccd18deca24e8b9))

### Dépendances

- :arrow_up: Bump maildev/maildev ([#2270](https://github.com/proconnect-gouv/proconnect-identite/issues/2270)) ([c90ed58](https://github.com/proconnect-gouv/proconnect-identite/commit/c90ed58094d766956a0c9133eeb761a475febbd3))

## [2026.11.1](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.11.0...2026.11.1) (2026-11-16)

### Ajouté

- ✨ Add an email template to verify a device through the RIE ([eaf50e3](https://github.com/proconnect-gouv/proconnect-identite/commit/eaf50e34c413782e1a64ef8bb518d66b82669174))

### Dépendances

- :arrow_up: Bump @electric-sql/pglite to 0.5.16 ([#2494](https://github.com/proconnect-gouv/proconnect-identite/issues/2494)) ([1fa84a8](https://github.com/proconnect-gouv/proconnect-identite/commit/1fa84a8793bda98b248308f0c17eb31a4b05dce4))
- :arrow_up: Bump proconnect-gouv/release-action/version ([#2489](https://github.com/proconnect-gouv/proconnect-identite/issues/2489)) ([49b9b93](https://github.com/proconnect-gouv/proconnect-identite/commit/49b9b93344c84814409adad79295b5ecb867d6c5))
- :arrow_up: Bump proconnect-gouv/release-action/publish ([#2488](https://github.com/proconnect-gouv/proconnect-identite/issues/2488)) ([bee5224](https://github.com/proconnect-gouv/proconnect-identite/commit/bee52240452ea0d5fa584c856a45401b822a57da))

## [2026.11.0](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.17...2026.11.0) (2026-11-16)

### Changements

- ✨ Chaque déconnexion demandée par un service est enregistrée avec ses connexions, pour que la modération voie quand un utilisateur s'est déconnecté d'un service.
- 🐛 l'email confirmant que vous avez quitté une organisation affiche de nouveau un retour à la ligne au lieu du texte « <br/> »

### Ajouté

- ✨ Notify users by email when their recovery words are created or regenerated ([323d9ab](https://github.com/proconnect-gouv/proconnect-identite/commit/323d9ab460fcc7d0d55244fa4c39625e969c8bd4))
- ✨ Add recovery words to the anonymized database copy ([ccbcceb](https://github.com/proconnect-gouv/proconnect-identite/commit/ccbcceb2726715766391be6a8d820d7e8863f251))
- ✨ remove the members of a domain when it is refused ([#2453](https://github.com/proconnect-gouv/proconnect-identite/issues/2453)) ([918ab32](https://github.com/proconnect-gouv/proconnect-identite/commit/918ab32555b01df0363e8d531b6c6a4331ef0970))
- ✨ describe domain.removed in the runtime activity schemas ([#2451](https://github.com/proconnect-gouv/proconnect-identite/issues/2451)) ([0b133b6](https://github.com/proconnect-gouv/proconnect-identite/commit/0b133b61cbe46af2347fc1eb1eaee8302ebfb94c))
- ✨ journal every certification dirigeant attempt ([#2445](https://github.com/proconnect-gouv/proconnect-identite/issues/2445)) ([efdd64d](https://github.com/proconnect-gouv/proconnect-identite/commit/efdd64d8c342b586c76ac4e6717323d4486bf16d))
- ✨ Suggest generating recovery words after MFA setup and at each sign-in ([712aaa4](https://github.com/proconnect-gouv/proconnect-identite/commit/712aaa4e35642e05aaf81dfe84914ca66a861de1))
- ✨ record the sign-out a service asks for ([#2429](https://github.com/proconnect-gouv/proconnect-identite/issues/2429)) ([304e89d](https://github.com/proconnect-gouv/proconnect-identite/commit/304e89d2169c5a112af5d1465799151ebf9a871a))
- ✨ Send an email when an account is recovered with recovery words ([b479cc0](https://github.com/proconnect-gouv/proconnect-identite/commit/b479cc0826e4300dda66e2549e5acf24991d863d))
- ✨ Sign in with recovery words ([2bafaaf](https://github.com/proconnect-gouv/proconnect-identite/commit/2bafaafd3daa55f3508e63285896ffaeffc88d05))
- ✨ journal password changes through the runtime ([#2408](https://github.com/proconnect-gouv/proconnect-identite/issues/2408)) ([478e680](https://github.com/proconnect-gouv/proconnect-identite/commit/478e680e7f83f4c24f37e84f9134856dbaa753a2))
- ✨ journal profile changes through the runtime ([#2407](https://github.com/proconnect-gouv/proconnect-identite/issues/2407)) ([c801a10](https://github.com/proconnect-gouv/proconnect-identite/commit/c801a108fd71b38f179dd2e21f62fc440e56fee6))

### Modifié

- ♻️ type user timestamps as dates in the Drizzle schema ([#2474](https://github.com/proconnect-gouv/proconnect-identite/issues/2474)) ([b214548](https://github.com/proconnect-gouv/proconnect-identite/commit/b214548ebe9fbcf93cff73053502fcb3e2643ab5))
- 🚚 Rename the navigation guards file to `process.ts` ([35e3812](https://github.com/proconnect-gouv/proconnect-identite/commit/35e38120b78faca4dc54c1386f35af94f8351f32))
- ♻️ Merge duplicated TOTP configuration controllers ([a89c73d](https://github.com/proconnect-gouv/proconnect-identite/commit/a89c73d1b7ec0f9883762a14bde794867b46fb76))
- 🔧 Add a toggle for the recovery words incentive ([1cccf98](https://github.com/proconnect-gouv/proconnect-identite/commit/1cccf988c806049b651d22a7b3c8f8e1b081633e))

### Corrigé

- 🐛 Fix flaky email lookup in `verifyEmail` ([#2485](https://github.com/proconnect-gouv/proconnect-identite/issues/2485)) ([a76b20e](https://github.com/proconnect-gouv/proconnect-identite/commit/a76b20e7385ad2030ff873ecdff62f978f564872))
- 🐛 Keep recovery words section visible after MFA removal ([3d41c72](https://github.com/proconnect-gouv/proconnect-identite/commit/3d41c72fbeb4fc7e24cd855a2f7389cd53fc574a))
- 🐛 Require MFA before generating recovery words ([5e6bbf4](https://github.com/proconnect-gouv/proconnect-identite/commit/5e6bbf424644e95878f0489e1b60ddfb9aa691f1))
- 🐛 show a real line break in the quit organization email ([#2437](https://github.com/proconnect-gouv/proconnect-identite/issues/2437)) ([6a6cbaa](https://github.com/proconnect-gouv/proconnect-identite/commit/6a6cbaa79559059c39171c54d826fc3ac7d2537d))
- 🔒 Reset the session after sign-in with recovery words ([34910ec](https://github.com/proconnect-gouv/proconnect-identite/commit/34910ec86f373c64f6c529d6cc9b737571df52ad))
- 🔒 Harden sign-in with recovery words ([73e13d1](https://github.com/proconnect-gouv/proconnect-identite/commit/73e13d1157a517eb947dc7867454b27ffe51ebe9))

### Supprimé

- 🔥 drop the unused has_been_greeted column ([c1167a1](https://github.com/proconnect-gouv/proconnect-identite/commit/c1167a150b16060ca704059e98040414bbf7a009))

### Dépendances

- :arrow_up: Bump proconnect-gouv/proconnect-test-client ([#2487](https://github.com/proconnect-gouv/proconnect-identite/issues/2487)) ([254e8ae](https://github.com/proconnect-gouv/proconnect-identite/commit/254e8ae6788aceeb3aafea7800547c42ab155d94))
- :arrow_up: Bump proconnect-gouv/release-action/select-mode ([#2490](https://github.com/proconnect-gouv/proconnect-identite/issues/2490)) ([bf12a42](https://github.com/proconnect-gouv/proconnect-identite/commit/bf12a42844da9303550f21d39eb04b63c1b5036e))
- :arrow_up: Bump html-to-text from 9.0.5 to 10.0.1 ([#2491](https://github.com/proconnect-gouv/proconnect-identite/issues/2491)) ([5c58c45](https://github.com/proconnect-gouv/proconnect-identite/commit/5c58c450a770dda3df8a352ff99dc6c3802d2025))
- :arrow_up: Bump hono from 4.13.13 to 4.13.16 ([#2462](https://github.com/proconnect-gouv/proconnect-identite/issues/2462)) ([0b826fb](https://github.com/proconnect-gouv/proconnect-identite/commit/0b826fb50f2457703c661cb2e7f36abfc59fc4ce))
- :arrow_up: Bump @hono/node-server from 2.1.3 to 2.1.6 ([#2461](https://github.com/proconnect-gouv/proconnect-identite/issues/2461)) ([06272a2](https://github.com/proconnect-gouv/proconnect-identite/commit/06272a2b9a2fb1d78b116b534a704f3823daee8a))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2430](https://github.com/proconnect-gouv/proconnect-identite/issues/2430)) ([90c09db](https://github.com/proconnect-gouv/proconnect-identite/commit/90c09db080498402ed8a6827d7d6f01bcfff942d))
- :arrow_up: Bump cypress-io/github-action from 7.4.8 to 7.4.9 ([#2431](https://github.com/proconnect-gouv/proconnect-identite/issues/2431)) ([8c4159f](https://github.com/proconnect-gouv/proconnect-identite/commit/8c4159f51dbae8373bf91afa7f1cabd8fde566f2))
- :arrow_up: Bump rate-limiter-flexible from 9.1.1 to 11.2.3 ([#2433](https://github.com/proconnect-gouv/proconnect-identite/issues/2433)) ([57b26f2](https://github.com/proconnect-gouv/proconnect-identite/commit/57b26f2cb0a3138f7f9cc6d26a417b3d3dbf3288))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2427](https://github.com/proconnect-gouv/proconnect-identite/issues/2427)) ([df695a6](https://github.com/proconnect-gouv/proconnect-identite/commit/df695a6a705481e4a4c63076376a17474ce2662b))
- ⬆️ bump cypress-maildev to 3.0.0 and the maildev image to v3 ([#2425](https://github.com/proconnect-gouv/proconnect-identite/issues/2425)) ([52ca51b](https://github.com/proconnect-gouv/proconnect-identite/commit/52ca51b8b82f6212b6b35c58e4fe0417313ee244))

### Divers

- ✅ drop the compile-error checks from the runtime tests ([#2460](https://github.com/proconnect-gouv/proconnect-identite/issues/2460)) ([2ded44c](https://github.com/proconnect-gouv/proconnect-identite/commit/2ded44c101c495a6cd5655ea66ee0fff4983cb68))
- ✅ Add sign-in with passkey enrollment e2e test ([321e8de](https://github.com/proconnect-gouv/proconnect-identite/commit/321e8de29a2a508cf05e6a9994da4ad6e75ab20f))

## [2026.10.17](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.16...2026.10.17) (2026-10-30)

### Ajouté

- ✨ change a membership through the runtime ([#2391](https://github.com/proconnect-gouv/proconnect-identite/issues/2391)) ([c8d53f1](https://github.com/proconnect-gouv/proconnect-identite/commit/c8d53f17eeb1b0caff4b5e9031f7cee2b31dec1b))
- ✨ reset a user's MFA through the runtime ([#2392](https://github.com/proconnect-gouv/proconnect-identite/issues/2392)) ([3c541dd](https://github.com/proconnect-gouv/proconnect-identite/commit/3c541dd8fe07ef45e11339c3d07e796c9e2b9f41))
- ✨ open a moderation through the runtime ([#2390](https://github.com/proconnect-gouv/proconnect-identite/issues/2390)) ([03426c3](https://github.com/proconnect-gouv/proconnect-identite/commit/03426c325f3439e0ee9587a2088d51e62589fe04))
- ✨ delete an account through the runtime ([#2389](https://github.com/proconnect-gouv/proconnect-identite/issues/2389)) ([cc30f4f](https://github.com/proconnect-gouv/proconnect-identite/commit/cc30f4f98277b7833b7ca5949f5617916be3b2e2))
- ✨ link and unlink a FranceConnect identity through the runtime ([#2386](https://github.com/proconnect-gouv/proconnect-identite/issues/2386)) ([0791585](https://github.com/proconnect-gouv/proconnect-identite/commit/0791585ecd627035cb1a633dbc20956a08f58ad7))
- ✨ add a membership through the runtime ([#2387](https://github.com/proconnect-gouv/proconnect-identite/issues/2387)) ([e4b4789](https://github.com/proconnect-gouv/proconnect-identite/commit/e4b4789b5eb0ad01d9b4ce216fe81cce40a2c70b))
- ✨ remove a membership through the runtime ([#2384](https://github.com/proconnect-gouv/proconnect-identite/issues/2384)) ([27b202a](https://github.com/proconnect-gouv/proconnect-identite/commit/27b202a9a33f7143c9e62e4831e24341ce320749))
- ✨ turn connector method calls into spans ([#2383](https://github.com/proconnect-gouv/proconnect-identite/issues/2383)) ([2495921](https://github.com/proconnect-gouv/proconnect-identite/commit/24959215627c9160433d0cc29f442b64c8b10690))

### Modifié

- ♻️ migrate the organization suggestions to drizzle ([#2396](https://github.com/proconnect-gouv/proconnect-identite/issues/2396)) ([33604f3](https://github.com/proconnect-gouv/proconnect-identite/commit/33604f32fb4393ec60e413f0b7bace8e94ac22fc))
- ♻️ extract organization suggestions into a testable seam ([#2395](https://github.com/proconnect-gouv/proconnect-identite/issues/2395)) ([96dd535](https://github.com/proconnect-gouv/proconnect-identite/commit/96dd535f276003f0e04a2c7ae602aeb1075396e1))

### Dépendances

- :arrow_up: Bump proconnect-gouv/proconnect-test-client ([#2375](https://github.com/proconnect-gouv/proconnect-identite/issues/2375)) ([f459391](https://github.com/proconnect-gouv/proconnect-identite/commit/f459391d1d59c79d5b5ed0e00cff2b7c390c04f4))
- :arrow_up: Bump drizzle-kit from 0.31.10 to 0.31.11 ([#2376](https://github.com/proconnect-gouv/proconnect-identite/issues/2376)) ([eb84e90](https://github.com/proconnect-gouv/proconnect-identite/commit/eb84e90e7d208fd2c703f28732f7c6b47977e26e))
- :arrow_up: Bump jose from 6.2.12 to 6.2.13 ([#2379](https://github.com/proconnect-gouv/proconnect-identite/issues/2379)) ([a8bd1b7](https://github.com/proconnect-gouv/proconnect-identite/commit/a8bd1b715306cc8f3cfa2209c25a29d72ece13a8))
- :arrow_up: Bump cypress-io/github-action from 7.4.6 to 7.4.8 ([#2382](https://github.com/proconnect-gouv/proconnect-identite/issues/2382)) ([9a7f602](https://github.com/proconnect-gouv/proconnect-identite/commit/9a7f602444ee0da267083c4751a5dc8cba0f998d))
- :arrow_up: Bump pg and @types/pg ([#2380](https://github.com/proconnect-gouv/proconnect-identite/issues/2380)) ([17901df](https://github.com/proconnect-gouv/proconnect-identite/commit/17901dfec7861d5dd86f83edcb681b4f57f99dff))
- ⬇️ pin the Sentry SDK to the 10.x line the server supports ([#2374](https://github.com/proconnect-gouv/proconnect-identite/issues/2374)) ([bf4c9bb](https://github.com/proconnect-gouv/proconnect-identite/commit/bf4c9bb8f192308c52863dde29a85192bace226e))

### Divers

- ✅ share the runtime test setup and keep one test per outcome ([#2388](https://github.com/proconnect-gouv/proconnect-identite/issues/2388)) ([0063003](https://github.com/proconnect-gouv/proconnect-identite/commit/006300341b71cd5ca97279458c39cedd047dd178))

## [2026.10.16](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.15...2026.10.16) (2026-10-30)

### Changements

- ✨ enregistrer la demande d'autorisation dès la connexion de l'utilisateur pendant celle-ci, même si elle s'interrompt ensuite
- ✨ vérifier le domaine de l'adresse de contact officielle et rattacher les membres qui l'utilisent dans une seule transaction lorsqu'un utilisateur rejoint une organisation publique
- ✨ garder une trace de chaque vérification de domaine, avec qui l'a faite et quand, y compris lorsqu'un utilisateur rejoint une organisation grâce à l'adresse de contact officielle
- ✨ garder une trace de chaque membre rattaché automatiquement à son organisation lors de la vérification d'un domaine, et de la vérification qui l'a entraîné

### Ajouté

- ✨ journal each member a domain verification promotes ([#2370](https://github.com/proconnect-gouv/proconnect-identite/issues/2370)) ([d3dd8ca](https://github.com/proconnect-gouv/proconnect-identite/commit/d3dd8cada634db4d3ed9a08d3b6f0ff4000ea97c))
- ✨ journal each domain verification in activity_logs ([#2369](https://github.com/proconnect-gouv/proconnect-identite/issues/2369)) ([6971b21](https://github.com/proconnect-gouv/proconnect-identite/commit/6971b2172c4aeeb7a58f121e88d9d4548fbb87b3))
- ✨ verify an official contact domain at join in one transaction through identite.runtime ([#2365](https://github.com/proconnect-gouv/proconnect-identite/issues/2365)) ([e47d7dd](https://github.com/proconnect-gouv/proconnect-identite/commit/e47d7dd69c76c7b8c8dc8094c8ec4ac574278e75))
- ✨ record the authorization request at sign-in ([#2360](https://github.com/proconnect-gouv/proconnect-identite/issues/2360)) ([162a38c](https://github.com/proconnect-gouv/proconnect-identite/commit/162a38c74d367bb370ee6d1866a6df8015989a9e))

### Modifié

- ♻️ return organization lookup and certification outcomes instead of throwing ([#2362](https://github.com/proconnect-gouv/proconnect-identite/issues/2362)) ([da31f6d](https://github.com/proconnect-gouv/proconnect-identite/commit/da31f6d036c7569c0184962bb9bc6d14d12f04a1))

### Supprimé

- 🔥 remove the uncalled legacy domain-verification managers ([#2372](https://github.com/proconnect-gouv/proconnect-identite/issues/2372)) ([a31ca3e](https://github.com/proconnect-gouv/proconnect-identite/commit/a31ca3e90bcd2b874e754159d3597a720f7a62b0))

### Dépendances

- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2364](https://github.com/proconnect-gouv/proconnect-identite/issues/2364)) ([f3b80f8](https://github.com/proconnect-gouv/proconnect-identite/commit/f3b80f80b43550fda9e2014ea98f1a958ddd7126))
- :arrow_up: Bump systeminformation from 5.31.17 to 5.33.18 ([#2367](https://github.com/proconnect-gouv/proconnect-identite/issues/2367)) ([82f848e](https://github.com/proconnect-gouv/proconnect-identite/commit/82f848e22774a1b60488db166efd3d3962540543))
- :arrow_up: Bump @hono/node-server from 2.0.10 to 2.1.3 ([#2366](https://github.com/proconnect-gouv/proconnect-identite/issues/2366)) ([3bfb9e9](https://github.com/proconnect-gouv/proconnect-identite/commit/3bfb9e99b99311fa1b1f872b391420bf5bb702aa))

### Divers

- 🔊 write each tracked event as one OpenTelemetry-shaped log record ([#2353](https://github.com/proconnect-gouv/proconnect-identite/issues/2353)) ([2b6ef92](https://github.com/proconnect-gouv/proconnect-identite/commit/2b6ef9253b2764624593ca5398c6b03375f7d15f))

## [2026.10.15](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.14...2026.10.15) (2026-10-28)

### Changements

- 🔒 Les paramètres « code » et « state » d’une connexion (retour de FranceConnect, déconnexion) ne sont plus transmis à Sentry avec l’adresse des pages : une erreur pendant votre connexion n’y laisse plus de trace de ces valeurs à usage unique.

### Modifié

- 🔧 default Sentry to preview and keep every trace of a local run ([#2355](https://github.com/proconnect-gouv/proconnect-identite/issues/2355)) ([92450e3](https://github.com/proconnect-gouv/proconnect-identite/commit/92450e3f4725508fbba9fcc46de3c9d26b503b73))
- 🔧 tell deployed environments apart in Sentry with SENTRY_ENVIRONMENT ([#2352](https://github.com/proconnect-gouv/proconnect-identite/issues/2352)) ([82b4cab](https://github.com/proconnect-gouv/proconnect-identite/commit/82b4cabe64b933c42cc38957c6506926421f6a6f))

### Corrigé

- 🔒 keep OAuth code and state out of the URLs sent to Sentry ([#2356](https://github.com/proconnect-gouv/proconnect-identite/issues/2356)) ([9501d48](https://github.com/proconnect-gouv/proconnect-identite/commit/9501d48c27522bcadc0f5141b915213fbf791f42))

### Divers

- 🔊 write the request's trace_id on every log line ([#2358](https://github.com/proconnect-gouv/proconnect-identite/issues/2358)) ([4919a12](https://github.com/proconnect-gouv/proconnect-identite/commit/4919a1271eadce69df299915795e1971b8d54dcc))
- 🔊 keep the traces of requests answered with a redirect or a 401/403 ([#2359](https://github.com/proconnect-gouv/proconnect-identite/issues/2359)) ([0aef892](https://github.com/proconnect-gouv/proconnect-identite/commit/0aef892d5d543a5e035bfb9fecbabdc80880a49c))
- 🔊 name the FranceConnect logout callback without state apart from a mismatching one ([#2357](https://github.com/proconnect-gouv/proconnect-identite/issues/2357)) ([c1b7771](https://github.com/proconnect-gouv/proconnect-identite/commit/c1b77715ac144359397e71c9eeb0a8c3a686b5d6))

## [2026.10.14](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.13...2026.10.14) (2026-10-28)

### Changements

- ✨ Chaque demande de connexion d'un service n'est plus enregistrée qu'une fois, avec son aboutissement, pour que la modération distingue les connexions terminées des connexions interrompues.

### Ajouté

- ✨ record the interaction and the outcome of each connection ([#2345](https://github.com/proconnect-gouv/proconnect-identite/issues/2345)) ([434653c](https://github.com/proconnect-gouv/proconnect-identite/commit/434653cb36cc334edf2bdf81df47fe4904f4c6cc))

### CI/CD

- 👷 keep the Docker build's npm cache between runs, keyed on the lockfile ([#2349](https://github.com/proconnect-gouv/proconnect-identite/issues/2349)) ([ebe4622](https://github.com/proconnect-gouv/proconnect-identite/commit/ebe46229f88063feaceacfb6da0e00d01368cd7a))
- 👷 cache npm in the release workflow's unprivileged select-mode job ([#2350](https://github.com/proconnect-gouv/proconnect-identite/issues/2350)) ([dd3d01b](https://github.com/proconnect-gouv/proconnect-identite/commit/dd3d01bcf22076765e7b911360326e2177ff9433))

## [2026.10.13](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.12...2026.10.13) (2026-10-28)

### Changements

- 🐛 Après avoir quitté une certification dirigeant en cours, une nouvelle connexion à un service ne vous demande plus de vous identifier avec FranceConnect.
- 🐛 Lorsqu’un service accepte une connexion sans identité vérifiée, ProConnect ne vous envoie plus sur la page « Vérifier votre identité » pour vous identifier avec FranceConnect ; et lorsqu’un service exige une identité vérifiée avec FranceConnect, ProConnect vous propose désormais cette page au lieu d’afficher « Erreur access_denied ».
- 🔊 Lorsqu’un service vous envoie vous connecter, chaque page et chaque erreur de ce parcours (connexion, vérification d’identité, choix d’organisation, retour vers le service) porte désormais le même identifiant `oidc.interaction_cid` dans Sentry : quand vous signalez un problème, l’équipe support retrouve tout votre parcours d’un seul coup, au lieu de recouper les erreurs une à une à l’heure près.

### Corrigé

- 🐛 check if FranceConnect is needed at the session AAL, not only AAL 2 ([#2341](https://github.com/proconnect-gouv/proconnect-identite/issues/2341)) ([e2a55e5](https://github.com/proconnect-gouv/proconnect-identite/commit/e2a55e567156fefe4828b447ab6ab6297e5571fc))
- 🐛 stop asking for FranceConnect after an abandoned certification ([#2339](https://github.com/proconnect-gouv/proconnect-identite/issues/2339)) ([240763a](https://github.com/proconnect-gouv/proconnect-identite/commit/240763a5bbde4563f885e098eaf706208b80ec10))

### Divers

- 🔊 write each log as one JSON line ([#2344](https://github.com/proconnect-gouv/proconnect-identite/issues/2344)) ([7022df3](https://github.com/proconnect-gouv/proconnect-identite/commit/7022df318cef59312ed9248466c2706849d577f9))
- 🔊 tag every Sentry event of an authorization request with its interaction cid ([#2343](https://github.com/proconnect-gouv/proconnect-identite/issues/2343)) ([d789f49](https://github.com/proconnect-gouv/proconnect-identite/commit/d789f49dd444ecd2a4c5c1ae102288747ec6b469))

## [2026.10.12](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.11...2026.10.12) (2026-10-27)

### Changements

- 🐛 Valider deux fois de suite le code envoyé à l’adresse email officielle ne provoque plus d’erreur 500, et rouvrir une demande de rattachement supprimée entre-temps affiche « Information : aucune demande de rattachement n’est en cours. » au lieu d’un faux succès
- 🐛 Quand les données INSEE sont indisponibles, le formulaire de rattachement n’accuse plus votre SIRET d’être invalide : il affiche « Erreur : les données INSEE de l’organisation, nécessaires pour valider le rattachement, sont indisponibles pour le moment. Merci de réessayer ultérieurement. »

### Modifié

- ♻️ parse org page queries synchronously ([#2332](https://github.com/proconnect-gouv/proconnect-identite/issues/2332)) ([01c66c1](https://github.com/proconnect-gouv/proconnect-identite/commit/01c66c181028877dc0989982db678ae5e65f3276))

### Corrigé

- 🐛 stop calling a SIRET invalid when API Entreprise is down ([#2336](https://github.com/proconnect-gouv/proconnect-identite/issues/2336)) ([eebcb02](https://github.com/proconnect-gouv/proconnect-identite/commit/eebcb02e8ba968bae10d59876bd80f85ceb01e6a))
- 🐛 stop concurrent reopen and code checks from passing twice ([#2331](https://github.com/proconnect-gouv/proconnect-identite/issues/2331)) ([310f6ae](https://github.com/proconnect-gouv/proconnect-identite/commit/310f6ae565286c973b3c86fccafef8cfe7e8caa3))

### Divers

- 🔊 count stale tabs, token replays and passkey failures ([#2338](https://github.com/proconnect-gouv/proconnect-identite/issues/2338)) ([4bf17c5](https://github.com/proconnect-gouv/proconnect-identite/commit/4bf17c5c936e9077d6bf02ea5fc17a3aefcddd3c))
- 🔊 count external-directory fallbacks during join and certification ([#2337](https://github.com/proconnect-gouv/proconnect-identite/issues/2337)) ([7c406eb](https://github.com/proconnect-gouv/proconnect-identite/commit/7c406ebc4554a76ed0b7d209a1d3a609b0d19432))
- 🔊 count CSRF, rate-limit and OIDC rejections ([#2335](https://github.com/proconnect-gouv/proconnect-identite/issues/2335)) ([9cd6976](https://github.com/proconnect-gouv/proconnect-identite/commit/9cd6976432d7979c695be40501c268be17ea83f2))
- 🔊 log and count stale, missing and foreign requests ([#2334](https://github.com/proconnect-gouv/proconnect-identite/issues/2334)) ([0e116a9](https://github.com/proconnect-gouv/proconnect-identite/commit/0e116a9e0d4f1b5143f9424414cc849ec54e313b))

## [2026.10.11](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.10...2026.10.11) (2026-10-26)

### Changements

- 🐛 Ouvrir la page de changement de mot de passe sans jeton de réinitialisation redirige désormais vers « Mot de passe oublié » avec le message de lien invalide ou expiré, au lieu d'afficher une erreur 400
- 🔒 Le limiteur de requêtes par e-mail s'arrête désormais à l'erreur quand la session ne contient aucun e-mail, au lieu de laisser la requête continuer sans limitation
- 🐛 Recharger le retour de connexion FranceConnect, ou terminer la déconnexion FranceConnect depuis un autre onglet, ramène désormais à la page de départ avec le message « L'authentification FranceConnect a échoué. Veuillez réessayer. », au lieu d'afficher une erreur 400
- 🐛 Ouvrir une page de rattachement à une organisation (accès restreint, confirmation, rattachement en cours, demande refusée, certification impossible) sans ses paramètres redirige désormais vers « Rejoindre une organisation » avec un message expliquant le problème, au lieu d'afficher une erreur 400, et consulter la demande refusée d'un autre utilisateur affiche une erreur 403 au lieu d'une erreur 500
- 🐛 Un échec d'enregistrement de clé d'accès lors de la configuration de la connexion renforcée ramène désormais au choix de la méthode avec le message « Erreur : votre clé d’accès est invalide. », au lieu d'afficher une page non trouvée
- 🐛 Revenir sur la page de vérification de l'email officiel après avoir rejoint une organisation redirige désormais vers « Rejoindre une organisation » avec un message d'erreur, au lieu d'afficher une page non trouvée, et un code vide ou une adresse email officielle introuvable ramènent aussi vers un message d'erreur au lieu d'une erreur 400 ou 500
- 🐛 Annuler deux fois la même demande de rattachement ramène désormais à la page d’origine avec « Information : aucune demande de rattachement n’est en cours. » au lieu d'afficher une erreur 500, et annuler la demande d'un autre utilisateur affiche une erreur 403 au lieu d'une erreur 500
- 🐛 Quitter deux fois la même organisation, ou sélectionner une organisation que vous venez de quitter, affiche désormais « Information : vous ne faites pas partie de cette organisation. » au lieu d'une erreur 500
- 🚸 Un code composé uniquement d'espaces sur la page de vérification de l'email officiel est désormais refusé par le navigateur avant l'envoi, avec le format attendu, au lieu de recharger la page avec un message d'erreur
- 🐛 Deux annulations simultanées de la même demande de rattachement n’envoient plus deux emails d’annulation : la seconde affiche « Information : aucune demande de rattachement n’est en cours. » au lieu d’un succès
- ❎ Revenir sur la page de choix de l'adresse email officielle après avoir rejoint une organisation ramène désormais vers « Rejoindre une organisation » avec un message d'erreur au lieu d'afficher une page non trouvée, et une mairie sans adresse email officielle valide dans l'Annuaire Service Public affiche « nous n’avons pas trouvé d’adresse email officielle valide pour votre mairie » aussi sur la page de vérification du code, au lieu d'annoncer des données indisponibles

### Corrigé

- 🐛 send one cancellation email when a moderation is cancelled twice at once ([#2330](https://github.com/proconnect-gouv/proconnect-identite/issues/2330)) ([dbec561](https://github.com/proconnect-gouv/proconnect-identite/commit/dbec561f7274074295ac2612a74fd6a4d58bbbc3))
- 🐛 redirect after a double quit or a stale organization pick ([#2324](https://github.com/proconnect-gouv/proconnect-identite/issues/2324)) ([ea9f9f6](https://github.com/proconnect-gouv/proconnect-identite/commit/ea9f9f6d29a7e60a635741f902cda3e2d2b0d92c))
- 🐛 redirect when a cancelled moderation is gone ([#2323](https://github.com/proconnect-gouv/proconnect-identite/issues/2323)) ([3bf6f0a](https://github.com/proconnect-gouv/proconnect-identite/commit/3bf6f0a0e687f7e531ffee83c97ba2a6d3297834))
- 🐛 handle official contact verification errors with redirects ([#2322](https://github.com/proconnect-gouv/proconnect-identite/issues/2322)) ([f9ab0bb](https://github.com/proconnect-gouv/proconnect-identite/commit/f9ab0bba6163f23463d613563e6506195a5a4737))
- 🐛 fix passkey registration error redirect path ([#2321](https://github.com/proconnect-gouv/proconnect-identite/issues/2321)) ([e916cda](https://github.com/proconnect-gouv/proconnect-identite/commit/e916cdafa1becb2c2e9308852334b6001eda3d27))
- 🐛 redirect org pages opened without their query ([#2320](https://github.com/proconnect-gouv/proconnect-identite/issues/2320)) ([499411f](https://github.com/proconnect-gouv/proconnect-identite/commit/499411fb64172ddc3f3673e74db3ce46dc781b7d))
- 🐛 redirect franceconnect callbacks instead of erroring ([#2319](https://github.com/proconnect-gouv/proconnect-identite/issues/2319)) ([8b77657](https://github.com/proconnect-gouv/proconnect-identite/commit/8b77657583d270db106e0c8ce6edcb0bc26eb9c8))
- 🔒 stop email rate limiter after its no-email error ([#2318](https://github.com/proconnect-gouv/proconnect-identite/issues/2318)) ([48d37c4](https://github.com/proconnect-gouv/proconnect-identite/commit/48d37c4fe514622f9740551a7062241a9574bb58))
- 🐛 redirect change-password without reset token instead of erroring ([#2316](https://github.com/proconnect-gouv/proconnect-identite/issues/2316)) ([9f5640a](https://github.com/proconnect-gouv/proconnect-identite/commit/9f5640ad98aae3cfefe61fcb5fe058c2f56baf49))

### Divers

- ✅ test picking an organization just left ([#2329](https://github.com/proconnect-gouv/proconnect-identite/issues/2329)) ([5fe7c9f](https://github.com/proconnect-gouv/proconnect-identite/commit/5fe7c9fb071f5fa540dc126d2a8a981e80ee89ac))
- ✏️ restore no-break spaces in notification texts ([#2328](https://github.com/proconnect-gouv/proconnect-identite/issues/2328)) ([edd6df5](https://github.com/proconnect-gouv/proconnect-identite/commit/edd6df55e2af0057dc24eda22f5e316a593a260c))
- ❎ redirect the official contact pages instead of 404 or a wrong annuaire message ([#2327](https://github.com/proconnect-gouv/proconnect-identite/issues/2327)) ([cbed400](https://github.com/proconnect-gouv/proconnect-identite/commit/cbed4005e74f83ffe80a1f2ec2f101695f91ea6e))
- 🚸 refuse a blank official contact code in the browser ([#2326](https://github.com/proconnect-gouv/proconnect-identite/issues/2326)) ([d47de9c](https://github.com/proconnect-gouv/proconnect-identite/commit/d47de9c28328244f7e30a06af2449ed191a7bf7d))
- 🔊 log the missing reset token on the change password page ([#2325](https://github.com/proconnect-gouv/proconnect-identite/issues/2325)) ([9016a0f](https://github.com/proconnect-gouv/proconnect-identite/commit/9016a0fe759d4b86f4e6f9ee3316389e3c6512a9))

## [2026.10.10](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.9...2026.10.10) (2026-10-26)

### Changements

- 🐛 Lors du rattachement à une mairie qui a plusieurs adresses email officielles, l'absence de choix ou un choix inconnu ramène désormais à la question « À quelle adresse e-mail souhaitez-vous recevoir le code ? » au lieu d'afficher une erreur de l'annuaire

### Ajouté

- ✨ validate express session data with zod ([#2242](https://github.com/proconnect-gouv/proconnect-identite/issues/2242)) ([31652e6](https://github.com/proconnect-gouv/proconnect-identite/commit/31652e608dd645911f7cd5710fc5395c81bb8a5f))

### Corrigé

- 🐛 bundle domain lists into core build ([#2313](https://github.com/proconnect-gouv/proconnect-identite/issues/2313)) ([3209f59](https://github.com/proconnect-gouv/proconnect-identite/commit/3209f59646da2171eb8ddad48f8e1d75d996f5d4))
- 🐛 redirect replayed franceconnect logout callback instead of erroring ([#2314](https://github.com/proconnect-gouv/proconnect-identite/issues/2314)) ([65e2916](https://github.com/proconnect-gouv/proconnect-identite/commit/65e2916f48fb3ef5d107fda3f6f9c3880b8166b8))
- 🔒 limit github token permissions in workflows ([#2312](https://github.com/proconnect-gouv/proconnect-identite/issues/2312)) ([63d44d7](https://github.com/proconnect-gouv/proconnect-identite/commit/63d44d79ada7e52cd745b2004e2b79c1a3b0e228))
- 🐛 forbid authorization header on interaction routes ([#2310](https://github.com/proconnect-gouv/proconnect-identite/issues/2310)) ([a9a85ff](https://github.com/proconnect-gouv/proconnect-identite/commit/a9a85ffbcb4ccf4a45d17c547082a22f9be55abe))
- 🐛 ask again which mairie email to use when the choice is skipped or unknown ([#2252](https://github.com/proconnect-gouv/proconnect-identite/issues/2252)) ([0a009f3](https://github.com/proconnect-gouv/proconnect-identite/commit/0a009f33b8c6751943b9c937f1331655400c4a27))
- 🐛 count franceconnect cancellations instead of reporting them as errors ([#2306](https://github.com/proconnect-gouv/proconnect-identite/issues/2306)) ([b2717c0](https://github.com/proconnect-gouv/proconnect-identite/commit/b2717c0be73a88b4495eceddceccf8aca15c2be6))

### Dépendances

- ⬆️ bump postgres to 18.6 ([#2308](https://github.com/proconnect-gouv/proconnect-identite/issues/2308)) ([51244d7](https://github.com/proconnect-gouv/proconnect-identite/commit/51244d74e47f0546aa827ac0b4e1a40284bace62))
- ⬆️ replace ioredis with node-redis for connect-redis 10 ([#2071](https://github.com/proconnect-gouv/proconnect-identite/issues/2071)) ([adaa07b](https://github.com/proconnect-gouv/proconnect-identite/commit/adaa07bbf2bd77967c463ad3c7189c0fa7bceb2f))

## [2026.10.9](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.8...2026.10.9) (2026-10-26)

### Ajouté

- ✨ Add a script to run all e2e test cases sequentially ([#2293](https://github.com/proconnect-gouv/proconnect-identite/issues/2293)) ([d0fcb24](https://github.com/proconnect-gouv/proconnect-identite/commit/d0fcb24833391ce51ceba98873c74f007e79000b))

### Dépendances

- ⬆️ bump postgres image to 17.11 ([#2305](https://github.com/proconnect-gouv/proconnect-identite/issues/2305)) ([f6f55f3](https://github.com/proconnect-gouv/proconnect-identite/commit/f6f55f31fe60d6d166ea5d8384398b25379fac6c))
- ⬆️ Bump the sentry group across 1 directory with 2 updates ([#2256](https://github.com/proconnect-gouv/proconnect-identite/issues/2256)) ([cd045b1](https://github.com/proconnect-gouv/proconnect-identite/commit/cd045b16f02caac6b4098361de51e90ddf7125d4))
- :arrow_up: Bump ejs from 5.0.1 to 7.0.2 ([#2301](https://github.com/proconnect-gouv/proconnect-identite/issues/2301)) ([dbc9126](https://github.com/proconnect-gouv/proconnect-identite/commit/dbc91269189e638e7e7baba28dae7f3b41ffcdda))
- :arrow_up: Bump hono from 4.13.11 to 4.13.13 ([#2300](https://github.com/proconnect-gouv/proconnect-identite/issues/2300)) ([b0b327c](https://github.com/proconnect-gouv/proconnect-identite/commit/b0b327c7f8482974166e88822396e63ea33b7c1a))
- :arrow_up: Bump csv from 6.6.3 to 6.6.4 ([#2302](https://github.com/proconnect-gouv/proconnect-identite/issues/2302)) ([07a3516](https://github.com/proconnect-gouv/proconnect-identite/commit/07a3516ca0bd89cdd4b35b58253de53588d876d8))
- :arrow_up: Bump body-parser from 2.3.0 to 2.4.0 ([#2303](https://github.com/proconnect-gouv/proconnect-identite/issues/2303)) ([8cf01d3](https://github.com/proconnect-gouv/proconnect-identite/commit/8cf01d34906f22adc3a948d43bc7195bb24c069f))
- :arrow_up: Bump undici from 7.30.0 to 7.30.1 ([#2304](https://github.com/proconnect-gouv/proconnect-identite/issues/2304)) ([65c4fe8](https://github.com/proconnect-gouv/proconnect-identite/commit/65c4fe8ee419e844b926ba4921c319b9c6344b05))
- :arrow_up: Bump nock from 14.0.11 to 15.0.2 ([#2294](https://github.com/proconnect-gouv/proconnect-identite/issues/2294)) ([6c27553](https://github.com/proconnect-gouv/proconnect-identite/commit/6c275536cbee19d3a13dee615b349c7533315f87))
- :arrow_up: Bump zod from 4.3.6 to 4.6.7 ([#2295](https://github.com/proconnect-gouv/proconnect-identite/issues/2295)) ([6e69c2b](https://github.com/proconnect-gouv/proconnect-identite/commit/6e69c2b44f02d1eaed378a845395d62b05ac0d0c))
- :arrow_up: Bump nodemailer from 10.0.15 to 10.1.7 ([#2298](https://github.com/proconnect-gouv/proconnect-identite/issues/2298)) ([0464da2](https://github.com/proconnect-gouv/proconnect-identite/commit/0464da2dae41378d4839cd0f484c997373a822ae))
- :arrow_up: Bump proconnect-gouv/proconnect-test-client ([#2297](https://github.com/proconnect-gouv/proconnect-identite/issues/2297)) ([596fc07](https://github.com/proconnect-gouv/proconnect-identite/commit/596fc0786b5567fcc2a75cb80393715d7c2abe61))

### CI/CD

- 👷 Add non-regression tests for per-SP organization selection ([#2292](https://github.com/proconnect-gouv/proconnect-identite/issues/2292)) ([a8c2df4](https://github.com/proconnect-gouv/proconnect-identite/commit/a8c2df48a38aba3e600b8ab78544daadbdbe7933))

### Divers

- Revert "💄 Warn users about the hosting provider security maintenance" ([#2284](https://github.com/proconnect-gouv/proconnect-identite/issues/2284)) ([8d64266](https://github.com/proconnect-gouv/proconnect-identite/commit/8d6426657b22f2a05b43fbf3c9e342c1b2878a9c))

## [2026.10.8](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.7...2026.10.8) (2026-10-23)

### Corrigé

- 🐛 Bind the selected organization to the session and the client ([e750b01](https://github.com/proconnect-gouv/proconnect-identite/commit/e750b01953bf3d848dee5a3ca1929958731db112))
- 🔒 Self-host the Matomo Tag Manager container ([7383e19](https://github.com/proconnect-gouv/proconnect-identite/commit/7383e19f17ef59104cd6e6ad97ab228afd74a0e5))
- 🐛 Answer 500 when a testing route fails ([252c2a6](https://github.com/proconnect-gouv/proconnect-identite/commit/252c2a645248400e79a3d92ca01b1432bd86c33e))
- 🐛 Restrict testing fixture reads to known ids ([0836b82](https://github.com/proconnect-gouv/proconnect-identite/commit/0836b825456145f795f294e3f7409434300ec026))

### Dépendances

- :arrow_up: Bump vite from 7.3.2 to 7.3.7 ([525b8be](https://github.com/proconnect-gouv/proconnect-identite/commit/525b8be2389f8c44616001eae3ffe3ba341bcbbd))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([adc6960](https://github.com/proconnect-gouv/proconnect-identite/commit/adc6960974e2018631a462e9296d4b7e53705cd1))
- :arrow_up: Bump launch-editor from 2.14.1 to 2.14.2 ([10a6c2c](https://github.com/proconnect-gouv/proconnect-identite/commit/10a6c2cd44908faca47d478f21124d1c92af1a8d))

## [2026.10.7](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.6...2026.10.7) (2026-10-21)

### Changements

- ✨ Régénérer et vérifier ses mots de secours depuis la page « Compte et connexion » ; après une régénération, les anciens mots ne fonctionnent plus

### Ajouté

- ✨ Create section & page recovery code ([#2172](https://github.com/proconnect-gouv/proconnect-identite/issues/2172)) ([679aa8a](https://github.com/proconnect-gouv/proconnect-identite/commit/679aa8a857070ae1e361142f1279a130e4c8f222))

### Modifié

- 💄 Warn users about the hosting provider security maintenance ([020f07f](https://github.com/proconnect-gouv/proconnect-identite/commit/020f07f435956786891606577495a91248c1cd2f))
- ♻️ Restore the `processPendingCertificationDirigeantGuard` name ([7dacd97](https://github.com/proconnect-gouv/proconnect-identite/commit/7dacd97fe915470791999c1b54dbf5ca4065d37c))
- 🔧 sign bot pull request commits ([#2268](https://github.com/proconnect-gouv/proconnect-identite/issues/2268)) ([5956df6](https://github.com/proconnect-gouv/proconnect-identite/commit/5956df63ca9a7e9b4ea24908a49b77be89d2d57f))

### Dépendances

- :arrow_up: Bump follow-redirects from 1.16.0 to 1.16.1 ([#2277](https://github.com/proconnect-gouv/proconnect-identite/issues/2277)) ([90dfd77](https://github.com/proconnect-gouv/proconnect-identite/commit/90dfd771d821d3112bca22426735f5e6d98c512a))
- :arrow_up: Bump hono from 4.13.7 to 4.13.11 ([#2278](https://github.com/proconnect-gouv/proconnect-identite/issues/2278)) ([156b3ef](https://github.com/proconnect-gouv/proconnect-identite/commit/156b3efc3fb899fc5087f62bfade435beae579cf))
- :arrow_up: Bump moment-timezone from 0.6.3 to 0.6.5 ([#2271](https://github.com/proconnect-gouv/proconnect-identite/issues/2271)) ([a923d8b](https://github.com/proconnect-gouv/proconnect-identite/commit/a923d8b3cb683fdda8d2534889db32664f32e39b))
- :arrow_up: Bump helmet from 8.1.0 to 8.3.0 ([#2272](https://github.com/proconnect-gouv/proconnect-identite/issues/2272)) ([731293c](https://github.com/proconnect-gouv/proconnect-identite/commit/731293c40c36a81ab78406e71dd4a5c6192af85a))
- :arrow_up: Bump openid-client from 6.8.2 to 6.8.8 ([#2273](https://github.com/proconnect-gouv/proconnect-identite/issues/2273)) ([48afb32](https://github.com/proconnect-gouv/proconnect-identite/commit/48afb32ffc854877380d256a84e35723618002e5))
- ⬆️ Synchronisation du Grist contenant la liste des administrations ([#2264](https://github.com/proconnect-gouv/proconnect-identite/issues/2264)) ([9cf1e2a](https://github.com/proconnect-gouv/proconnect-identite/commit/9cf1e2a369907ac811b005c5e0d20f5681368ec3))

### Divers

- ✅ run every forced 2fa e2e case ([f9b96f6](https://github.com/proconnect-gouv/proconnect-identite/commit/f9b96f69e57a620cac2d839b0309859bdf6a561a))
- 💬 Remove offensive and sensitive words from diceware word list ([a8fb327](https://github.com/proconnect-gouv/proconnect-identite/commit/a8fb327ad6de45523438cf1a6420e1ca2055a16b))

## [2026.10.6](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.5...2026.10.6) (2026-10-12)

### Changements

- ✨ Un email de confirmation est envoyé après la réinitialisation du mot de passe, pour signaler une réinitialisation que l'utilisateur n'a pas faite
- ✨ Un email de confirmation est envoyé quand un utilisateur quitte une organisation, pour signaler un départ qu'il n'a pas fait

### Ajouté

- ✨ send confirmation email on password reset ([#2134](https://github.com/proconnect-gouv/proconnect-identite/issues/2134)) ([d6c3b4d](https://github.com/proconnect-gouv/proconnect-identite/commit/d6c3b4d9e312d11025754448a0ba27c552d4f005))
- ✨ send confirmation email when a user quits an organization ([#2135](https://github.com/proconnect-gouv/proconnect-identite/issues/2135)) ([ff19302](https://github.com/proconnect-gouv/proconnect-identite/commit/ff19302166915dce3f08ce4f969e2d147daf0e1b))

### Modifié

- 🔧 tag sentry release with app version ([#2262](https://github.com/proconnect-gouv/proconnect-identite/issues/2262)) ([62c7b5d](https://github.com/proconnect-gouv/proconnect-identite/commit/62c7b5d745ea51ffeb1aaa5b2c9ee0025d7600b5))

### Corrigé

- 🐛 drop non-workspace root package from changesets ([#2259](https://github.com/proconnect-gouv/proconnect-identite/issues/2259)) ([d6194a0](https://github.com/proconnect-gouv/proconnect-identite/commit/d6194a06c2fa81aa93fd4f078eb90cc20a8df708))

### Dépendances

- :arrow_up: bump cypress-io/github-action from 7.4.5 to 7.4.6 ([#2239](https://github.com/proconnect-gouv/proconnect-identite/issues/2239)) ([df6fa28](https://github.com/proconnect-gouv/proconnect-identite/commit/df6fa282f40447b30a1d54af1cd7142405b57cfc))
- :arrow_up: bump nodemailer from 10.0.9 to 10.0.15 ([#2258](https://github.com/proconnect-gouv/proconnect-identite/issues/2258)) ([1a32fb6](https://github.com/proconnect-gouv/proconnect-identite/commit/1a32fb65212e9d24d4fc4e93f45d4cd1512cf230))
- :arrow_up: bump @types/express-session from 1.18.2 to 1.19.0 ([#2257](https://github.com/proconnect-gouv/proconnect-identite/issues/2257)) ([64c17fe](https://github.com/proconnect-gouv/proconnect-identite/commit/64c17fe2cb732e14e24a7f4a56e5ea5833e913d4))
- ⬆️ bump cypress-maildev to 2.0.0, keep the maildev image on v2 ([#2254](https://github.com/proconnect-gouv/proconnect-identite/issues/2254)) ([c71a068](https://github.com/proconnect-gouv/proconnect-identite/commit/c71a06814972646c04e66e618844ad9756cda0fc))

### Divers

- chore(deps-dev): bump postcss-selector-parser from 7.1.1 to 7.1.6 ([#2225](https://github.com/proconnect-gouv/proconnect-identite/issues/2225)) ([e9492f9](https://github.com/proconnect-gouv/proconnect-identite/commit/e9492f90e7a0a819b7a5df5911f86dec52273459))
- chore(deps-dev): bump joi from 18.2.8 to 18.2.9 ([#2226](https://github.com/proconnect-gouv/proconnect-identite/issues/2226)) ([542d212](https://github.com/proconnect-gouv/proconnect-identite/commit/542d212d6dc9d149e2b354d16b27cff900c86a58))
- chore(deps): bump source-map-js from 1.2.1 to 1.2.2 ([#2224](https://github.com/proconnect-gouv/proconnect-identite/issues/2224)) ([f3fb7e6](https://github.com/proconnect-gouv/proconnect-identite/commit/f3fb7e6a375cd8c4f1a7f878eb72268fac5b93fe))

## [2026.10.5](https://github.com/proconnect-gouv/proconnect-identite/compare/2026.10.4...2026.10.5) (2026-10-12)

### Modifié

- ♻️ Split navigation guard internals into separate files ([#2250](https://github.com/proconnect-gouv/proconnect-identite/issues/2250)) ([880db16](https://github.com/proconnect-gouv/proconnect-identite/commit/880db161477bfbf3c3172c0b75d11e0cb414ca94))
- ♻️ Refactor duplicated guard logic ([#2236](https://github.com/proconnect-gouv/proconnect-identite/issues/2236)) ([1618dd5](https://github.com/proconnect-gouv/proconnect-identite/commit/1618dd57f99ee02eec603bbe120904a269cd6c30))
- ♻️ Let navigation guard redirects handle referrers ([#2241](https://github.com/proconnect-gouv/proconnect-identite/issues/2241)) ([9ad4d90](https://github.com/proconnect-gouv/proconnect-identite/commit/9ad4d9026cd1d9c1bffcbbfc9ece68c642ebaa73))
- 🔧 prefix dependabot commits with gitmoji ([#2238](https://github.com/proconnect-gouv/proconnect-identite/issues/2238)) ([a6afe4d](https://github.com/proconnect-gouv/proconnect-identite/commit/a6afe4d74ab0f466ffff58620bbf28cd0581f91a))
- ♻️ release through proconnect-gouv/release-action ([#2232](https://github.com/proconnect-gouv/proconnect-identite/issues/2232)) ([d0ff665](https://github.com/proconnect-gouv/proconnect-identite/commit/d0ff6655cc29528b1b852b7309fe5a26dff5d046))

### Corrigé

- 🐛 Fix free email domain detection ([#2246](https://github.com/proconnect-gouv/proconnect-identite/issues/2246)) ([d7a9f69](https://github.com/proconnect-gouv/proconnect-identite/commit/d7a9f69111ae9fe6b9c99a38e64258acc0663686))

### Supprimé

- 🔥 delete dead additionalWhereClause/additionalParams from getUsersByOrganization ([#2154](https://github.com/proconnect-gouv/proconnect-identite/issues/2154)) ([6894647](https://github.com/proconnect-gouv/proconnect-identite/commit/6894647574f1482cf9a7064dc5188d09cf9ded2a))

### Divers

- chore(deps): bump peter-evans/create-pull-request from 7 to 8 ([#1638](https://github.com/proconnect-gouv/proconnect-identite/issues/1638)) ([6f03762](https://github.com/proconnect-gouv/proconnect-identite/commit/6f03762f9de1a6197bcd8e764a7622d4769dfa6c))
