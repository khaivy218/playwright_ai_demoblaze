import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  use: {
    baseURL: 'https://www.demoblaze.com',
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
