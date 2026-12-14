import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  workspaces: {
    ".": {
      entry: ['api/**/*.ts', 'scripts/*.ts', 'scripts/**/*.mjs', 'tests/unit/**/*.{test,spec}.ts'],
      project: ['api/**/*.ts', 'src/**/*.{ts,tsx}', 'scripts/**/*.{ts,mjs}'],
      ignore: [
        'src/features/services/IntakeForm.tsx', // Tracked in #4943.
      ],
      ignoreDependencies: [
        'tw-animate-css',
        'dependency-cruiser',
        'fallow', // Invoked via execSync in scripts/file-tech-debt-issues.mjs.
        'hast', // Transitive type-only import via rehype/unist in src/lib/affiliateLinks.ts.
      ],
    }
  },
  rules: {
    duplicates: 'off',
  },
  ignoreBinaries: ['python3', 'semgrep', 'pylint', 'mypy', 'td'],
  ignoreExportsUsedInFile: true,
};

export default config;
