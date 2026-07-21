import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "./prisma/schema.prisma",

  migrations: {
    path: "./prisma/migrations",
  },

  datasource: {
    // Migrate needs a DIRECT (non-pooler) connection to run DDL / advisory locks.
    // The pooled DATABASE_URL is still used by the app at runtime via src/lib/prisma.ts
    url: env("DIRECT_URL"),
  },
});