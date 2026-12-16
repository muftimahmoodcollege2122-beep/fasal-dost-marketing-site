import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  webServer: { command: "npm run build && npm run start", url: "http://localhost:3000/en", reuseExistingServer: true, timeout: 180_000 },
  use: { baseURL: "http://localhost:3000" },
});
