import eslint from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import gitignore from 'eslint-config-flat-gitignore';
import prettier from 'eslint-config-prettier/flat';
import perfectionist from 'eslint-plugin-perfectionist';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import { mapValues } from 'lodash-es';
import tseslint from 'typescript-eslint';

const customGroups = [{ elementNamePattern: '^(?:id)$', groupName: 'top', selector: 'property' }];

const eslintConfig = defineConfig([
  gitignore(),
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  reactRefresh.configs.vite,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: {
      globals: globals.browser,
      // NOTE: This is required for type-aware linting
      parserOptions: {
        projectService: true,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    extends: [tseslint.configs.disableTypeChecked],
    files: ['**/*.js'],
  },
  {
    ...vitest.configs.recommended,
    files: ['**/*.test.{ts,tsx}'],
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
      'perfectionist/sort-imports': [
        'warn',
        { newlinesBetween: 0, tsconfig: { filename: 'tsconfig.app.json', rootDir: '.' } },
      ],
      'perfectionist/sort-interfaces': ['warn', { customGroups, groups: ['top'] }],
      'perfectionist/sort-jsx-props': 'off',
      'perfectionist/sort-objects': ['warn', { customGroups, groups: ['top'] }],
      'react/jsx-sort-props': ['warn', { callbacksLast: true, reservedFirst: true }],
    },
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
    },
  },
  prettier,
]);

export default eslintConfig;
