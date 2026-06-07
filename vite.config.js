import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './client/src/tests/setup.js',
    exclude: ['node_modules/**', 'dist/**', 'tests/e2e/**'],
    coverage: {
      include: ['server/services/**/*.js', 'server/models/**/*.js', 'client/src/App.jsx'],
      reporter: ['text', 'html', 'lcov'],
      thresholds: {
        lines: 85,
        functions: 85,
        branches: 75,
        statements: 85
      }
    }
  },
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
      '/docs': 'http://localhost:4000'
    }
  }
});
