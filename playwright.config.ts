import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Time limit for each test. The flows are long and run against the live site.
  timeout: 120_000,
  reporter: 'html',
  use: {
    baseURL: 'https://www.demoblaze.com',
    // Records every test but keeps the video only when the test fails.
    video: { mode: 'retain-on-failure', size: { width: 1920, height: 1080 } },
  },
  projects: [
    {
      name: 'chromium-desktop',
      use: {
        ...devices['Desktop Chrome'],
        // Must come after the device preset, which sets its own viewport.
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],
});
