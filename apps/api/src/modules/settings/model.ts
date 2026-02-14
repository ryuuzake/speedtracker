// Model define the data structure and validation for the request and response
import { t } from "elysia";

export namespace SettingModel {
  export const settingResponse = t.Object({
    id: t.String(),
    autoTest: t.Boolean(),
  });

  export const missingSetting = t.Literal("Missing settings table");
  export type missingSetting = typeof missingSetting.static;
}
