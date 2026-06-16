// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  // Replace 'job-application-runner' with your exact repository name
  base: '/HiringGame',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});