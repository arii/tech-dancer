# Release Process

This repository releases with [Release Please](https://github.com/googleapis/release-please).
There is no manual version-bump, asset-build, or draft-release step, and no
`boomtick-pkg/` tree in this repository: the `td` CLI and MCP server live in
the standalone [arii/boomtick](https://github.com/arii/boomtick) package
(see `README.md`). Boomtick releases follow that repository's own process.

## How a release happens

1. Land changes on `main` with Conventional Commit messages
   (`fix:`, `feat:`, `chore:` …). Release Please reads these to compute the
   next version and changelog entries.
2. The `Release Please` workflow (`.github/workflows/release-please.yml`,
   config `release-please-config.json`, state `.release-please-manifest.json`)
   maintains an open release PR titled `chore(main): release tech-dancer <VERSION>`
   with the version bump and `CHANGELOG.md` update.
3. Reviewing and merging that release PR creates the GitHub release and tag.
   That is the whole release: nothing to build, attach, or publish by hand.

## Before merging a release PR

- Confirm the version bump matches the changes since the last release
  (Release Please derives it from commit types).
- Confirm CI is green on the release PR.

## Non-goals

- Automating npm registry publishing (this is an internal site).
- Automating PyPI index deployment (the Boomtick CLI is released from its
  own repository).
