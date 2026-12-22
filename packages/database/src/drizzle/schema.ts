import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  foreignKey,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  unique,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

export const authenticators = pgTable(
  "authenticators",
  {
    credential_id: text().primaryKey().notNull(),
    // TODO: failed to parse database type 'bytea'
    credential_public_key: bytea("credential_public_key").notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    counter: bigint({ mode: "number" }).notNull(),
    credential_device_type: varchar({ length: 32 }),
    credential_backed_up: boolean().notNull(),
    transports: varchar({ length: 255 }).array().default([""]),
    user_id: integer().notNull(),
    display_name: varchar(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    last_used_at: timestamp({ withTimezone: true, mode: "string" }),
    usage_count: integer().default(0).notNull(),
    user_verified: boolean().default(true).notNull(),
  },
  (table) => [
    index("idx_authenticators_user_id").using(
      "btree",
      table.user_id.asc().nullsLast().op("int4_ops"),
    ),
    uniqueIndex("index_authenticators_on_credential_id").using(
      "btree",
      table.credential_id.asc().nullsLast().op("text_ops"),
    ),
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "authenticators_user_id_fkey",
    }).onDelete("cascade"),
  ],
);

export const users = pgTable(
  "users",
  {
    id: serial().primaryKey().notNull(),
    email: varchar().notNull(),
    encrypted_password: varchar(),
    reset_password_token: varchar(),
    reset_password_sent_at: timestamp({ withTimezone: true, mode: "date" }),
    sign_in_count: integer().default(0).notNull(),
    last_sign_in_at: timestamp({ withTimezone: true, mode: "date" }),
    created_at: timestamp({ withTimezone: true, mode: "date" }).notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "date" }).notNull(),
    email_verified: boolean().default(false).notNull(),
    verify_email_token: varchar(),
    verify_email_sent_at: timestamp({ withTimezone: true, mode: "date" }),
    given_name: varchar(),
    family_name: varchar(),
    phone_number: varchar(),
    job: varchar(),
    magic_link_token: varchar(),
    magic_link_sent_at: timestamp({ withTimezone: true, mode: "date" }),
    email_verified_at: timestamp({ withTimezone: true, mode: "date" }),
    current_challenge: varchar(),
    needs_inclusionconnect_welcome_page: boolean().default(false).notNull(),
    needs_inclusionconnect_onboarding_help: boolean().default(false).notNull(),
    encrypted_totp_key: varchar(),
    totp_key_verified_at: timestamp({ withTimezone: true, mode: "date" }),
    force_2fa: boolean().default(false).notNull(),
    totp_display_name: varchar({ length: 50 }),
    multiple_2fa_suggestion_last_ignored_at: timestamp({
      withTimezone: true,
      mode: "date",
    }),
    multiple_2fa_suggestion_ignored_count: integer().default(0).notNull(),
  },
  (table) => [
    index("idx_users_magic_link_token")
      .using("btree", table.magic_link_token.asc().nullsLast().op("text_ops"))
      .where(sql`(magic_link_token IS NOT NULL)`),
    uniqueIndex("index_users_on_email").using(
      "btree",
      table.email.asc().nullsLast().op("text_ops"),
    ),
    uniqueIndex("index_users_on_reset_password_token").using(
      "btree",
      table.reset_password_token.asc().nullsLast().op("text_ops"),
    ),
  ],
);

export const email_domains = pgTable(
  "email_domains",
  {
    id: serial().primaryKey().notNull(),
    organization_id: integer().notNull(),
    domain: varchar({ length: 255 }).notNull(),
    verification_type: varchar({ length: 255 }).notNull(),
    can_be_suggested: boolean().default(true).notNull(),
    verified_at: timestamp({ withTimezone: true, mode: "string" }),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.organization_id],
      foreignColumns: [organizations.id],
      name: "email_domains_organization_id_fkey",
    }).onDelete("cascade"),
    unique("unique_organization_domain").on(
      table.verification_type,
      table.organization_id,
      table.domain,
    ),
  ],
);

export const oidc_clients = pgTable("oidc_clients", {
  id: serial().primaryKey().notNull(),
  client_name: varchar().notNull(),
  client_id: varchar().notNull(),
  client_secret: varchar().notNull(),
  redirect_uris: varchar().array().default([""]).notNull(),
  created_at: timestamp({ withTimezone: true, mode: "string" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updated_at: timestamp({ withTimezone: true, mode: "string" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  post_logout_redirect_uris: varchar().array().default([""]).notNull(),
  scope: varchar().default("openid email").notNull(),
  client_uri: varchar(),
  client_description: varchar(),
  userinfo_signed_response_alg: varchar(),
  id_token_signed_response_alg: varchar(),
  authorization_signed_response_alg: varchar(),
  introspection_signed_response_alg: varchar(),
  is_proconnect_federation: boolean().default(false).notNull(),
});

export const email_deliverability_whitelist = pgTable(
  "email_deliverability_whitelist",
  {
    problematic_email: varchar().notNull(),
    email_domain: varchar().primaryKey().notNull(),
    verified_at: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    verified_by: varchar(),
  },
);

export const franceconnect_userinfo = pgTable(
  "franceconnect_userinfo",
  {
    user_id: integer().primaryKey().notNull(),
    birthdate: timestamp({ withTimezone: true, mode: "string" }),
    birthplace: varchar({ length: 255 }),
    family_name: varchar({ length: 255 }),
    gender: varchar({ length: 255 }),
    given_name: varchar({ length: 255 }),
    preferred_username: varchar({ length: 255 }),
    sub: varchar({ length: 255 }),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    birthcountry: varchar({ length: 255 }),
  },
  (table) => [
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "franceconnect_userinfo_user_id_fkey",
    }).onDelete("cascade"),
  ],
);

export const moderations = pgTable(
  "moderations",
  {
    id: serial().primaryKey().notNull(),
    user_id: integer().notNull(),
    organization_id: integer().notNull(),
    type: varchar().notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    moderated_at: timestamp({ withTimezone: true, mode: "string" }),
    comment: varchar(),
    moderated_by: varchar(),
    ticket_id: text(),
    status: text().default("unknown").notNull(),
    sp_name: varchar(),
    allow_editing: boolean().default(false).notNull(),
    end_user_reason: varchar({ length: 255 })
      .default("Raison transmise par mail")
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "moderations_user_id_fkey",
    }).onDelete("cascade"),
    foreignKey({
      columns: [table.organization_id],
      foreignColumns: [organizations.id],
      name: "moderations_organization_id_fkey",
    }).onDelete("cascade"),
  ],
);

export const organizations = pgTable(
  "organizations",
  {
    id: serial().primaryKey().notNull(),
    siret: varchar().notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default("1970-01-01 00:00:00")
      .notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" })
      .default("1970-01-01 00:00:00")
      .notNull(),
    cached_libelle: varchar(),
    cached_nom_complet: varchar(),
    cached_enseigne: varchar(),
    cached_tranche_effectifs: varchar(),
    cached_tranche_effectifs_unite_legale: varchar(),
    cached_libelle_tranche_effectif: varchar(),
    cached_etat_administratif: varchar(),
    cached_est_active: boolean(),
    cached_statut_diffusion: varchar(),
    cached_est_diffusible: boolean(),
    cached_adresse: varchar(),
    cached_code_postal: varchar(),
    cached_activite_principale: varchar(),
    cached_libelle_activite_principale: varchar(),
    cached_categorie_juridique: varchar(),
    cached_libelle_categorie_juridique: varchar(),
    organization_info_fetched_at: timestamp({
      withTimezone: true,
      mode: "string",
    }),
    cached_code_officiel_geographique: varchar(),
    cached_siege_social: boolean(),
    cached_denomination_usuelle_etablissement_principal: varchar(),
  },
  (table) => [
    uniqueIndex("index_organizations_on_siret").using(
      "btree",
      table.siret.asc().nullsLast().op("text_ops"),
    ),
  ],
);

export const recovery_words = pgTable(
  "recovery_words",
  {
    id: serial().primaryKey().notNull(),
    user_id: integer().notNull(),
    hashed_words: text().notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "recovery_words_user_id_fkey",
    }).onDelete("cascade"),
    unique("recovery_words_user_id_key").on(table.user_id),
  ],
);

export const activity_logs = pgTable(
  "activity_logs",
  {
    id: serial().primaryKey().notNull(),
    action: varchar().notNull(),
    actor_ref: varchar().notNull(),
    actor_type: varchar().notNull(),
    app: varchar().notNull(),
    context: jsonb().notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    interaction_cid: varchar(),
    moderation_id: integer(),
    organization_id: integer(),
    user_id: integer(),
    cause_activity_id: integer(),
  },
  (table) => [
    index("idx_activity_logs_organization_id_created_at").using(
      "btree",
      table.organization_id.asc().nullsLast().op("int4_ops"),
      table.created_at.asc().nullsLast().op("timestamptz_ops"),
    ),
    index("idx_activity_logs_user_id_created_at").using(
      "btree",
      table.user_id.asc().nullsLast().op("timestamptz_ops"),
      table.created_at.asc().nullsLast().op("int4_ops"),
    ),
  ],
);

export const users_oidc_clients = pgTable(
  "users_oidc_clients",
  {
    user_id: integer().notNull(),
    oidc_client_id: integer().notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" }).notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" }).notNull(),
    id: serial().primaryKey().notNull(),
    organization_id: integer(),
    sp_name: varchar(),
    user_ip_address: varchar(),
    interaction_cid: varchar(),
    outcome: varchar(),
    sid: varchar(),
  },
  (table) => [
    uniqueIndex("idx_users_oidc_clients_interaction_cid")
      .using("btree", table.interaction_cid.asc().nullsLast().op("text_ops"))
      .where(sql`(interaction_cid IS NOT NULL)`),
    index("idx_users_oidc_clients_user_id_created_at").using(
      "btree",
      table.user_id.asc().nullsLast().op("int4_ops"),
      table.created_at.desc().nullsFirst().op("int4_ops"),
    ),
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "users_oidc_clients_user_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("cascade"),
    foreignKey({
      columns: [table.oidc_client_id],
      foreignColumns: [oidc_clients.id],
      name: "users_oidc_clients_oidc_client_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("cascade"),
    foreignKey({
      columns: [table.organization_id],
      foreignColumns: [organizations.id],
      name: "users_oidc_clients_organization_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("set null"),
  ],
);

export const official_contact_email_verifications = pgTable(
  "official_contact_email_verifications",
  {
    user_id: integer().notNull(),
    organization_id: integer().notNull(),
    token: varchar(),
    sent_at: timestamp({ withTimezone: true, mode: "string" }),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "official_contact_email_verifications_user_id_fkey",
    }).onDelete("cascade"),
    foreignKey({
      columns: [table.organization_id],
      foreignColumns: [organizations.id],
      name: "official_contact_email_verifications_organization_id_fkey",
    }).onDelete("cascade"),
    primaryKey({
      columns: [table.user_id, table.organization_id],
      name: "official_contact_email_verifications_pkey",
    }),
  ],
);

export const users_organizations = pgTable(
  "users_organizations",
  {
    user_id: integer().notNull(),
    organization_id: integer().notNull(),
    is_external: boolean().default(false).notNull(),
    created_at: timestamp({ withTimezone: true, mode: "string" })
      .default("1970-01-01 00:00:00")
      .notNull(),
    updated_at: timestamp({ withTimezone: true, mode: "string" })
      .default("1970-01-01 00:00:00")
      .notNull(),
    verification_type: varchar().notNull(),
    verified_at: timestamp({ withTimezone: true, mode: "string" }),
  },
  (table) => [
    foreignKey({
      columns: [table.user_id],
      foreignColumns: [users.id],
      name: "users_organizations_user_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("cascade"),
    foreignKey({
      columns: [table.organization_id],
      foreignColumns: [organizations.id],
      name: "users_organizations_organization_id_fkey",
    }).onUpdate("cascade"),
    primaryKey({
      columns: [table.user_id, table.organization_id],
      name: "users_organizations_pkey",
    }),
  ],
);

import { bytea } from "./orm/columes/bytea.js";
