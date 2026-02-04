import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  test: {
    browser: {
      enabled: true,
      // NOTE: Comment the line below to see a browser preview of the tests in Vitest UI
      headless: true,
      instances: [{ browser: 'chromium' }],
      provider: playwright(),
      viewport: { height: 500, width: 500 },
    },
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      provider: 'istanbul',
    },
    include: ['**/*.test.{ts,tsx}'],
    setupFiles: ['test/vitest.setup.ts'],
    testTimeout: 5000,
  },
});
