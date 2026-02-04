import eslint from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import gitignore from 'eslint-config-flat-gitignore';
import prettier from 'eslint-config-prettier/flat';
import perfectionist from 'eslint-plugin-perfectionist';
import { defineConfig } from 'eslint/config';
import { mapValues } from 'lodash-es';
import tseslint from 'typescript-eslint';

const customGroups = [{ elementNamePattern: '^(?:id)$', groupName: 'top', selector: 'property' }];

const eslintConfig = defineConfig([
  gitignore(),
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    // NOTE: This is required for type-aware linting
    languageOptions: { parserOptions: { projectService: true } },
  },
  {
    extends: [tseslint.configs.disableTypeChecked],
    files: ['**/*.js'],
  },
  {
    ...vitest.configs.recommended,
    files: ['**/*.test.ts'],
  },
  {
    ...perfectionist.configs['recommended-natural'],
    rules: mapValues(perfectionist.configs['recommended-natural'].rules, ([_, options]) => [
      'warn',
      options,
    ]),
  },
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { destructuredArrayIgnorePattern: '^_' }],
      'perfectionist/sort-imports': ['warn', { newlinesBetween: 0, tsconfig: { rootDir: '.' } }],
      'perfectionist/sort-interfaces': ['warn', { customGroups, groups: ['top'] }],
      'perfectionist/sort-objects': ['warn', { customGroups, groups: ['top'] }],
    },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
    },
  },
  prettier,
]);

export default eslintConfig;
