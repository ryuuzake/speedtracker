import { table } from "./schema";
import { spreads } from "./utils";

export const dbModel = {
  insert: spreads(
    {
      settings: table.settings,
    },
    "insert",
  ),
  select: spreads(
    {
      settings: table.settings,
    },
    "select",
  ),
} as const;
