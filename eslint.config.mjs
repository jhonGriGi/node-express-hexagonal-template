// eslint.config.mjs
import antfu from '@antfu/eslint-config';

export default antfu({
    typescript: true,
    formatters: true,
    markdown: false,
    yaml: false,
    stylistic: {
        semi: true,
        indent: 4,
        quotes: 'single',
    },
    ignores: [
        '*.md',
        '*.yaml',
        '*.yml',
        'dist/',
        'coverage/',
        'node_modules/',
        'buildspec/',
    ],
    rules: {
        'unicorn/filename-case': ['error', {
            case: 'kebabCase',
            ignore: ['README.md'],
        }],
        'node/prefer-global/process': 'off',
    },
});
