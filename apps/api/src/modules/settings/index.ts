// Controller handle HTTP related eg. routing, request validation
import { Elysia } from "elysia";

import { getSettings } from "./service";
import { SettingModel } from "./model";

export const settings = new Elysia().get("/settings", async () => {
  const response = await getSettings();

  return response;
});
