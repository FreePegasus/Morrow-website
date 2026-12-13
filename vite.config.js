import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the same config work locally (default "/") and on
// GitHub Pages project sites, which are served from a sub-path.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
