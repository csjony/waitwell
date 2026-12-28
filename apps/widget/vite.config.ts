import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// Builds one file, waitwell-widget.js, that defines the <waitwell-widget> custom element.
export default defineConfig({
  plugins: [svelte({ compilerOptions: { customElement: true } })],
  base: "./",
  build: {
    lib: { entry: "src/main.ts", formats: ["es"], fileName: () => "waitwell-widget.js" },
    target: "es2022",
  },
  test: { environment: "jsdom", include: ["test/**/*.test.ts"] },
  resolve: process.env.VITEST ? { conditions: ["browser"] } : undefined,
});
