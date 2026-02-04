import { defineConfig } from 'tsdown';

export default defineConfig((options) => ({
  entry: ['./src/app/main.ts'],
  onSuccess: options.watch ? 'node --env-file-if-exists=.env ./dist/main.mjs' : undefined,
}));
