import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MIME_TYPES: Record<string, string> = {
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.md': 'text/markdown; charset=utf-8',
};

function serveStaticSubdir(req: IncomingMessage, res: ServerResponse, rootDir: string, prefix: string): boolean {
  const urlPath = (req.url || '').split('?')[0];
  if (!urlPath.startsWith(prefix)) return false;

  const relPath = decodeURIComponent(urlPath.slice(prefix.length));
  const targetDir = path.resolve(rootDir, prefix.replace(/^\/|\/$/g, ''));
  const resolved = path.resolve(targetDir, relPath);

  if (!resolved.startsWith(targetDir + path.sep) && resolved !== targetDir) {
    res.statusCode = 403;
    res.end('Forbidden');
    return true;
  }

  if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    return false;
  }

  const ext = path.extname(resolved).toLowerCase();
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(resolved).pipe(res);
  return true;
}

function copyFilteredDir(srcDir: string, destDir: string): void {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === '.gitkeep') continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyFilteredDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function portfolioStaticAssetsPlugin(): Plugin {
  const repoRoot = __dirname;
  return {
    name: 'portfolio-static-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (serveStaticSubdir(req, res, repoRoot, '/data/')) return;
        if (serveStaticSubdir(req, res, repoRoot, '/assets/')) return;
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (serveStaticSubdir(req, res, path.join(repoRoot, 'dist'), '/data/')) return;
        if (serveStaticSubdir(req, res, path.join(repoRoot, 'dist'), '/assets/')) return;
        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(repoRoot, 'dist');
      if (!fs.existsSync(distDir)) return;

      const distDataDir = path.join(distDir, 'data');
      fs.mkdirSync(distDataDir, { recursive: true });
      const dataFile = path.join(repoRoot, 'data', 'portfolio-data.json');
      if (fs.existsSync(dataFile)) {
        fs.copyFileSync(dataFile, path.join(distDataDir, 'portfolio-data.json'));
      }

      copyFilteredDir(path.join(repoRoot, 'assets'), path.join(distDir, 'assets'));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), portfolioStaticAssetsPlugin()],
});
