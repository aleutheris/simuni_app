/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base './' keeps asset URLs relative so the static build works from any
// GitHub Pages repo-subpath without hardcoding the repo name (ADR-260001).
// Override with BASE_PATH when a fixed absolute base is required.
export default defineConfig({
  base: process.env.BASE_PATH ?? './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/test/**',
        'src/**/types.ts', // pure interfaces — no runtime to execute
        'src/**/index.ts', // re-export barrels
        'src/main.tsx',
        'src/vite-env.d.ts',
      ],
    },
  },
});
