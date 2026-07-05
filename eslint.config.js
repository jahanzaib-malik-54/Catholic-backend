import js from '@eslint/js';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
    js.configs.recommended,
    prettierConfig,
    {
        ignores: ['node_modules/**', 'dist/**', 'build/**', '.env'],
        plugins: {
            prettier: prettierPlugin,
        },
        rules: {
            'prettier/prettier': 'error',
            'no-unused-vars': 'warn',
            'no-console': 'off',
            'max-len': ['error', { code: 140 }],
        },
        languageOptions: {
            globals: {
                console: 'writable',
                process: 'readonly',
                URL: 'readonly',
            },
        },
    },
];
