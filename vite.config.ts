import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// configure-pages supplies the correct prefix for repository and root Pages sites.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
