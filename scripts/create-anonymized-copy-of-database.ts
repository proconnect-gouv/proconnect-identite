//
// Copies the database to the Metabase database, without the personal data.
// psql and pg_dump do all the work: only the list of moderators goes through Node.
//

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

//

const { APP, SCALINGO_POSTGRESQL_URL = "", METABASE_DB_URL = "" } = process.env;
const SRC_DB_URL = SCALINGO_POSTGRESQL_URL;
const DEST_DB_URL = METABASE_DB_URL;

// These functions return SQL: the values are anonymized by Postgres.

function masked(column: string) {
  return `'**********' as ${column}`;
}

// marie.dupont@example.com => anonymous@example.com
function anonymizedEmail(column: string) {
  return `'anonymous@' || substring(${column} from '@(.*)$') as ${column}`;
}

//

const tables = [
  {
    name: "users",
    select: `
      SELECT
        id,
        ${anonymizedEmail("email")},
        ${masked("encrypted_password")},
        ${masked("reset_password_token")},
        reset_password_sent_at,
        sign_in_count,
        last_sign_in_at,
        created_at,
        updated_at,
        email_verified,
        ${masked("verify_email_token")},
        verify_email_sent_at,
        'anonymous' as given_name,
        'anonymous' as family_name,
        ${masked("phone_number")},
        ${masked("job")},
        ${masked("magic_link_token")},
        magic_link_sent_at,
        email_verified_at,
        ${masked("current_challenge")},
        needs_inclusionconnect_welcome_page,
        needs_inclusionconnect_onboarding_help,
        ${masked("encrypted_totp_key")},
        totp_key_verified_at,
        force_2fa
      FROM users`,
    createIndex: "ALTER TABLE tmp_users ADD PRIMARY KEY (id)",
  },
  {
    name: "organizations",
    select: `
      SELECT
        id,
        siret,
        created_at,
        updated_at,
        cached_libelle,
        cached_nom_complet,
        cached_enseigne,
        cached_tranche_effectifs,
        cached_tranche_effectifs_unite_legale,
        cached_libelle_tranche_effectif,
        cached_etat_administratif,
        cached_est_active,
        cached_statut_diffusion,
        cached_est_diffusible,
        cached_adresse,
        cached_code_postal,
        cached_activite_principale,
        cached_libelle_activite_principale,
        cached_categorie_juridique,
        cached_libelle_categorie_juridique,
        organization_info_fetched_at,
        cached_code_officiel_geographique
      FROM organizations`,
    createIndex: "ALTER TABLE tmp_organizations ADD PRIMARY KEY (id)",
  },
  {
    name: "email_domains",
    select: `
      SELECT
        id,
        organization_id,
        domain,
        verification_type,
        can_be_suggested,
        verified_at,
        created_at,
        updated_at
      FROM email_domains`,
    createIndex: "ALTER TABLE tmp_email_domains ADD PRIMARY KEY (id)",
  },
  {
    name: "franceconnect_userinfo",
    select: `
      SELECT
        user_id,
        created_at,
        updated_at
      FROM franceconnect_userinfo`,
    createIndex:
      "ALTER TABLE tmp_franceconnect_userinfo ADD PRIMARY KEY (user_id)",
  },
  {
    name: "authenticators",
    select: `
      SELECT
        credential_device_type,
        credential_backed_up,
        transports,
        user_id,
        display_name,
        created_at,
        last_used_at,
        usage_count,
        user_verified
      FROM authenticators`,
    createIndex: "CREATE INDEX ON tmp_authenticators (user_id)",
  },
  {
    name: "recovery_words",
    select: `
      SELECT
        id,
        user_id,
        created_at
      FROM recovery_words`,
    createIndex: "ALTER TABLE tmp_recovery_words ADD PRIMARY KEY (id)",
  },
  {
    name: "moderations",
    select: () => `
      SELECT
        id,
        user_id,
        organization_id,
        type,
        created_at,
        moderated_at,
        status,
        ${getAnonymizedModeratorsAsJsonb()} ->> moderated_by as moderated_by,
        ${masked("ticket_id")},
        end_user_reason,
        allow_editing
      FROM moderations`,
    createIndex: "ALTER TABLE tmp_moderations ADD PRIMARY KEY (id)",
  },
  {
    name: "oidc_clients",
    select: `
      SELECT
        id,
        client_name,
        ${masked("client_id")},
        ${masked("client_secret")},
        redirect_uris,
        created_at,
        updated_at,
        post_logout_redirect_uris,
        scope,
        client_uri,
        client_description,
        userinfo_signed_response_alg,
        id_token_signed_response_alg,
        authorization_signed_response_alg,
        introspection_signed_response_alg,
        is_proconnect_federation
      FROM oidc_clients`,
    createIndex: "ALTER TABLE tmp_oidc_clients ADD PRIMARY KEY (id)",
  },
  {
    name: "users_oidc_clients",
    select: `
      SELECT
        user_id,
        oidc_client_id,
        created_at,
        updated_at,
        id,
        organization_id,
        sp_name,
        outcome
      FROM users_oidc_clients`,
    createIndex: "ALTER TABLE tmp_users_oidc_clients ADD PRIMARY KEY (id)",
  },
  {
    name: "users_organizations",
    select: `
      SELECT
        user_id,
        organization_id,
        is_external,
        created_at,
        updated_at,
        verification_type,
        verified_at
      FROM users_organizations`,
    createIndex:
      "ALTER TABLE tmp_users_organizations ADD PRIMARY KEY (user_id, organization_id)",
  },
];

//

function log(message: string) {
  console.log(`${new Date().toISOString()} - ${message}`);
}

function run(command: string, args: string[]) {
  const { status, error } = spawnSync(command, args, { stdio: "inherit" });
  if (error) console.error(error.message);
  if (status !== 0) process.exit(status ?? 1);
}

function executeSql(databaseUrl: string, sql: string) {
  run("psql", [databaseUrl, `--command=${sql}`]);
}

function querySql(databaseUrl: string, sql: string) {
  const { status, error, stdout } = spawnSync(
    "psql",
    [databaseUrl, "--tuples-only", "--no-align", `--command=${sql}`],
    { encoding: "utf8", stdio: ["inherit", "pipe", "inherit"] },
  );
  if (error) console.error(error.message);
  if (status !== 0) process.exit(status ?? 1);
  return stdout;
}

// marie.dupont@example.com => marie_d_b5cbc7ef6b
// mdupont@example.com => mdup_c3476ade62
function anonymizeModerator(email: string) {
  const normalizedEmail = email.toLowerCase();
  const [localPart] = normalizedEmail.split("@");
  const [firstName, lastName] = localPart.split(".");

  const readableName =
    firstName && lastName
      ? `${firstName}_${lastName[0]}`
      : localPart.slice(0, 4);

  // keeps moderators with similar names distinct
  const hash = createHash("sha256")
    .update(normalizedEmail)
    .digest("hex")
    .slice(0, 10);

  return `${readableName}_${hash}`;
}

// SQL literal of a { [email]: anonymized moderator } object
function getAnonymizedModeratorsAsJsonb() {
  const emails: string[] = JSON.parse(
    querySql(
      SRC_DB_URL,
      "SELECT coalesce(jsonb_agg(DISTINCT moderated_by), '[]') FROM moderations WHERE moderated_by <> ''",
    ),
  );
  const anonymizedModerators = Object.fromEntries(
    emails.map((email) => [email, anonymizeModerator(email)]),
  );
  const json = JSON.stringify(anonymizedModerators).replaceAll("'", "''");

  return `'${json}'::jsonb`;
}

function copyTable(table: string) {
  run("sh", [
    "-c",
    'pg_dump --no-owner --table="$1" "$2" | psql "$3"',
    "sh",
    table,
    SRC_DB_URL,
    DEST_DB_URL,
  ]);
}

//

if (spawnSync("which", ["dbclient-fetcher"]).status === 0) {
  run("dbclient-fetcher", ["pgsql", "18"]);
}

if (APP !== "proconnect-identite") process.exit(0);

log(`Creating anonymized copy of database ${SRC_DB_URL} in ${DEST_DB_URL}...`);

log("Cleaning anonymized database...");
for (const { name } of tables) {
  executeSql(DEST_DB_URL, `DROP TABLE IF EXISTS ${name}`);
}

log("Cleaning tmp tables from any previously failed copy attempts...");
for (const { name } of tables) {
  executeSql(SRC_DB_URL, `DROP TABLE IF EXISTS tmp_${name}`);
}

for (const { name, select, createIndex } of tables) {
  log(`Creating anonymized copy of table ${name}...`);
  const selectSql = typeof select === "function" ? select() : select;
  executeSql(SRC_DB_URL, `CREATE TABLE tmp_${name} AS ${selectSql}`);
  executeSql(SRC_DB_URL, createIndex);
  copyTable(`tmp_${name}`);
  executeSql(DEST_DB_URL, `ALTER TABLE tmp_${name} RENAME TO ${name}`);
  executeSql(SRC_DB_URL, `DROP TABLE IF EXISTS tmp_${name}`);
}

log("Restoring access to user metabase...");
executeSql(
  DEST_DB_URL,
  "GRANT SELECT ON ALL TABLES IN SCHEMA public TO metabase",
);

log(`Anonymized copy of ${SRC_DB_URL} successfully created in ${DEST_DB_URL}!`);
