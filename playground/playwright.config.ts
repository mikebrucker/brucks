import { defineConfig, devices } from "@playwright/test";

/**
 * `npm test`: serves the playground on its own port (5173 stays free for `npm start`) and runs
 * `e2e/` in Chromium and Firefox. Install the browsers once: `npx playwright install --only-shell chromium firefox`.
 */
export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  reporter: "list",
  fullyParallel: true,
  use: { baseURL: "http://localhost:5199", locale: "en-US" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  ],
  webServer: {
    command: "npx vite --port 5199 --strictPort",
    url: "http://localhost:5199/en",
    reuseExistingServer: true,
  },
});
