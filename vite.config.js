import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, searchForWorkspaceRoot } from 'vite';
import nunjucksHtml from './build/vite-plugin-nunjucks.js';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(projectRoot, 'src');

export default defineConfig({
  root: srcDir,
  publicDir: path.resolve(projectRoot, 'public'),
  appType: 'spa',

  plugins: [
    nunjucksHtml({
      root: srcDir,
      data: {
        siteName: 'Hancok',
        siteDescription:
          'Hancok — a premium gaming community, store, and esports experience.',
        year: new Date().getFullYear(),
      },
    }),
  ],

  resolve: {
    alias: {
      '@': srcDir,
    },
  },

  server: {
    fs: {
      allow: [searchForWorkspaceRoot(projectRoot), projectRoot],
    },
  },

  build: {
    outDir: path.resolve(projectRoot, 'dist'),
    emptyOutDir: true,
    target: 'es2020',
    assetsDir: 'assets',
    cssCodeSplit: false,
    sourcemap: false,
  },

  css: {
    devSourcemap: true,
  },

  optimizeDeps: {
    include: ['gsap', 'gsap/ScrollTrigger', 'lenis'],
  },
});
