import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/databases/schema.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
