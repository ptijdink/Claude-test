// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
  },
  js.configs.recommended,
  {
    // Type-checked linting for the actual project source and tests only —
    // root-level *.config.* files aren't part of tsconfig.json's include
    // and don't need type-aware rules.
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': 'error',
      'no-console': 'warn',
    },
  },
  {
    // Root config files: plain (non-type-checked) TS/JS linting.
    files: ['*.config.js', '*.config.ts'],
    extends: [...tseslint.configs.recommended],
  },
  eslintConfigPrettier,
);
