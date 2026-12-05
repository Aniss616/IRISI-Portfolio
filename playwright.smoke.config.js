import { defineConfig } from '@playwright/test';
import config from './playwright.config.js';

// Smoke runs against an explicitly built production bundle only.
export default defineConfig({
  ...config,
  grep: /@smoke/,
  projects: config.projects.filter(project => project.name === 'chromium-production'),
  webServer: [{
    ...config.webServer[0],
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort'
  }]
});
