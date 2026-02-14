import { integer, sqliteTable } from "drizzle-orm/sqlite-core";

export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey(),
  autoTest: integer({ mode: "boolean" }),
});

export const table = {
  settings,
} as const;

export type Table = typeof table;
