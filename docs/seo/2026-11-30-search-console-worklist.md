# Search Console worklist - Nov 30, 2026 analysis

Source: Search Console data for Aug 30 - Nov 26, 2026 (16 clicks / 549
impressions / 2.9% CTR / average position 9.3). 27 of 79 submitted pages
indexed; 33 crawled but not indexed (including /blog and /research).

Each item below was verified against the live site and the repo before being
written here.

## 1. Broken URLs (404s and redirect errors)

Verified live on Dec 1, 2026:

- `https://boomtick.blog/blog/2026-04-20-stop-wasting-vercel-credits-deploy-every-branch-to-github-page`
  returns 404. No recoverable original content was found (no Wayback
  snapshots; the file was not found in the history available locally). Fixed with a
  permanent redirect in vercel.json to
  `/blog/2026-04-18-github-actions`, the closest live post on the same
  topic (CI/CD and deploys). If the original post is recovered, restore the
  file at `content/posts/2026-04-20-stop-wasting-vercel-credits-deploy-every-branch-to-github-page.md`
  and delete the redirect.
- `https://boomtick.blog/events/jack-and-jill-orama` returns 404. /events/*
  pages are runtime SPA routes (excluded from stubs and sitemap by design in
  src/lib/routes-discovery.ts), and no recoverable event content was found.
  Fixed with a permanent redirect to `/events`, which is the live events
  listing. If the event page is rebuilt, restore it and delete the redirect.
- `/gear/2024-06-01-charging-cables` was reported as a 404 but is live (200)
  today. The file exists at content/resources/2024-06-01-charging-cables.md.
  No fix needed; the report was stale.
- The Search Console "page with redirect" entry for
  `http://boomtick.blog/blog` is the correct http -> https 308 upgrade, not
  an error. No fix needed.

## 2. /about title and description

Search Console showed /about with the generic crawler title "About |
BoomTick.blog" and the site-wide description. The prerendered stub now
serves the same meta as the runtime SEO component
(src/features/profile/ArielProfile.tsx): title "About Ariel Anders |
Roboticist & WCS Dancer" and a description that names Ariel, WCS, robotics,
and BoomTick.

## 3. Crawled but not indexed: deepen in place

33 pages are crawled but not indexed, including /blog and /research. These
pages need more original, specific content in Ariel's own voice - edits made
in place on the existing pages, no new filler pages, no consolidation. This
is writing work for Ariel's voice and is not part of this change set; the
list of affected pages comes from the Search Console coverage report.

## 4. /gear/* item pages stay out of the sitemap

Deliberate, verified in src/lib/routes-discovery.ts (gear item pages are
short product notes; indexed pages should be the long-form articles). No
change.

## 5. Drawer organizer gear entry

The Amazon drawer-organizer entry (ASIN B095HG3CVN) gets its own affiliate
entry and gear post, following the same pattern as the other gear posts
(content/resources/, affiliateIds into src/data/affiliates.json, commentary
from Ariel's affiliate sheet). Handled in a separate PR.

## 6. Credit-card series drafts

The credit-card draft posts stay as drafts for Ariel's edit pass. No changes
here.
