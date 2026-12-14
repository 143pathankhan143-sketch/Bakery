import js from '@eslint/js'
import globals from 'globals'
import babelParser from '@babel/eslint-parser'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

/**
 * Flat ESLint config.
 *
 * TypeScript files are parsed with @babel/eslint-parser + preset-typescript
 * because typescript-eslint does not yet support TypeScript 7
 * (typescript-eslint/typescript-eslint#10940). When that lands, the babel
 * parser block below can be swapped for `tseslint.configs.recommended`.
 */
export default [
  { ignores: ['dist/', 'dist-base-test/', 'node_modules/', 'public/'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: ['@babel/preset-typescript', '@babel/preset-react'],
        },
      },
      globals: { ...globals.browser },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // Unused vars/imports in TypeScript are caught by `tsc --noEmit`
      // (tsconfig enables noUnusedLocals/noUnusedParameters); the babel parser
      // cannot tell type-only imports apart, so core no-unused-vars stays off here.
      'no-unused-vars': 'off',
      'no-undef': 'off',
    },
  },
  {
    files: ['scripts/**/*.mjs', '*.config.js', 'eslint.config.js'],
    languageOptions: {
      // Playwright scripts run in Node but their page.evaluate callbacks use browser globals.
      globals: { ...globals.node, ...globals.browser },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    // Node-side TypeScript configs: parsed for syntax; unused-var duty is `tsc`.
    files: ['*.config.ts'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: ['@babel/preset-typescript'],
        },
      },
      globals: { ...globals.node },
    },
    rules: {
      'no-unused-vars': 'off',
      'no-undef': 'off',
    },
  },
]
