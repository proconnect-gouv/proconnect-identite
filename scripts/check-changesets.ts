// Check that every package changed since the given ref is covered by a changeset.
//
// `changeset status` only checks that at least one changeset exists when packages
// changed: this script also checks that each changed package is listed in one.
// An empty changeset (`npx changeset --empty`) explicitly opts the whole branch out.
//
// The imported packages are not declared in package.json: they are dependencies of
// @changesets/cli, so they are always installed alongside it.
//
// Usage: npx tsx scripts/check-changesets.ts [ref]   (default ref: origin/main)

import { readConfig } from "@changesets/config";
import { getChangedPackagesSinceRef } from "@changesets/git";
import { readChangesets } from "@changesets/read";
import { shouldSkipPackage } from "@changesets/should-skip-package";
import { getPackages } from "@manypkg/get-packages";

const ref = process.argv[2] ?? "origin/main";

const packages = await getPackages(process.cwd());
const { rootDir } = packages;
const { config, errors } = await readConfig(rootDir, packages);
if (!config) {
  console.error(`❌ Invalid changesets config:\n${errors.join("\n")}`);
  process.exit(1);
}

const changedPackageNames = (
  await getChangedPackagesSinceRef({
    cwd: rootDir,
    ref,
    changedFilePatterns: config.changedFilePatterns,
  })
)
  .filter(
    (pkg) =>
      !shouldSkipPackage(pkg, {
        ignore: config.ignore,
        allowPrivatePackages: config.privatePackages.version,
      }),
  )
  .map((pkg) => pkg.packageJson.name)
  .sort();

if (changedPackageNames.length === 0) {
  console.log(`✅ No package changed since ${ref}.`);
  process.exit(0);
}

const changesets = await readChangesets(rootDir, ref);

if (changesets.some(({ releases }) => releases.length === 0)) {
  console.log(
    `✅ An empty changeset opts this branch out of releasing: ${changedPackageNames.join(", ")}.`,
  );
  process.exit(0);
}

const coveredPackageNames = new Set(
  changesets.flatMap(({ releases }) => releases.map(({ name }) => name)),
);
const uncoveredPackageNames = changedPackageNames.filter(
  (name) => !coveredPackageNames.has(name),
);

if (uncoveredPackageNames.length > 0) {
  console.error(
    [
      `❌ These packages changed since ${ref} but are not covered by any changeset:`,
      ...uncoveredPackageNames.map((name) => `  - ${name}`),
      "",
      "Run `npx changeset` to describe the change and commit the generated file.",
      "If the change does not need a release, run `npx changeset --empty` instead.",
    ].join("\n"),
  );
  process.exit(1);
}

console.log(
  `✅ All changed packages are covered by a changeset: ${changedPackageNames.join(", ")}.`,
);
