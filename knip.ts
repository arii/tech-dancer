import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  workspaces: {
    ".": {
      entry: ['scripts/*.ts', 'scripts/**/*.mjs', 'tests/unit/**/*.{test,spec}.ts'],
      project: ['src/**/*.{ts,tsx}', 'scripts/**/*.{ts,mjs}'],
      ignoreDependencies: [
        'tw-animate-css',
        'dependency-cruiser',
        'fallow', // Invoked via execSync in scripts/file-tech-debt-issues.mjs.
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
