import { defineConfig } from "vitest/config";
// Test files share one database, so they run one after another.
export default defineConfig({ test: { include: ["test/**/*.test.ts"], testTimeout: 20000, fileParallelism: false } });
