import "server-only";

import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { Pool } from "pg";
import initial from "./initial.json";

// Vercel Functions cannot share local files. Only the standalone Node server
// may use the existing SQLite database; never put school records in /tmp.
// Vercel can prefix the integration variables with its connection name.
const connectionString = [
  process.env.DATABASE_URL,
  process.env.POSTGRES_URL,
  process.env.STORAGE_DATABASE_URL,
  process.env.STORAGE_POSTGRES_URL,
  process.env.NEON_DATABASE_URL,
  process.env.NEON_POSTGRES_URL,
].find((url) => url?.trim())?.trim();
const onVercel = Boolean(
  process.env.VERCEL ||
    process.env.VERCEL_ENV ||
    process.env.VERCEL_REGION ||
    process.env.AWS_LAMBDA_FUNCTION_NAME,
);
export const postgres = Boolean(connectionString);
export const schema = postgres ? "smk_site" : "main";
export const configured = postgres || !onVercel;

export const seed = Object.entries(initial).flatMap(([section, rows]) =>
  rows.map((row) => ({
    section,
    id: row.id,
    body: JSON.stringify({
      ...row,
      ...("featured" in row ? { featured: row.featured ? "Ya" : "Tidak" } : {}),
    }),
  })),
);

const tables = `
CREATE TABLE IF NOT EXISTS ${schema}.content(
  ${postgres ? "seq bigint GENERATED ALWAYS AS IDENTITY," : ""}
  section TEXT, id TEXT, body TEXT, PRIMARY KEY(section,id)
);
CREATE TABLE IF NOT EXISTS ${schema}.photos(id TEXT PRIMARY KEY, mime TEXT, data BYTEA);
CREATE TABLE IF NOT EXISTS ${schema}.applicants(id TEXT PRIMARY KEY, nisn TEXT UNIQUE, body TEXT, status TEXT, created TEXT);
CREATE TABLE IF NOT EXISTS ${schema}.documents(
  applicant TEXT REFERENCES ${postgres ? "smk_site." : ""}applicants(id) ON DELETE CASCADE,
  kind TEXT, mime TEXT, data BYTEA, PRIMARY KEY(applicant,kind)
);
CREATE TABLE IF NOT EXISTS ${schema}.settings(name TEXT PRIMARY KEY, value TEXT NOT NULL);
`;

function openLocal() {
  mkdirSync(".school-data", { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(".school-data/school.sqlite");
  try {
    sql.exec(
      "PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA secure_delete=ON; BEGIN IMMEDIATE",
    );
    sql.exec(tables);
    if (!sql.prepare("PRAGMA user_version").get()?.user_version) {
      const put = sql.prepare("INSERT OR IGNORE INTO content VALUES(?,?,?)");
      for (const row of [...seed].reverse())
        put.run(row.section, row.id, row.body);
      sql.exec("PRAGMA user_version=1");
    }
    sql.exec("COMMIT");
    return sql;
  } catch (error) {
    sql.close();
    throw error;
  }
}

async function openPostgres(url: string) {
  const address = new URL(url);
  if (!["localhost", "127.0.0.1", "[::1]"].includes(address.hostname)) {
    address.searchParams.set("sslmode", "verify-full");
  }
  const pool = new Pool({
    connectionString: address.toString(),
    max: 3,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
    allowExitOnIdle: true,
  });
  pool.on("error", (error) =>
    console.error(
      "PostgreSQL connection closed",
      (error as NodeJS.ErrnoException).code,
    ),
  );
  try {
    const client = await pool.connect();
    try {
      const exists = async () =>
        (await client.query("SELECT to_regclass('smk_site.content') AS name"))
          .rows[0].name;
      if (!(await exists())) {
        // Different cold starts may race. Create and seed once, atomically.
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(720449001)");
        if (!(await exists())) {
          await client.query("CREATE SCHEMA IF NOT EXISTS smk_site");
          await client.query(tables);
          await client.query(
            `INSERT INTO smk_site.content(section,id,body)
            SELECT section,id,body FROM json_to_recordset($1::json) AS seed(section text,id text,body text)`,
            [JSON.stringify([...seed].reverse())],
          );
        }
        await client.query("COMMIT");
      }
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    return pool;
  } catch (error) {
    await pool.end();
    throw error;
  }
}

let database: Promise<Pool | DatabaseSync> | undefined;
function connect() {
  if (!configured) throw new Error("Persistent storage is not configured");
  database ??= (
    connectionString
      ? openPostgres(connectionString)
      : Promise.resolve(openLocal())
  ).catch((error) => {
    database = undefined;
    throw error;
  });
  return database;
}

type Value = string | Buffer | null;
export type Command = [sql: string, ...args: Value[]];
type Row = Record<string, unknown>;

function localQuery(db: DatabaseSync, [sql, ...args]: Command) {
  const params = Object.fromEntries(args.map((arg, i) => ["$" + (i + 1), arg]));
  return db.prepare(sql).all(params);
}

export async function query<T extends Row = Row>(
  ...command: Command
): Promise<T[]> {
  const db = await connect();
  if (db instanceof DatabaseSync) return localQuery(db, command) as T[];
  const [sql, ...args] = command;
  return (await db.query<T>(sql, args)).rows;
}

// No awaits inside a SQLite transaction. Postgres uses one checked-out
// connection for the whole batch, including rollback on failed uploads.
export async function atomic(commands: Command[]) {
  const db = await connect();
  if (db instanceof DatabaseSync) {
    db.exec("BEGIN IMMEDIATE");
    try {
      for (const command of commands) localQuery(db, command);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    return;
  }
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    for (const [sql, ...args] of commands) await client.query(sql, args);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function saveSetting(name: "home" | "session", value: object) {
  await query(
    `INSERT INTO ${schema}.settings(name,value) VALUES ($1,$2)
    ON CONFLICT(name) DO UPDATE SET value=excluded.value`,
    name,
    JSON.stringify(value),
  );
}
