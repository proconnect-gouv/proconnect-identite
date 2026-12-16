import type { MigrationBuilder } from "node-pg-migrate";

// CONCURRENTLY cannot run inside a transaction: pgm.sql statements are queued
// and run after node-pg-migrate commits, unlike pgm.db.query.
export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.noTransaction();
  pgm.sql(`
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_magic_link_token
  ON users (magic_link_token)
  WHERE magic_link_token IS NOT NULL;
`);
  pgm.sql(`
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_authenticators_user_id
  ON authenticators (user_id);
`);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.noTransaction();
  pgm.sql(`DROP INDEX CONCURRENTLY IF EXISTS idx_authenticators_user_id;`);
  pgm.sql(`DROP INDEX CONCURRENTLY IF EXISTS idx_users_magic_link_token;`);
}
