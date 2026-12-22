--
-- PostgreSQL database dump
--
-- Dumped from database version 18.6 (Debian 18.6-1.pgdg13+2)
-- Dumped by pg_dump version 18.6 (Debian 18.6-1.pgdg13+2)
SET
  statement_timeout = 0;

SET
  lock_timeout = 0;

SET
  idle_in_transaction_session_timeout = 0;

SET
  transaction_timeout = 0;

SET
  client_encoding = 'UTF8';

SET
  standard_conforming_strings = on;

SELECT
  pg_catalog.set_config ('search_path', '', false);

SET
  check_function_bodies = false;

SET
  xmloption = content;

SET
  client_min_messages = warning;

SET
  row_security = off;

ALTER TABLE IF EXISTS ONLY "public"."users_organizations"
DROP CONSTRAINT IF EXISTS "users_organizations_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."users_organizations"
DROP CONSTRAINT IF EXISTS "users_organizations_organization_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."users_oidc_clients"
DROP CONSTRAINT IF EXISTS "users_oidc_clients_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."users_oidc_clients"
DROP CONSTRAINT IF EXISTS "users_oidc_clients_organization_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."users_oidc_clients"
DROP CONSTRAINT IF EXISTS "users_oidc_clients_oidc_client_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."recovery_words"
DROP CONSTRAINT IF EXISTS "recovery_words_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."official_contact_email_verifications"
DROP CONSTRAINT IF EXISTS "official_contact_email_verifications_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."official_contact_email_verifications"
DROP CONSTRAINT IF EXISTS "official_contact_email_verifications_organization_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."moderations"
DROP CONSTRAINT IF EXISTS "moderations_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."moderations"
DROP CONSTRAINT IF EXISTS "moderations_organization_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."franceconnect_userinfo"
DROP CONSTRAINT IF EXISTS "franceconnect_userinfo_user_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."email_domains"
DROP CONSTRAINT IF EXISTS "email_domains_organization_id_fkey";

ALTER TABLE IF EXISTS ONLY "public"."authenticators"
DROP CONSTRAINT IF EXISTS "authenticators_user_id_fkey";

DROP INDEX IF EXISTS "public"."index_users_on_reset_password_token";

DROP INDEX IF EXISTS "public"."index_users_on_email";

DROP INDEX IF EXISTS "public"."index_organizations_on_siret";

DROP INDEX IF EXISTS "public"."index_authenticators_on_credential_id";

DROP INDEX IF EXISTS "public"."idx_users_oidc_clients_user_id_created_at";

DROP INDEX IF EXISTS "public"."idx_users_oidc_clients_interaction_cid";

DROP INDEX IF EXISTS "public"."idx_users_magic_link_token";

DROP INDEX IF EXISTS "public"."idx_authenticators_user_id";

DROP INDEX IF EXISTS "public"."idx_activity_logs_user_id_created_at";

DROP INDEX IF EXISTS "public"."idx_activity_logs_organization_id_created_at";

ALTER TABLE IF EXISTS ONLY "public"."users"
DROP CONSTRAINT IF EXISTS "users_pkey";

ALTER TABLE IF EXISTS ONLY "public"."users_organizations"
DROP CONSTRAINT IF EXISTS "users_organizations_pkey";

ALTER TABLE IF EXISTS ONLY "public"."users_oidc_clients"
DROP CONSTRAINT IF EXISTS "users_oidc_clients_pkey";

ALTER TABLE IF EXISTS ONLY "public"."email_domains"
DROP CONSTRAINT IF EXISTS "unique_organization_domain";

ALTER TABLE IF EXISTS ONLY "public"."recovery_words"
DROP CONSTRAINT IF EXISTS "recovery_words_user_id_key";

ALTER TABLE IF EXISTS ONLY "public"."recovery_words"
DROP CONSTRAINT IF EXISTS "recovery_words_pkey";

ALTER TABLE IF EXISTS ONLY "public"."organizations"
DROP CONSTRAINT IF EXISTS "organizations_pkey";

ALTER TABLE IF EXISTS ONLY "public"."oidc_clients"
DROP CONSTRAINT IF EXISTS "oidc_clients_pkey";

ALTER TABLE IF EXISTS ONLY "public"."official_contact_email_verifications"
DROP CONSTRAINT IF EXISTS "official_contact_email_verifications_pkey";

ALTER TABLE IF EXISTS ONLY "public"."moderations"
DROP CONSTRAINT IF EXISTS "moderations_pkey";

ALTER TABLE IF EXISTS ONLY "public"."franceconnect_userinfo"
DROP CONSTRAINT IF EXISTS "franceconnect_userinfo_pkey";

ALTER TABLE IF EXISTS ONLY "public"."email_domains"
DROP CONSTRAINT IF EXISTS "email_domains_pkey";

ALTER TABLE IF EXISTS ONLY "public"."email_deliverability_whitelist"
DROP CONSTRAINT IF EXISTS "email_deliverability_whitelist_pkey";

ALTER TABLE IF EXISTS ONLY "public"."authenticators"
DROP CONSTRAINT IF EXISTS "authenticators_pkey";

ALTER TABLE IF EXISTS ONLY "public"."activity_logs"
DROP CONSTRAINT IF EXISTS "activity_logs_pkey";

ALTER TABLE IF EXISTS "public"."users_oidc_clients"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."users"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."recovery_words"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."organizations"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."oidc_clients"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."moderations"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."email_domains"
ALTER COLUMN "id"
DROP DEFAULT;

ALTER TABLE IF EXISTS "public"."activity_logs"
ALTER COLUMN "id"
DROP DEFAULT;

DROP TABLE IF EXISTS "public"."users_organizations";

DROP SEQUENCE IF EXISTS "public"."users_oidc_clients_id_seq";

DROP TABLE IF EXISTS "public"."users_oidc_clients";

DROP SEQUENCE IF EXISTS "public"."users_id_seq";

DROP TABLE IF EXISTS "public"."users";

DROP SEQUENCE IF EXISTS "public"."recovery_words_id_seq";

DROP TABLE IF EXISTS "public"."recovery_words";

DROP SEQUENCE IF EXISTS "public"."organizations_id_seq";

DROP TABLE IF EXISTS "public"."organizations";

DROP SEQUENCE IF EXISTS "public"."oidc_clients_id_seq";

DROP TABLE IF EXISTS "public"."oidc_clients";

DROP TABLE IF EXISTS "public"."official_contact_email_verifications";

DROP SEQUENCE IF EXISTS "public"."moderations_id_seq";

DROP TABLE IF EXISTS "public"."moderations";

DROP TABLE IF EXISTS "public"."franceconnect_userinfo";

DROP SEQUENCE IF EXISTS "public"."email_domains_id_seq";

DROP TABLE IF EXISTS "public"."email_domains";

DROP TABLE IF EXISTS "public"."email_deliverability_whitelist";

DROP TABLE IF EXISTS "public"."authenticators";

DROP SEQUENCE IF EXISTS "public"."activity_logs_id_seq";

DROP TABLE IF EXISTS "public"."activity_logs";

--
-- Name: SCHEMA "public"; Type: COMMENT; Schema: -; Owner: -
--
COMMENT ON SCHEMA "public" IS 'standard public schema';

SET
  default_tablespace = '';

SET
  default_table_access_method = "heap";

--
-- Name: activity_logs; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."activity_logs" (
  "id" integer NOT NULL,
  "action" character varying NOT NULL,
  "actor_ref" character varying NOT NULL,
  "actor_type" character varying NOT NULL,
  "app" character varying NOT NULL,
  "context" "jsonb" NOT NULL,
  "created_at" timestamp with time zone DEFAULT "now" () NOT NULL,
  "interaction_cid" character varying,
  "moderation_id" integer,
  "organization_id" integer,
  "user_id" integer,
  "cause_activity_id" integer
);

--
-- Name: activity_logs_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."activity_logs_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: activity_logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."activity_logs_id_seq" OWNED BY "public"."activity_logs"."id";

--
-- Name: authenticators; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."authenticators" (
  "credential_id" "text" NOT NULL,
  "credential_public_key" "bytea" NOT NULL,
  "counter" bigint NOT NULL,
  "credential_device_type" character varying(32),
  "credential_backed_up" boolean NOT NULL,
  "transports" character varying(255) [] DEFAULT '{}'::character varying[],
  "user_id" integer NOT NULL,
  "display_name" character varying,
  "created_at" timestamp with time zone DEFAULT "now" () NOT NULL,
  "last_used_at" timestamp with time zone,
  "usage_count" integer DEFAULT 0 NOT NULL,
  "user_verified" boolean DEFAULT true NOT NULL
);

--
-- Name: email_deliverability_whitelist; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."email_deliverability_whitelist" (
  "problematic_email" character varying NOT NULL,
  "email_domain" character varying NOT NULL,
  "verified_at" timestamp with time zone DEFAULT "now" () NOT NULL,
  "verified_by" character varying
);

--
-- Name: email_domains; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."email_domains" (
  "id" integer NOT NULL,
  "organization_id" integer NOT NULL,
  "domain" character varying(255) NOT NULL,
  "verification_type" character varying(255) NOT NULL,
  "can_be_suggested" boolean DEFAULT true NOT NULL,
  "verified_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updated_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

--
-- Name: email_domains_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."email_domains_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: email_domains_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."email_domains_id_seq" OWNED BY "public"."email_domains"."id";

--
-- Name: franceconnect_userinfo; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."franceconnect_userinfo" (
  "user_id" integer NOT NULL,
  "birthdate" timestamp with time zone,
  "birthplace" character varying(255),
  "family_name" character varying(255),
  "gender" character varying(255),
  "given_name" character varying(255),
  "preferred_username" character varying(255),
  "sub" character varying(255),
  "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updated_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "birthcountry" character varying(255)
);

--
-- Name: moderations; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."moderations" (
  "id" integer NOT NULL,
  "user_id" integer NOT NULL,
  "organization_id" integer NOT NULL,
  "type" character varying NOT NULL,
  "created_at" timestamp with time zone DEFAULT "now" () NOT NULL,
  "moderated_at" timestamp with time zone,
  "comment" character varying,
  "moderated_by" character varying,
  "ticket_id" "text",
  "status" "text" DEFAULT 'unknown'::"text" NOT NULL,
  "sp_name" character varying,
  "allow_editing" boolean DEFAULT false NOT NULL,
  "end_user_reason" character varying(255) DEFAULT 'Raison transmise par mail'::character varying NOT NULL
);

--
-- Name: moderations_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."moderations_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: moderations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."moderations_id_seq" OWNED BY "public"."moderations"."id";

--
-- Name: official_contact_email_verifications; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."official_contact_email_verifications" (
  "user_id" integer NOT NULL,
  "organization_id" integer NOT NULL,
  "token" character varying,
  "sent_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updated_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

--
-- Name: oidc_clients; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."oidc_clients" (
  "id" integer NOT NULL,
  "client_name" character varying CONSTRAINT "oidc_clients_name_not_null" NOT NULL,
  "client_id" character varying NOT NULL,
  "client_secret" character varying NOT NULL,
  "redirect_uris" character varying[] DEFAULT '{}'::character varying[] NOT NULL,
  "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "updated_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "post_logout_redirect_uris" character varying[] DEFAULT '{}'::character varying[] NOT NULL,
  "scope" character varying DEFAULT 'openid email'::character varying NOT NULL,
  "client_uri" character varying,
  "client_description" character varying,
  "userinfo_signed_response_alg" character varying,
  "id_token_signed_response_alg" character varying,
  "authorization_signed_response_alg" character varying,
  "introspection_signed_response_alg" character varying,
  "is_proconnect_federation" boolean DEFAULT false NOT NULL
);

--
-- Name: oidc_clients_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."oidc_clients_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: oidc_clients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."oidc_clients_id_seq" OWNED BY "public"."oidc_clients"."id";

--
-- Name: organizations; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."organizations" (
  "id" integer NOT NULL,
  "siret" character varying NOT NULL,
  "created_at" timestamp with time zone DEFAULT '1970-01-01 00:00:00'::timestamp without time zone NOT NULL,
  "updated_at" timestamp with time zone DEFAULT '1970-01-01 00:00:00'::timestamp without time zone NOT NULL,
  "cached_libelle" character varying,
  "cached_nom_complet" character varying,
  "cached_enseigne" character varying,
  "cached_tranche_effectifs" character varying,
  "cached_tranche_effectifs_unite_legale" character varying,
  "cached_libelle_tranche_effectif" character varying,
  "cached_etat_administratif" character varying,
  "cached_est_active" boolean,
  "cached_statut_diffusion" character varying,
  "cached_est_diffusible" boolean,
  "cached_adresse" character varying,
  "cached_code_postal" character varying,
  "cached_activite_principale" character varying,
  "cached_libelle_activite_principale" character varying,
  "cached_categorie_juridique" character varying,
  "cached_libelle_categorie_juridique" character varying,
  "organization_info_fetched_at" timestamp with time zone,
  "cached_code_officiel_geographique" character varying,
  "cached_siege_social" boolean,
  "cached_denomination_usuelle_etablissement_principal" character varying
);

--
-- Name: organizations_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."organizations_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: organizations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."organizations_id_seq" OWNED BY "public"."organizations"."id";

--
-- Name: recovery_words; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."recovery_words" (
  "id" integer NOT NULL,
  "user_id" integer NOT NULL,
  "hashed_words" "text" NOT NULL,
  "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

--
-- Name: recovery_words_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."recovery_words_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: recovery_words_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."recovery_words_id_seq" OWNED BY "public"."recovery_words"."id";

--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."users" (
  "id" integer NOT NULL,
  "email" character varying NOT NULL,
  "encrypted_password" character varying,
  "reset_password_token" character varying,
  "reset_password_sent_at" timestamp with time zone,
  "sign_in_count" integer DEFAULT 0 NOT NULL,
  "last_sign_in_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL,
  "updated_at" timestamp with time zone NOT NULL,
  "email_verified" boolean DEFAULT false NOT NULL,
  "verify_email_token" character varying,
  "verify_email_sent_at" timestamp with time zone,
  "given_name" character varying,
  "family_name" character varying,
  "phone_number" character varying,
  "job" character varying,
  "magic_link_token" character varying,
  "magic_link_sent_at" timestamp with time zone,
  "email_verified_at" timestamp with time zone,
  "current_challenge" character varying,
  "needs_inclusionconnect_welcome_page" boolean DEFAULT false NOT NULL,
  "needs_inclusionconnect_onboarding_help" boolean DEFAULT false NOT NULL,
  "encrypted_totp_key" character varying,
  "totp_key_verified_at" timestamp with time zone,
  "force_2fa" boolean DEFAULT false NOT NULL,
  "totp_display_name" character varying(50),
  "multiple_2fa_suggestion_last_ignored_at" timestamp with time zone,
  "multiple_2fa_suggestion_ignored_count" integer DEFAULT 0 NOT NULL
);

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."users_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."users_id_seq" OWNED BY "public"."users"."id";

--
-- Name: users_oidc_clients; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."users_oidc_clients" (
  "user_id" integer NOT NULL,
  "oidc_client_id" integer NOT NULL,
  "created_at" timestamp with time zone NOT NULL,
  "updated_at" timestamp with time zone NOT NULL,
  "id" integer NOT NULL,
  "organization_id" integer,
  "sp_name" character varying,
  "user_ip_address" character varying,
  "interaction_cid" character varying,
  "outcome" character varying,
  "sid" character varying
);

--
-- Name: users_oidc_clients_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--
CREATE SEQUENCE "public"."users_oidc_clients_id_seq" AS integer START
WITH
  1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

--
-- Name: users_oidc_clients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--
ALTER SEQUENCE "public"."users_oidc_clients_id_seq" OWNED BY "public"."users_oidc_clients"."id";

--
-- Name: users_organizations; Type: TABLE; Schema: public; Owner: -
--
CREATE TABLE "public"."users_organizations" (
  "user_id" integer NOT NULL,
  "organization_id" integer NOT NULL,
  "is_external" boolean DEFAULT false NOT NULL,
  "created_at" timestamp with time zone DEFAULT '1970-01-01 00:00:00'::timestamp without time zone NOT NULL,
  "updated_at" timestamp with time zone DEFAULT '1970-01-01 00:00:00'::timestamp without time zone NOT NULL,
  "verification_type" character varying NOT NULL,
  "verified_at" timestamp with time zone
);

--
-- Name: activity_logs id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."activity_logs"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."activity_logs_id_seq"'::"regclass");

--
-- Name: email_domains id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."email_domains"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."email_domains_id_seq"'::"regclass");

--
-- Name: moderations id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."moderations"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."moderations_id_seq"'::"regclass");

--
-- Name: oidc_clients id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."oidc_clients"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."oidc_clients_id_seq"'::"regclass");

--
-- Name: organizations id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."organizations"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."organizations_id_seq"'::"regclass");

--
-- Name: recovery_words id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."recovery_words"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."recovery_words_id_seq"'::"regclass");

--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users"
ALTER COLUMN "id"
SET DEFAULT "nextval" ('"public"."users_id_seq"'::"regclass");

--
-- Name: users_oidc_clients id; Type: DEFAULT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_oidc_clients"
ALTER COLUMN "id"
SET DEFAULT "nextval" (
  '"public"."users_oidc_clients_id_seq"'::"regclass"
);

--
-- Name: activity_logs activity_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."activity_logs"
ADD CONSTRAINT "activity_logs_pkey" PRIMARY KEY ("id");

--
-- Name: authenticators authenticators_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."authenticators"
ADD CONSTRAINT "authenticators_pkey" PRIMARY KEY ("credential_id");

--
-- Name: email_deliverability_whitelist email_deliverability_whitelist_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."email_deliverability_whitelist"
ADD CONSTRAINT "email_deliverability_whitelist_pkey" PRIMARY KEY ("email_domain");

--
-- Name: email_domains email_domains_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."email_domains"
ADD CONSTRAINT "email_domains_pkey" PRIMARY KEY ("id");

--
-- Name: franceconnect_userinfo franceconnect_userinfo_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."franceconnect_userinfo"
ADD CONSTRAINT "franceconnect_userinfo_pkey" PRIMARY KEY ("user_id");

--
-- Name: moderations moderations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."moderations"
ADD CONSTRAINT "moderations_pkey" PRIMARY KEY ("id");

--
-- Name: official_contact_email_verifications official_contact_email_verifications_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."official_contact_email_verifications"
ADD CONSTRAINT "official_contact_email_verifications_pkey" PRIMARY KEY ("user_id", "organization_id");

--
-- Name: oidc_clients oidc_clients_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."oidc_clients"
ADD CONSTRAINT "oidc_clients_pkey" PRIMARY KEY ("id");

--
-- Name: organizations organizations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."organizations"
ADD CONSTRAINT "organizations_pkey" PRIMARY KEY ("id");

--
-- Name: recovery_words recovery_words_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."recovery_words"
ADD CONSTRAINT "recovery_words_pkey" PRIMARY KEY ("id");

--
-- Name: recovery_words recovery_words_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."recovery_words"
ADD CONSTRAINT "recovery_words_user_id_key" UNIQUE ("user_id");

--
-- Name: email_domains unique_organization_domain; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."email_domains"
ADD CONSTRAINT "unique_organization_domain" UNIQUE ("organization_id", "domain", "verification_type");

--
-- Name: users_oidc_clients users_oidc_clients_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_oidc_clients"
ADD CONSTRAINT "users_oidc_clients_pkey" PRIMARY KEY ("id");

--
-- Name: users_organizations users_organizations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_organizations"
ADD CONSTRAINT "users_organizations_pkey" PRIMARY KEY ("user_id", "organization_id");

--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users"
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

--
-- Name: idx_activity_logs_organization_id_created_at; Type: INDEX; Schema: public; Owner: -
--
CREATE INDEX "idx_activity_logs_organization_id_created_at" ON "public"."activity_logs" USING "btree" ("organization_id", "created_at");

--
-- Name: idx_activity_logs_user_id_created_at; Type: INDEX; Schema: public; Owner: -
--
CREATE INDEX "idx_activity_logs_user_id_created_at" ON "public"."activity_logs" USING "btree" ("user_id", "created_at");

--
-- Name: idx_authenticators_user_id; Type: INDEX; Schema: public; Owner: -
--
CREATE INDEX "idx_authenticators_user_id" ON "public"."authenticators" USING "btree" ("user_id");

--
-- Name: idx_users_magic_link_token; Type: INDEX; Schema: public; Owner: -
--
CREATE INDEX "idx_users_magic_link_token" ON "public"."users" USING "btree" ("magic_link_token")
WHERE
  ("magic_link_token" IS NOT NULL);

--
-- Name: idx_users_oidc_clients_interaction_cid; Type: INDEX; Schema: public; Owner: -
--
CREATE UNIQUE INDEX "idx_users_oidc_clients_interaction_cid" ON "public"."users_oidc_clients" USING "btree" ("interaction_cid")
WHERE
  ("interaction_cid" IS NOT NULL);

--
-- Name: idx_users_oidc_clients_user_id_created_at; Type: INDEX; Schema: public; Owner: -
--
CREATE INDEX "idx_users_oidc_clients_user_id_created_at" ON "public"."users_oidc_clients" USING "btree" ("user_id", "created_at" DESC);

--
-- Name: index_authenticators_on_credential_id; Type: INDEX; Schema: public; Owner: -
--
CREATE UNIQUE INDEX "index_authenticators_on_credential_id" ON "public"."authenticators" USING "btree" ("credential_id");

--
-- Name: index_organizations_on_siret; Type: INDEX; Schema: public; Owner: -
--
CREATE UNIQUE INDEX "index_organizations_on_siret" ON "public"."organizations" USING "btree" ("siret");

--
-- Name: index_users_on_email; Type: INDEX; Schema: public; Owner: -
--
CREATE UNIQUE INDEX "index_users_on_email" ON "public"."users" USING "btree" ("email");

--
-- Name: index_users_on_reset_password_token; Type: INDEX; Schema: public; Owner: -
--
CREATE UNIQUE INDEX "index_users_on_reset_password_token" ON "public"."users" USING "btree" ("reset_password_token");

--
-- Name: authenticators authenticators_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."authenticators"
ADD CONSTRAINT "authenticators_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE;

--
-- Name: email_domains email_domains_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."email_domains"
ADD CONSTRAINT "email_domains_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations" ("id") ON DELETE CASCADE;

--
-- Name: franceconnect_userinfo franceconnect_userinfo_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."franceconnect_userinfo"
ADD CONSTRAINT "franceconnect_userinfo_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE;

--
-- Name: moderations moderations_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."moderations"
ADD CONSTRAINT "moderations_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations" ("id") ON DELETE CASCADE;

--
-- Name: moderations moderations_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."moderations"
ADD CONSTRAINT "moderations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE;

--
-- Name: official_contact_email_verifications official_contact_email_verifications_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."official_contact_email_verifications"
ADD CONSTRAINT "official_contact_email_verifications_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations" ("id") ON DELETE CASCADE;

--
-- Name: official_contact_email_verifications official_contact_email_verifications_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."official_contact_email_verifications"
ADD CONSTRAINT "official_contact_email_verifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE;

--
-- Name: recovery_words recovery_words_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."recovery_words"
ADD CONSTRAINT "recovery_words_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE;

--
-- Name: users_oidc_clients users_oidc_clients_oidc_client_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_oidc_clients"
ADD CONSTRAINT "users_oidc_clients_oidc_client_id_fkey" FOREIGN KEY ("oidc_client_id") REFERENCES "public"."oidc_clients" ("id") ON UPDATE CASCADE ON DELETE CASCADE;

--
-- Name: users_oidc_clients users_oidc_clients_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_oidc_clients"
ADD CONSTRAINT "users_oidc_clients_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations" ("id") ON UPDATE CASCADE ON DELETE SET NULL;

--
-- Name: users_oidc_clients users_oidc_clients_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_oidc_clients"
ADD CONSTRAINT "users_oidc_clients_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON UPDATE CASCADE ON DELETE CASCADE;

--
-- Name: users_organizations users_organizations_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_organizations"
ADD CONSTRAINT "users_organizations_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations" ("id") ON UPDATE CASCADE;

--
-- Name: users_organizations users_organizations_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--
ALTER TABLE ONLY "public"."users_organizations"
ADD CONSTRAINT "users_organizations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON UPDATE CASCADE ON DELETE CASCADE;

--
-- PostgreSQL database dump complete
--
