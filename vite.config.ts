import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const apiTarget = process.env.VITE_API_TARGET || 'http://127.0.0.1:3010';

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react()],
  define: {
    __FANCYDAYS_URL__: JSON.stringify(
      process.env.VITE_FANCYDAYS_URL || (mode === 'development' ? 'http://127.0.0.1:5174/fancydays' : '/fancydays'),
    ),
    __STOCK_ANALYSIS_URL__: JSON.stringify(
      process.env.VITE_STOCK_ANALYSIS_URL || 'https://stock.chaoswon.club',
    ),
    __BEST_WISHES_URL__: JSON.stringify(
      process.env.VITE_BEST_WISHES_URL || 'https://best-wishes.chaoswon.club',
    ),
    __CCFINGERPRINT_URL__: JSON.stringify(
      process.env.VITE_CCFINGERPRINT_URL || 'https://llm.chaoswon.club',
    ),
  },
  build: {
    assetsDir: 'portal-assets',
  },
  server: {
    host: '127.0.0.1',
    port: 5175,
    strictPort: true,
    proxy: {
      '/api': { target: apiTarget, changeOrigin: true },
      '/fonts': { target: apiTarget, changeOrigin: true },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.ts'],
  },
}));
