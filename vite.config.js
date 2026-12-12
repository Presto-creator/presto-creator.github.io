import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.dirname(new URL(import.meta.url).pathname);

// The React source lives in app/. `npm run build` writes the finished site
// (index.html + static/) to the repository root, which GitHub Pages serves.
// In dev, images/ and PhoenixAZBrochure/ are served straight from the root.
const serveRootFolders = () => ({
  name: 'serve-root-folders',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = decodeURIComponent((req.url || '').split('?')[0]);
      if (!/^\/(images|PhoenixAZBrochure)\//.test(url)) return next();
      const file = path.join(repoRoot, url);
      if (!file.startsWith(repoRoot) || !fs.existsSync(file)) return next();
      const types = { '.jpg': 'image/jpeg', '.png': 'image/png', '.PNG': 'image/png', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
      res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    });
  }
});

export default defineConfig({
  root: 'app',
  base: './',
  publicDir: false,
  plugins: [react(), serveRootFolders()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'static',
    chunkSizeWarningLimit: 900
  }
});
