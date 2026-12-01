import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-sqlite";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`beta_interests\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`status\` text DEFAULT 'new' NOT NULL,
  	\`first_name\` text NOT NULL,
  	\`last_name\` text NOT NULL,
  	\`work_email\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`company\` text NOT NULL,
  	\`company_size\` text NOT NULL,
  	\`kubernetes_usage\` text NOT NULL,
  	\`responsibility\` text NOT NULL,
  	\`availability\` text NOT NULL,
  	\`motivation\` text NOT NULL,
  	\`locale\` text,
  	\`accepted_contact\` integer DEFAULT false NOT NULL,
  	\`accepted_privacy\` integer DEFAULT false NOT NULL,
  	\`utm_source\` text,
  	\`utm_medium\` text,
  	\`utm_campaign\` text,
  	\`utm_content\` text,
  	\`utm_term\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `);
  await db.run(
    sql`CREATE INDEX \`beta_interests_status_idx\` ON \`beta_interests\` (\`status\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`beta_interests_updated_at_idx\` ON \`beta_interests\` (\`updated_at\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`beta_interests_created_at_idx\` ON \`beta_interests\` (\`created_at\`);`,
  );
  await db.run(sql`CREATE TABLE \`ux_participants\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`status\` text DEFAULT 'new' NOT NULL,
  	\`first_name\` text NOT NULL,
  	\`last_name\` text NOT NULL,
  	\`work_email\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`company\` text NOT NULL,
  	\`company_size\` text NOT NULL,
  	\`kubernetes_usage\` text NOT NULL,
  	\`responsibility\` text NOT NULL,
  	\`availability\` text NOT NULL,
  	\`motivation\` text NOT NULL,
  	\`locale\` text,
  	\`accepted_contact\` integer DEFAULT false NOT NULL,
  	\`accepted_privacy\` integer DEFAULT false NOT NULL,
  	\`utm_source\` text,
  	\`utm_medium\` text,
  	\`utm_campaign\` text,
  	\`utm_content\` text,
  	\`utm_term\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `);
  await db.run(
    sql`CREATE INDEX \`ux_participants_status_idx\` ON \`ux_participants\` (\`status\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`ux_participants_updated_at_idx\` ON \`ux_participants\` (\`updated_at\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`ux_participants_created_at_idx\` ON \`ux_participants\` (\`created_at\`);`,
  );
  await db.run(sql`CREATE TABLE \`pilot_applications\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`status\` text DEFAULT 'new' NOT NULL,
  	\`first_name\` text NOT NULL,
  	\`last_name\` text NOT NULL,
  	\`work_email\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`company\` text NOT NULL,
  	\`company_size\` text NOT NULL,
  	\`kubernetes_usage\` text NOT NULL,
  	\`responsibility\` text NOT NULL,
  	\`availability\` text NOT NULL,
  	\`motivation\` text NOT NULL,
  	\`locale\` text,
  	\`accepted_contact\` integer DEFAULT false NOT NULL,
  	\`accepted_privacy\` integer DEFAULT false NOT NULL,
  	\`utm_source\` text,
  	\`utm_medium\` text,
  	\`utm_campaign\` text,
  	\`utm_content\` text,
  	\`utm_term\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `);
  await db.run(
    sql`CREATE INDEX \`pilot_applications_status_idx\` ON \`pilot_applications\` (\`status\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`pilot_applications_updated_at_idx\` ON \`pilot_applications\` (\`updated_at\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`pilot_applications_created_at_idx\` ON \`pilot_applications\` (\`created_at\`);`,
  );
  await db.run(
    sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`beta_interests_id\` integer REFERENCES beta_interests(id);`,
  );
  await db.run(
    sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`ux_participants_id\` integer REFERENCES ux_participants(id);`,
  );
  await db.run(
    sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`pilot_applications_id\` integer REFERENCES pilot_applications(id);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_beta_interests_id_idx\` ON \`payload_locked_documents_rels\` (\`beta_interests_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_ux_participants_id_idx\` ON \`payload_locked_documents_rels\` (\`ux_participants_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_pilot_applications_id_idx\` ON \`payload_locked_documents_rels\` (\`pilot_applications_id\`);`,
  );
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`beta_interests\`;`);
  await db.run(sql`DROP TABLE \`ux_participants\`;`);
  await db.run(sql`DROP TABLE \`pilot_applications\`;`);
  await db.run(sql`PRAGMA foreign_keys=OFF;`);
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	\`posts_id\` integer,
  	\`media_id\` integer,
  	\`attribution_events_id\` integer,
  	\`payload_folders_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`attribution_events_id\`) REFERENCES \`attribution_events\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payload_folders_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `);
  await db.run(
    sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "users_id", "posts_id", "media_id", "attribution_events_id", "payload_folders_id") SELECT "id", "order", "parent_id", "path", "users_id", "posts_id", "media_id", "attribution_events_id", "payload_folders_id" FROM \`payload_locked_documents_rels\`;`,
  );
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`);
  await db.run(
    sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`,
  );
  await db.run(sql`PRAGMA foreign_keys=ON;`);
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`posts_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_attribution_events_id_idx\` ON \`payload_locked_documents_rels\` (\`attribution_events_id\`);`,
  );
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_payload_folders_id_idx\` ON \`payload_locked_documents_rels\` (\`payload_folders_id\`);`,
  );
}
