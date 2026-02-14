import { Elysia } from "elysia";
import { settings } from "./modules/settings";

const app = new Elysia().use(settings).listen(3000);

export type App = typeof app;

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
