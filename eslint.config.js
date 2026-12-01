import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier'
import boundaries from 'eslint-plugin-boundaries'

// Import rules for the data layer, shared by the blocks below.
// - supabase-js only in the client module and feature api/ folders, so
//   components and hooks never talk to the database directly.
// - The generated database.ts only in its overrides file, so the rest of
//   the app always gets the corrected types.
const supabaseImport = {
  name: '@supabase/supabase-js',
  message: "Import { supabase, unwrap } from '@/shared/lib/supabase' and call it from a feature api/ folder.",
}
const generatedTypesImport = {
  group: ['@/shared/types/database', '**/shared/types/database'],
  message: "Import from '@/shared/types/database.overrides', which applies the type corrections.",
}

export default tseslint.config(
  { ignores: ['dist', 'public/mockServiceWorker.js'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/**' },
        { type: 'shared', pattern: 'src/shared/**' },
        { type: 'feature', pattern: 'src/features/*', capture: ['featureName'] },
      ],
      'import/resolver': {
        typescript: {
          project: './tsconfig.app.json',
        },
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'no-restricted-imports': [
        'error',
        { paths: [supabaseImport], patterns: [generatedTypesImport] },
      ],
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            {
              from: { element: { type: 'app' } },
              allow: {
                to: { element: { types: { anyOf: ['app', 'shared', 'feature'] } } },
              },
            },
            {
              from: { element: { type: 'shared' } },
              allow: { to: { element: { type: 'shared' } } },
            },
            {
              from: { element: { type: 'feature' } },
              allow: {
                to: [
                  { element: { type: 'shared' } },
                  {
                    element: {
                      type: 'feature',
                      captured: { featureName: '{{ featureName }}' },
                    },
                  },
                ],
              },
            },
          ],
        },
      ],
    },
  },
  {
    // The client module, the auth provider and feature api/ folders may use
    // supabase-js directly (for the client and for its types).
    files: ['src/shared/lib/supabase/**', 'src/shared/lib/auth/**', 'src/features/*/api/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [generatedTypesImport] }],
    },
  },
  {
    // The overrides file is the one place that reads the generated types.
    files: ['src/shared/types/database.overrides.ts'],
    rules: {
      'no-restricted-imports': ['error', { paths: [supabaseImport] }],
    },
  },
  prettier,
)