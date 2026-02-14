// Service handle business logic, decoupled from Elysia controller
import { status } from "elysia";

import type { SettingModel } from "./model";
import { db } from "@/databases";
import { settings, table } from "@/databases/schema";
import { Value } from "@sinclair/typebox/value";
import { createSelectSchema } from "drizzle-typebox";

export async function getSettings() {
  try {
    const rows = await db.select().from(settings).limit(1);

    const settingsSchema = createSelectSchema(table.settings);

    return Value.Parse(settingsSchema, rows[0]);
  } catch {
    throw status(
      404,
      "Missing settings table" satisfies SettingModel.missingSetting,
    );
  }
}
