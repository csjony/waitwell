import { CONFIG, type Config } from "./config.js";
import { createApp } from "./app.js";

const app = await createApp();
const { port } = app.get<Config>(CONFIG);
await app.listen(port);
console.log(`Waitwell API on http://localhost:${port}/trpc`);
