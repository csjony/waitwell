// Builds the public demo site: the Nuxt dashboard in demo mode, with the Svelte widget at /widget/.
// Both run the real tRPC router and queue logic in the browser, on one shared store.
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const base = process.env.BASE ?? "/waitwell/";
const run = (cmd, env = {}) => execSync(cmd, { stdio: "inherit", env: { ...process.env, ...env } });

run("npm run build -w @waitwell/core");
run("npm run build -w @waitwell/widget");
execSync("npx nuxt generate", { cwd: "apps/dashboard", stdio: "inherit", env: { ...process.env, WAITWELL_DEMO: "1", NUXT_APP_BASE_URL: base } });

rmSync("site", { recursive: true, force: true });
cpSync("apps/dashboard/.output/public", "site", { recursive: true, dereference: true });
mkdirSync("site/widget", { recursive: true });
cpSync("apps/widget/dist", "site/widget", { recursive: true });
writeFileSync("site/widget/index.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Waitwell: join the line</title><style>body{margin:0}</style></head>
<body><waitwell-widget location="harbour-street" demo></waitwell-widget>
<script type="module" src="./waitwell-widget.js"></script></body></html>
`);
writeFileSync("site/.nojekyll", "");
console.log("site/ ready");
