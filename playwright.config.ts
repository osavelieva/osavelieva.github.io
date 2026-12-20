import { defineConfig, devices } from "@playwright/test";

const ci = !!process.env.CI;

/** Tests run against the production build; run `npm run build` first. */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [["github"], ["list"]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4173",
    channel: ci ? undefined : "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        channel: ci ? undefined : "chrome",
      },
    },
    {
      name: "phone",
      use: {
        ...devices["Pixel 7"],
        channel: ci ? undefined : "chrome",
      },
    },
    {
      name: "small-phone",
      use: {
        ...devices["iPhone 14"],
        defaultBrowserType: "chromium",
        channel: ci ? undefined : "chrome",
      },
    },
  ],
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !ci,
  },
});
