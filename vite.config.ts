import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));

// The React + TypeScript source lives in app/. `npm run build` writes the
// finished site (index.html + static/) to the repository root, which GitHub
// Pages serves. In dev, images/ and PhoenixAZBrochure/ come from the root.
const serveRootFolders = () => ({
  name: 'serve-root-folders',
  configureServer(server: import('vite').ViteDevServer) {
    server.middlewares.use((req, res, next) => {
      const url = decodeURIComponent((req.url || '').split('?')[0]);
      if (!/^\/(images|PhoenixAZBrochure)\//.test(url)) return next();
      const file = path.join(repoRoot, url);
      if (!file.startsWith(repoRoot + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return next();
      const types: Record<string, string> = {
        '.jpg': 'image/jpeg',
        '.png': 'image/png',
        '.PNG': 'image/png',
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript'
      };
      res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    });
  }
});

// GitHub Pages can't send security headers, so the built pages carry them as
// meta tags: scripts only from this site, no plugins or framing tricks, and a
// referrer policy that doesn't leak full URLs to other sites. Build only, so
// Vite's dev server (which injects inline scripts) keeps working.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests'
].join('; ');
const securityMeta = () => ({
  name: 'security-meta',
  apply: 'build' as const,
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' as const },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' as const }
  ]
});

export default defineConfig({
  root: 'app',
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss(), serveRootFolders(), securityMeta()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'static',
    rollupOptions: {
      input: {
        main: path.join(repoRoot, 'app/index.html'),
        projects: path.join(repoRoot, 'app/projects.html')
      }
    },
    chunkSizeWarningLimit: 1200
  }
});
