import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', testMatch: '**/*.spec.ts', workers: 1, retries: 0, timeout: 30_000,
  reporter: 'list', outputDir: 'artifacts/ui-results',
  use: { baseURL: 'http://localhost:8095', viewport: { width: 390, height: 844 }, locale: 'tr-TR', screenshot: 'only-on-failure' },
  webServer: { command: 'node tools/serve.cjs', url: 'http://localhost:8095', reuseExistingServer: false, timeout: 15000 },
});
