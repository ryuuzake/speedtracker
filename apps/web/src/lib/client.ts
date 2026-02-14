import { treaty } from "@elysiajs/eden";
import type { App } from "@api";

// @ts-expect-error - Bun monorepo creates duplicate Elysia installations
const client = treaty<App>("localhost:3000");

const hello = client.hello.get();
const settings = client.settings.get();
