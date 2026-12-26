import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { relations } from "./relations";

const globalForDb = globalThis as unknown as {
  postgresClient?: ReturnType<typeof postgres>;
};

export const getDb = () => {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Missing DATABASE_URL environment variable");
  }

  const client =
    globalForDb.postgresClient ??
    postgres(connectionString, {
      prepare: false,
    });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.postgresClient = client;
  }

  return drizzle({ client, relations });
};

export type DbClient = ReturnType<typeof getDb>;
export type DbTransaction = Parameters<
  Parameters<DbClient["transaction"]>[0]
>[0];

export const withRls = async <T>(
  userId: string,
  fn: (tx: DbTransaction) => Promise<T>,
): Promise<T> => {
  const db = getDb();
  return db.transaction(async (tx) => {
    await tx.execute(sql`set local role authenticated`);
    await tx.execute(
      sql`select set_config('request.jwt.claim.sub', ${userId}, true)`,
    );
    return fn(tx);
  });
};
