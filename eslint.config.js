const angular = require('angular-eslint');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  { ignores: ['server/src/generated/**'] },
  { files: ['server/**/*.ts'], extends: tseslint.configs.recommended },
  {
    files: ['src/**/*.ts'],
    extends: angular.configs.tsRecommended,
    languageOptions: { parser: tseslint.parser },
    processor: angular.processInlineTemplates,
    rules: {
      // Ionic pages rely on Zone.js for timer callbacks and navigation hooks.
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@angular-eslint/prefer-standalone': 'off',
      '@angular-eslint/component-class-suffix': ['error', { suffixes: ['Page', 'Component'] }],
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'app', style: 'kebab-case' }],
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'app', style: 'camelCase' }],
    },
  },
  {
    files: ['src/**/*.html'],
    extends: angular.configs.templateRecommended,
  },
);
