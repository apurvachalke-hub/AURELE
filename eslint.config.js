import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist', 'node_modules'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_' }],
      'react-refresh/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
          // Context files export a Provider and its hook together.
          allowExportNames: ['useCart', 'useTheme', 'ease', 'useReserve', 'postUrl', 'shortName', 'useSpecsState', 'splitValue'],
        },
      ],
    },
  },
  {
    // React Three Fiber animates three.js objects by mutating them inside
    // useFrame (60fps, outside React's render cycle). This is R3F's documented
    // pattern, so the React Compiler immutability rule does not apply here.
    files: ['src/components/three/**/*.{js,jsx}'],
    rules: { 'react-hooks/immutability': 'off' },
  },
  {
    files: ['vite.config.js', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
  },
];
