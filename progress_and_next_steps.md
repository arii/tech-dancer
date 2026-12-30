# WCS Navigator — Progress & CLI Failure Ledger

This document tracks implementation milestones, UX discoveries, and the CLI/Gateway Failure Ledger in accordance with repository agent rules.

---

## 1. CLI & Gateway Failure Ledger

| Date / Time | Subsystem / Component | Issue Observed | Root Cause | Remediation & Status |
| :--- | :--- | :--- | :--- | :--- |
| **2026-12-30** | Agent tooling and runtime | Fresh clone lacked Boomtick MCP, `td`, and `.agent-context.json`; default Node was v22.24.0 instead of the pinned 24.16.0. | Sandbox tooling did not match the repository contract. | Used a checksum-verified standalone Node 24.16.0 binary in `/tmp`, generated context with `pnpm run agent:prime`, and used the session GitHub connector and local Git fallback. No runtime contract files changed. |
| **2026-12-30** | Playwright verification | The default preview webServer timed out; the full suite later reported external Google Fonts/Tag Manager `ERR_EMPTY_RESPONSE` failures. | Sandbox startup and outbound network access did not match the test environment. | Used a manual loopback-only preview. The focused About test passed; the full suite had 129 passed, 6 skipped, and 8 failed, with the external-request failures also reproduced on the untouched base commit. |
| **2026-12-14** | Developer review CLI (#5042) | `td ai review` returned `No such command 'ai'`. | The current CLI exposes issue review as `review-issue`, not as a grouped PR review command. | Use `td review-issue` or MCP `review_issue` from a checked issue worktree. |
| **2026-11-18** | Audit session tooling | `boomtick-mcp`, `td`, and `.agent-context.json` were absent at startup. | Fresh clone had no agent setup. | Installed `boomtick-cli`, enabled `.githooks`, and ran `pnpm run agent:prime`; used built-in Devin Git tools and `gh` for operations without an available MCP tool. |
| **2026-08-28 18:45** | FastAPI Backend CORS | `TypeError: Failed to fetch` on preview port 4173 | `ALLOWED_ORIGINS` was restricted to port 5173 / production domain. | **Resolved**: Added regex pattern matching `^https?://(localhost\|127\.0\.0\.1)(:\d+)?$` in `wcs_navigator_api/main.py` and expanded allowed origins in `config.py`. |
| **2026-08-28 18:55** | Questionnaire Division Sync | Answering "Intermediate" still displayed "Novice Strictly Prelims" in results | Boogie by the Bay preset mock data had static session titles and staging labels hardcoded to Novice. | **Resolved**: Implemented `adaptTraceToUserPreferences()` in `scheduleRuleEngine.ts` to dynamically rewrite prelim titles, staging calls, and justifications to match user's chosen division. |
| **2026-08-28 18:58** | Profile Assumption | Generated header displayed "Profile: INTERMEDIATE LEAD" without role confirmation | `activeRole` state was defaulted to `'lead'`. | **Resolved**: Initialized `activeRole` to empty string `''` and updated `AgentMindTrace` / `AgentGenerationTransition` to only show confirmed user inputs (e.g. `Profile: INTERMEDIATE`). |
| **2026-08-28 19:02** | Venue Logistics Mapping | Custom uploaded Boogie PDF displayed San Jose / SJC logistics | `FlightBufferTimeline.tsx` had a fallback `\|\| 'south-bay-dance-fling'` for unmatched event names. | **Resolved**: Improved token fuzzy matching for `boogie` (SFO), `south-bay` (SJC), `halloween` (SNA), `open` (BUR), `after-party` (SNA), and `aloha` (OGG - Kahului Maui). Unmatched custom events now fall back to `DEFAULT_LOGISTICS`. |
| **2026-08-28 19:06** | URL Ingestion Box UX & Validation | Trailing character (e.g. `...0970.pdfy`) in URL input box caused fetch failure; low contrast in text box made typo hard to see | The URL input lacked auto-trimming and visual contrast, allowing trailing typos from clipboard/keyboard to corrupt the fetch request. | **Documented for UX polish**: Add `.trim()` sanitization, clear URL validation regex, and higher contrast font styling in the URL input component. |
| **2026-08-28 19:06** | Fallback UX Disambiguation | Upload failure allowed proceeding with synthesized draft data for a different event without hard stop | When live parsing fails, the heuristic engine synthesizes a baseline draft using the filename/URL, which can confuse users if they expect an exact parse. | **Documented for UX polish**: Make the choice explicit on upload failure: either explicitly accept the AI-synthesized draft for the uploaded event OR switch to a verified 2026 California preset. |
| **2026-10-22 07:47** | boomtick-mcp (`github_get_pr_reviews`, `github_get_pr_commits`) | Tool execution error `Tool not found: github_get_pr_reviews` / `Tool not found: github_get_pr_commits` | Daemon process was started before tool definitions were mounted or schema synchronization updated the daemon handlers. | **Mitigated**: Fallback to Tier 2 CLI `td gh read-pr-reviews --pr-number <PR> --repo arii/tech-dancer` per tooling protocol. Needs MCP daemon restart/re-registration. |
| **2026-10-22 17:35** | boomtick-mcp / Agent Environment | Tier 1 MCP tool definitions unavailable in agent runtime declarations | Agent invocation environment initialized with default_api tools only. | **Mitigated**: Fallback to Tier 2 CLI `td` commands (`td doctor`, `td gh create-pr`) per tooling protocol hierarchy. |
| **2026-10-23 11:21** | boomtick-mcp / Jules Operations | Tier 1 MCP tools unavailable in agent declaration context | Agent session environment started with `default_api` tools only. | **Mitigated**: Used Tier 2 CLI `td agent list` and `td agent send` to inspect and message active/completed Jules sessions per protocol. |
| **2026-10-28 09:25** | boomtick-mcp / PR & Conflict Audit | Tier 1 MCP tool definitions unavailable in agent runtime declarations | Agent invocation environment initialized with default_api tools only. | **Mitigated**: Fallback to Tier 2 CLI `td` commands (`td gh search-prs`, `td gh detect-conflicts`, `td gh pr-diff`, `td gh merge-conflicts`, `td repo ci-logs`) per tooling protocol hierarchy. |
| **2026-10-28 10:20** | boomtick-mcp / Multi-repo Workspace Isolation | Global MCP config hardcodes `BOOMTICK_REPO_PATH: "/home/ari/boomtick"` and `GITHUB_REPO: "boomtick"` | Global `mcp_config.json` sets static environment variables that override `findRepoRoot` dynamic discovery in `mcp/src/config/repo.ts`. When agents in `tech-dancer` call `boomtick-mcp` tools, operations target `boomtick` instead of `tech-dancer`. | **Filed Issue**: Created [arii/boomtick#980](https://github.com/arii/boomtick/issues/980) with full spec-driven audit. Workaround: use Tier 2 CLI `td` with `--repo arii/tech-dancer` when operating in client workspaces. |
| **2026-10-28 15:34** | boomtick-mcp (`repo.create_branch`) | `repo.create_branch` created branch in host boomtick directory instead of active client workspace | `repo.create_branch` executes against server process cwd (`/home/ari/boomtick`) rather than active workspace path. | **Filed Issue**: Created [arii/boomtick#990](https://github.com/arii/boomtick/issues/990). Fallback to `git checkout -b` locally per tooling hierarchy. |
| **2026-11-16 06:00** | Agent tooling (`boomtick-mcp`, `td`, `.agent-context.json`) | No MCP servers configured, `td` not on PATH, and `.agent-context.json` missing in the Devin sandbox while working on PR #4881 | The sandbox does not run `./setup-agent.sh`, so the Tier 1 and Tier 2 tools are never bootstrapped | **Open**: used Devin's built-in git and PR tools and read-only `git diff` as a fallback. Add `./setup-agent.sh` to the sandbox blueprint so the tools exist. |

---

## 2. Tasking Document: Completed Milestones & In-Progress Roadmaps

Based on recent user feedback and design token review, the following features have been fully completed and audited:

### ✅ COMPLETED
1. **Schedule Results Readability & Single-Column Layout**:
   - Ditched 2-column grid layout for Friday, Saturday, and Sunday session feeds; forced sessions into a clean, linear, single-column vertical list (`AgentMindTrace.tsx` & `FullScheduleModal.tsx`).
   - Created a dedicated left-aligned **Time Column** (`10:00 AM – 11:15 AM`) so users can scan straight down the left edge to see when events occur.
   - Raised secondary text contrast and size (`text-slate-200`, `text-slate-300`, `text-white font-semibold`).

2. **Soften Dress Code & Theme Tags**:
   - Replaced raw all-caps monospace dress code tags (`SMART CASUAL DANCEWEAR`) with standard Title Case text (e.g. `Smart Casual Dancewear`) inside soft, rounded pills (`bg-surface border border-line/60 rounded-full px-3 py-1`).

3. **Quiet Down Customizer Modal Action Buttons**:
   - Replaced bright red and cyan buttons in `FullScheduleModal.tsx` with quiet, subtle ghost buttons (`bg-surface-alt/70 hover:bg-surface text-text-dim hover:text-red-400 border border-line/60` for Remove; `bg-brand-cyan/15 hover:bg-brand-cyan/25 text-brand-cyan border border-brand-cyan/30` for Add).

4. **Design Token & Typography Enforcement**:
   - Removed raw monospace fonts (`font-mono`) and loud cyan text (`text-cyan-400`, `UPPERCASE`) from step headers, control buttons, progress indicators, and navigation links.
   - Standardized typography around `--font-sans` (`text-text-main`, `text-text-dim`) and replaced raw text arrows (`→`) with Lucide icons (`ChevronRight`, `ChevronLeft`, `FastForward`).

5. **Dynamic Questionnaire Modernization**:
   - Cleaned up top header bar (`Back`, `Step X of Y`, `{progressPercent}%`).
   - Removed duplicate top "Skip" button.
   - Rendered question subtitle as clean soft-gray sans-serif text (`text-xs sm:text-sm text-text-dim`).
   - Styled bottom controls with muted, solid surface background (`Skip All & Generate Itinerary`).

6. **Search Omnibox PDF & URL Direct Ingestion**:
   - Added automatic URL detection in search input (`EventSearchHero.tsx`).
   - When pasting or typing a URL (e.g. `https://.../schedule.pdf` or `www...`), a prominent item appears in the dropdown: `Fetch & Ingest PDF URL: {searchQuery}`.
   - Pressing Enter or clicking automatically triggers `onDiscoverUrl(url)`.

7. **PR Consolidation & GitHub Actions Container Release**:
   - Consolidated open PRs (#4425, #4419, #4416, #4420, #4417, #4422) into PR #4430 with automated `Closes` issue linking.
   - Configured Docker matrix build in `.github/workflows/deploy-image.yml` to package and release `ghcr.io/arii/tech-dancer/wcs-navigator-api:latest`.

---

### ⏳ IN PROGRESS / KEEP BUILDING
1. **Static Demo Data Alignment with Gemini 3.5 Flash Prompts**:
   - Upgrade fallback static demo datasets to reflect the improved prompt schemas and autonomous chat functions introduced in Gemini 3.5 Flash.
2. **Dynamic PDF Client-Side Parsing**:
   - Integrate client-side PDF text parser (`pdfjs-dist`) for offline local PDF parsing before falling back to filename heuristics.
3. **Throttling Readiness Check Issue Tracking**:
   - Monitor and implement readiness health check throttling endpoint for backend deployment.
