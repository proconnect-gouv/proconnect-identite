# Déploiement

Ce document décrit comment une modification arrive en production, depuis la pull request jusqu'à la branche déployée. Il s'appuie sur les dernières mises en production (par exemple [`🔖 release 2026.12.11`](https://github.com/proconnect-gouv/proconnect-identite/pull/2704)).

## Vue d'ensemble

```
PR fonctionnelle ──merge──▶ main ──▶ 📝 PR « 🔖 release <version> » (release-it/next)
                                                  │
                                                merge
                                                  ▼
                              main ──▶ 🚀 tag <version> + GitHub release + branche release/<version>
                                                  │
                                                  ▼
                                   déploiement de release/<version> sur les environnements
```

Tout est piloté par le workflow [`🚢 Release ProConnect Identité app`](.github/workflows/release-app.yml), qui utilise [`proconnect-gouv/release-action`](https://github.com/proconnect-gouv/release-action). Il tourne à chaque push sur `main`. On peut aussi le lancer à la main depuis l'onglet Actions (`workflow_dispatch`).

Les versions suivent le CalVer `aaaa.m.n` : année, mois, puis un compteur qui repart à 0 chaque mois (`2026.12.10`, `2026.12.11`…).

> Les packages npm (`packages/*`) ont leur propre cycle, avec changesets et le workflow [`release-packages.yml`](.github/workflows/release-packages.yml). Voir la section [Packages](README.md#packages) du README.

## 1. Préparer la pull request fonctionnelle

Pour chaque changement visible par les utilisateurs, ajoute dans ta PR un fichier Markdown sans frontmatter dans `.release-it-changeset/`. Il contient une seule phrase en français, qui commence par un gitmoji :

```bash
echo "✨ Les utilisateurices ayant configuré un code à usage unique sont invité·es à ajouter une clé d'accès" \
  > .release-it-changeset/$(date +%s)-add-2fa-suggestion.md
```

Ces phrases apparaissent sous « Changements » dans le `CHANGELOG.md` et dans les notes de release. Les autres commits y figurent aussi, regroupés par gitmoji (« Ajouté », « Corrigé », « Documentation »…). C'est pour cela que le titre des commits doit commencer par un gitmoji.

Si on a oublié le changeset, on peut l'ajouter dans une petite PR dédiée avant de merger la release, comme dans [#2705](https://github.com/proconnect-gouv/proconnect-identite/pull/2705).

Si la PR contient une migration de base de données, voir [migrations.md](migrations.md).

## 2. Merger sur `main`

À chaque merge sur `main`, le job `🔎 Select mode` choisit ce que fait le workflow d'après l'état du dépôt :

| Mode      | Condition                                                                 | Effet                    |
| --------- | ------------------------------------------------------------------------- | ------------------------ |
| `version` | Des commits autres que des commits de release depuis le dernier tag       | Job `📝 Open release PR` |
| `publish` | La version de `package.json` n'a pas encore de tag (PR de release mergée) | Job `🚀 Publish`         |
| `none`    | Seulement des commits `🔖` depuis le dernier tag                          | Rien                     |

En mode `version`, l'action ouvre ou met à jour la PR **`🔖 release <version>`** depuis la branche `release-it/next`. Cette PR :

- incrémente la version dans `package.json` et `package-lock.json` ;
- ajoute en tête du `CHANGELOG.md` la section de la nouvelle version ;
- supprime les fichiers de `.release-it-changeset/` qu'elle a consommés.

Il n'y a qu'une PR de release ouverte à la fois : chaque nouveau merge sur `main` la met à jour.

## 3. Merger la PR de release

Quand on veut livrer :

1. Ouvrir la PR `🔖 release <version>` et relire le `CHANGELOG.md` : les phrases de « Changements » sont lues par les utilisateurs, elles doivent être claires et en français.
2. Vérifier que la CI est verte.
3. Merger la PR. Ne pas modifier la version à la main.

Le push sur `main` relance le workflow. `🔎 Select mode` passe en mode `publish`, `📝 Open release PR` est sauté et `🚀 Publish` :

1. crée et pousse le tag `<version>` (ex. `2026.12.11`) ;
2. crée et pousse la branche **`release/<version>`** (hook `after:git:release` dans `package.json`) ;
3. crée la [GitHub release](https://github.com/proconnect-gouv/proconnect-identite/releases), avec la section du `CHANGELOG.md` comme notes, et commente les PR et issues concernées.

Le run prend moins d'une minute. Exemple : [run 51066663111](https://github.com/proconnect-gouv/proconnect-identite/actions/runs/51066663111) pour `2026.12.11`.

Pour vérifier :

```bash
gh release view <version>
git ls-remote --heads origin "release/<version>"
```

## 4. Déployer

Les environnements se déploient depuis la branche `release/<version>` créée à l'étape précédente.

Au build, `npm run build` exécute aussi `build:db:migrate` : **les migrations de base de données sont appliquées pendant le déploiement**. Une migration doit donc rester compatible avec la version précédente de l'application, qui peut encore tourner pendant le déploiement.

<!-- TODO : décrire la procédure de déploiement sur chaque environnement (sandbox, preprod, production) : qui la déclenche, depuis quel outil, et comment vérifier le déploiement. -->

## Cas particuliers

### La PR de release n'apparaît pas

- Vérifier dans l'onglet Actions que le workflow a tourné sur le dernier commit de `main` et a choisi le mode `version`.
- Le mode `none` est normal si seuls des commits `🔖` ont été mergés depuis le dernier tag.
- Le workflow peut être relancé à la main (`Run workflow` sur `main`).

### Le job `🚀 Publish` a échoué

Regarder dans les logs du job quelle étape a échoué.

- Si le tag n'a pas été poussé, `🔎 Select mode` repassera en mode `publish` au prochain lancement : corriger la cause (droits, réseau…), puis relancer le workflow sur `main`.
- Si le tag existe déjà, relancer le workflow ne refera rien (mode `none`). Créer à la main ce qui manque : la branche (`git push origin <version>:refs/heads/release/<version>`) ou la release (`gh release create <version> --notes-file …`).
