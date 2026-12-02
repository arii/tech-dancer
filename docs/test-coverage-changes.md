# Test coverage changes: unit test removal (Issue #4950)

Per Ari’s Nov 27 rule, CI gating is limited to **functional integration (Playwright E2E)**. This repo previously had several unit test files that asserted specific internal behaviors/outputs. Those unit tests were removed from CI gating and the files were deleted.

This document records what **explicit assertions were removed** so we don’t implicitly claim the E2E suite covers them.

## Removed unit test file: `src/affiliate-tool.test.ts`

This file asserted behavior for an Amazon affiliate-link normalization utility. The following coverage was removed:

- **Affiliate tag handling**
  - Unset/default environment tag behavior.
  - Custom environment tag behavior.

- **URL normalization for Amazon domains and paths**
  - `amazon.com/dp/...`
  - `amazon.com/gp/product/...`
  - Mobile URLs (e.g. `smile.amazon.com` / `m.amazon.com` patterns as present in tests)
  - URLs with existing affiliate tag
  - Search-page URLs
  - `link.amazon.*` URLs
  - `a.co` short URLs

- **Non-Amazon behavior**
  - Non-Amazon URLs are unchanged (both with explicit and default tags).

- **ASIN extraction**
  - Extract ASIN from `dp`, `gp/product`, mobile, and lowercase inputs.
  - Return `null` for non-Amazon, search, and invalid-ASIN inputs.

- **Slugification**
  - Slugify spaces and punctuation.

## Removed unit test file: `src/lib/__tests__/generate-assets.test.ts`

This file mocked the filesystem and asserted behavior of token extraction used by the asset generation script.

Removed coverage included:

- Nested CSS variables resolution produced exactly:
  - `heroAccent = #22d3ee`
  - `accentPurple = #8b5cf6`
  - `rawColorBg = #020617`
- Missing token file returns `null`.

## Removed unit test file: `src/lib/__tests__/variants.test.ts`

This file asserted specific class-name outputs from variant/config helpers.

Removed coverage included assertions for:

- Default transition + reduced-motion class behaviors across variants:
  - `button`, `actionButton`, `card`, `filterButton`, `tag`, `journal.card`, `journal.shareAction`, `journal.tag`, `journal.navLink`, `listRow`
- Empty base and undefined-config outputs.
- Reduced-motion output for the `test` base.
- Repeated `active=true` results containing `is-active` and default transitions.

## Notes

- No replacement unit tests were added as part of this change.
- The CI gate remains the Playwright E2E suite (`pnpm run test:e2e`).
