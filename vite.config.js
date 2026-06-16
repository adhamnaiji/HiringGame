// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  // Replace 'job-application-runner' with your exact repository name
  base: 'https://github.com/adhamnaiji/HiringGame',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});