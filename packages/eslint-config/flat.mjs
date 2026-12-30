import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import nextPlugin from '@next/eslint-plugin-next'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import globals from 'globals'

/**
 * 共享 flat 配置（ESLint 9 / Next 15）。
 *
 * 之所以不用 eslint-config-next：它到现在仍只发 eslintrc 形态，
 * 而且把 @typescript-eslint@6 钉死在里面 —— 6.x 在 ESLint 9 下会
 * `context.getScope is not a function` 直接崩。这里直接组合各插件，
 * next 规则仍走 @next/eslint-plugin-next 的 coreWebVitals。
 */
export default tseslint.config(
  {
    ignores: [
      '**/.next/**',
      '**/dist/**',
      '**/build/**',
      '**/coverage/**',
      '**/storybook-static/**',
      '**/node_modules/**',
      '**/next-env.d.ts',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  nextPlugin.flatConfig.coreWebVitals,
  {
    files: ['**/*.{js,jsx,mjs,ts,tsx}'],
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
    },
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      // 存量文件（kv-store / supabase-store）仍在用 @ts-ignore；迁到 @ts-expect-error
      // 需要逐个确认该行确实报错，单独排期，这里先降为 warn 保持可见
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
)
