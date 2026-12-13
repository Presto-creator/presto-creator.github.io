// Runs Lighthouse on the built site and prints the four category scores.
// Usage: npm run build && npm run lighthouse   (set CHROMIUM_PATH to pick a browser)
import fs from 'node:fs';
import { preview } from 'vite';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const port = 4322;
const server = await preview({ preview: { port, strictPort: true }, logLevel: 'error' });
const formFactor = process.argv.includes('--desktop') ? 'desktop' : 'mobile';
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROMIUM_PATH || undefined,
  chromeFlags: ['--headless=new', '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader']
});
try {
  const config =
    formFactor === 'desktop' ? (await import('lighthouse/core/config/desktop-config.js')).default : undefined;
  const result = await lighthouse(
    `http://localhost:${port}/index.html`,
    { port: chrome.port, output: 'html', logLevel: 'error' },
    config
  );
  const scores = Object.fromEntries(
    Object.entries(result.lhr.categories).map(([k, v]) => [k, Math.round((v.score ?? 0) * 100)])
  );
  fs.mkdirSync('lighthouse', { recursive: true });
  fs.writeFileSync(`lighthouse/report-${formFactor}.html`, result.report);
  console.log(formFactor, JSON.stringify(scores));
} finally {
  await chrome.kill();
  await server.close();
}
