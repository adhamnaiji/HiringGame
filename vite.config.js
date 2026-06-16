// vite.config.js
// Minimal config — Vite works out of the box for our project.
// We only specify the root and the output directory explicitly
// so the paths are predictable.

import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',           // index.html lives at the project root
  build: {
    outDir: 'dist',    // production build goes into /dist
    sourcemap: true,   // keep sourcemaps for debugging
  },
});