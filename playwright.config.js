import { defineConfig, devices } from '@playwright/test';

const previewUrl = 'http://127.0.0.1:4173';
const developmentUrl = 'http://127.0.0.1:5173';
const fixtureUrl = 'http://127.0.0.1:4174/tests/e2e/fixtures/components.html';
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  // The full-page WebGL checks share the browser's GPU process.
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: 'list',
  outputDir: './test-results',
  expect: { timeout: 7000 },
  use: {
    // Light OS preference is emulated on purpose: the suite proves dark-first
    // rendering still wins on a first visit, and tests that want light select it.
    colorScheme: 'light',
    baseURL: previewUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  webServer: [
    {
      command: `${process.env.IRISI_PREBUILT ? '' : 'npm run build && '}npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`,
      url: previewUrl,
      reuseExistingServer: !isCI,
      timeout: 120000
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
      url: developmentUrl,
      reuseExistingServer: !isCI,
      timeout: 120000
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 4174 --strictPort',
      url: fixtureUrl,
      reuseExistingServer: !isCI,
      timeout: 120000
    }
  ],
  projects: [
    {
      name: 'chromium-production',
      testMatch: ['**/site.spec.js', '**/lang.spec.js', '**/black-screen.spec.js', '**/phase02.spec.js', '**/theme.spec.js', '**/cursor.spec.js', '**/issues-12-14.spec.js'],
      use: { ...devices['Desktop Chrome'], baseURL: previewUrl }
    },
    {
      name: 'chromium-development',
      testMatch: ['**/lang.spec.js', '**/black-screen.spec.js', '**/phase02.spec.js', '**/theme.spec.js', '**/cursor.spec.js'],
      use: { ...devices['Desktop Chrome'], baseURL: developmentUrl }
    },
    {
      name: 'chromium-interactions',
      testMatch: '**/interactions.spec.js',
      use: { ...devices['Desktop Chrome'], baseURL: previewUrl }
    }
  ]
});
