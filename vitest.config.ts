import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['0*/**/*.test.ts'],
    coverage: { include: ['0*/src/**/*.ts'], exclude: ['**/demo.ts'] },
  },
});
