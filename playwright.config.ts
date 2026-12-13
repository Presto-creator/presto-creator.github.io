import { defineConfig, devices } from '@playwright/test';

// `npm test` builds nothing: run `npm run build` first. Tests serve the built
// site from the repo root. Set CHROMIUM_PATH to use a Chromium you already have.
const executablePath = process.env.CHROMIUM_PATH || undefined;
const launchOptions = executablePath
  ? {
      executablePath,
      args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    }
  : {};

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  reporter: [['list']],
  webServer: {
    command: 'npx vite preview --port 4321 --strictPort',
    port: 4321,
    reuseExistingServer: true
  },
  use: { baseURL: 'http://localhost:4321/', launchOptions },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, launchOptions } },
    { name: 'phone', use: { ...devices['Pixel 7'], launchOptions } }
  ]
});
