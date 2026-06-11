import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

/**
 * Creates a Prisma client bound to the Cloudflare D1 database.
 *
 * Usage in Server Components / Route Handlers:
 *   import { getDB } from "@/lib/db";
 *   import { getCloudflareContext } from "@opennextjs/cloudflare";
 *
 *   const { env } = await getCloudflareContext();
 *   const db = getDB(env);
 *
 * Usage in local development (next dev):
 *   import { localDB } from "@/lib/db";
 *   const db = localDB();
 */
export function getDB(env: { DB: D1Database }): PrismaClient {
  const adapter = new PrismaD1(env.DB);
  return new PrismaClient({ adapter });
}

/**
 * Local development fallback — uses the SQLite file database.
 * Only called in `next dev` context (not on Cloudflare Workers).
 */
export function localDB(): PrismaClient {
  return new PrismaClient();
}
