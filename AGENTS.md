# Agent Rules & Runtime Contract

This document defines the rules for writing clean code and the strictly pinned
runtime environment used in this repository.

## 🧠 Core Principle

> **UI code should build UI using standard pieces, and the runtime environment
> must remain consistent.**

Keep boomtick.blog navigation and footer lean. Do not add standalone contact,
additional privacy, or affiliate disclosure pages; keep those details on
the existing Privacy Policy.

---

## 1) Import Order

Always sort imports: React → third-party → internal (`@/`) → relative.

## 2) No Inline Styles

Use Tailwind utility classes. Never use `style={{}}` except for dynamic values
that cannot be expressed as utilities (e.g. CSS custom property injection).

## 3) Component File Structure

```
imports
↓
types / interfaces
↓
component function
↓
export default
```

## 4) Props Interface Naming

Name prop interfaces `<ComponentName>Props`. Export them.

## 5) No `any`

Use `unknown` and narrow, or define a proper type. `any` is a lint error.

## 6) Prefer `const` Arrow Functions for Components

```tsx
// ✅
const MyComponent = ({ title }: MyComponentProps) => { ... }

// ❌
function MyComponent({ title }) { ... }
```

## 7) Event Handler Naming

Prefix with `handle`: `handleClick`, `handleSubmit`, `handleChange`.

## 8) Conditional Rendering

Use ternary or `&&` inline. Do not use `if` statements inside JSX return.

## 9) Key Props

Always provide stable, unique `key` props on mapped elements. Never use array
index as key when the list can reorder.

## 10) No Hardcoded Colors

Use design token classes (`text-primary`, `bg-surface`, etc.) from the Tailwind
config. Never use `text-blue-500` directly.

## 11) Component Size Limit

If a component exceeds ~150 lines, split it. Extract sub-components or hooks.

## 12) Custom Hooks

Extract stateful logic into `use<Name>` hooks in `src/hooks/`. Hooks must not
contain JSX.

## 13) Async in Components

Use `useEffect` + `useState` or a data-fetching hook. Never `async` the
component function itself.

## 14) Error Boundaries

Wrap page-level and async-heavy components in an error boundary.

## 15) Accessibility

- All interactive elements must be keyboard-accessible.
- Images require meaningful `alt` text (or `alt=""` for decorative).
- Use semantic HTML (`<button>`, `<nav>`, `<main>`) over `<div onClick>`.

## 16) Verification

Changes are verified by the functional integration suite (`pnpm run test:e2e`).
Do not add unit tests for each change.

## 17) No Direct DOM Manipulation

Do not use `document.querySelector` or `element.style` in React components.
Use refs (`useRef`) when direct DOM access is unavoidable.

## 18) Environment Variables

Access via `import.meta.env.VITE_*`. Never hardcode secrets or API keys.
New env vars must be added to `.env.example`.

## 19) Path Aliases

Use `@/` for `src/` imports. Never use deep relative paths (`../../../`).

## 20) Multi-Agent Coordination

When multiple agents work simultaneously:

- Each agent works on its own branch.
- No agent merges to `main` without CI passing.
- Conflicts are resolved via `td gh resolve-conflicts` (Tier 2) or
  the equivalent MCP tool (Tier 1). See `.agents/AGENTS.md` for the full
  tool mapping.
- **PR Consolidation**: Merging or consolidating multiple branches/PRs must be done directly by the active agent using local CLI git/dev-tool commands.
- All agents MUST consult `.agent-context.json` (using `repo.read_agent_context`)
  upon startup to verify repository commit and submodule synchronization state.
- **Git Push Restrictions**: Direct `git push` is blocked/intercepted in the
  sandbox environment. Use the `submit` tool or appropriate CLI commands
  that handle submission via the agent's specific workflow.
- **Plan Verification (Tiered)**:
  - For **Application** changes: Verify via live execution and the functional integration suite (`pnpm run test:e2e`).
  - For **Infrastructure/Bootstrap** (scripts, dev-tools): Verification MAY be satisfied via dry-runs, log analysis, or static analysis (`bash -n`) if full live execution is risky.


---

## 21) 🤝 Collaborative GitHub Workflows

Consult `.agents/AGENTS.md` for the **Tooling and MCP Protocol** before
executing any GitHub or repository operation.

### The Execution Chain

`boomtick-mcp` is a thin gateway over `td`. Every MCP tool
call automatically:
1. Resolves repository context and command schema authority
2. Calls the appropriate `td` subcommand internally
3. Returns structured output with repo context already attached

Calling `td` directly skips step 1. Calling raw bash skips steps 1–2.
`td` is the sole, definitive Tier 2 binary with zero fallback aliases or chaining.
Only escalate to a lower tier if the MCP tool is **genuinely unavailable**. If an MCP tool or dev-tool command fails or requires fallback to a lower tier, you MUST document the issue in the CLI Failure Ledger (within `progress_and_next_steps.md`) rather than silently bypassing it.

### 🚫 Zero-Fallback & Self-Correction Policy

Raw terminal execution (e.g., `git checkout`, `gh issue list`, `gh issue edit`) via Bash is **strictly forbidden** for standard development tasks if a Tier 1 (MCP) or Tier 2 (td) tool exists. Bypassing these tools for raw `gh` commands causes structural blindness and prevents proper automation audits.

**Self-Correction Rule**: If you catch yourself about to run a raw shell
command (like `gh issue list` or `git checkout`) that has an MCP or `td`
equivalent, you MUST stop and use the pre-packaged tool instead.

If you encounter a schema error or a missing argument in an MCP tool, you must **fix the tool's code or schema** rather than falling back to raw terminal commands. Bypassing MCP tools hides structural errors and prevents clean automation audits.

If a tool failure occurs, you **must** document the failure in `progress_and_next_steps.md` (CLI Failure Ledger) before proceeding with a manual fallback. This ensures that the failure is tracked and resolved.

### CLI Schema Authority

Dynamic schema resolution via `td schema <path>` or `repo.get_command_schema` is the canonical authority for all `td` flags and command signatures.
MCP tools read this authority automatically. If calling Tier 2 directly, always query the schema via `repo.get_command_schema` or `td schema <path>` — never guess flags, never use `--help`.

### Code Review Token Budget

Agents invoking `orchestrateCodeReview` must respect the optimization pipeline:

- Follow the input chain: `repo.read_agent_context` → `github.get_pr_diff` →
  `repo.get_changed_files` → cache check → role gate → LLM call
- Do not dispatch all 4 roles unconditionally — check changed file surface
  first (see role gating table in `.agents/AGENTS.md`)
- Max ~8,000 estimated tokens per batch; split earlier if diff sizes warrant
- A `fail` from SECURITY or ARCHITECTURE is sufficient to block a PR — skip
  STYLE/PERFORMANCE after 2+ failures
- Cache hits (`prevState.cache` hash match) skip the LLM call entirely

### Targeted Visual Impact Analysis & Multi-Viewport Review

When validating visual changes on specific routes across multiple viewports (`Desktop`, `Laptop`, `Tablet`, `Mobile`, `Ultrawide`):

```bash
# Capture screenshots and visual diffs for a specific route
pnpm exec tsx boomtick-pkg/scripts/impact-visual-diff.ts --route /blog/2026-06-01-event-travel-packing --force

# Or run the multimodal Gemini visual review orchestrator
pnpm exec tsx boomtick-pkg/scripts/impact-ai-review.ts --route /blog/2026-06-01-event-travel-packing --force
```

### Issue Lifecycle

Before auditing GitHub issues, read `docs/agent/issue-audit-rules.md`. Always
validate issues against the Spec-Driven Issue Template.

```bash
# Validate a single issue (dry-run by default)
td gh validate-issue --issue-number <N>

# Validate and post results
td gh validate-issue --issue-number <N> --post-comments --execute
```

### Setting GitHub Variables

```bash
# Read current value
gh variable get ANY_COUNT_BASELINE

# Update
gh variable set ANY_COUNT_BASELINE --body 42
```

## 21) Repository Agnosticism & Config Enforcement

All agents must strictly respect repository-agnostic layout structures.
- **Root Configuration:** Base parameters (e.g. `github_repo`, `vite_base_path`) must be declared in `project_config.json` at the root of the repository, which is tracked under revision control.
- **Environment Isolation:** Secrets (e.g., API keys, auth tokens) must never be committed to `project_config.json` and must remain strictly in environment variables (such as `GITHUB_TOKEN`).
- **Fail-Fast Policy:** Both `td` and `boomtick-mcp` tools are configured to fail fast with loud errors if any required config parameters are missing. Do not attempt to bypass this contract by hardcoding values.

---

## 22) Runtime Environment Contract

Strictly pinned: **Node.js 24.16.0** and **pnpm 10.28.2**.

### Setup & Enforcement

Run `./setup-agent.sh` to bootstrap. This script enforces the contract across
`.node-version`, `package.json`, and `.npmrc`, and configures the git hooks
in .githooks/ so .agent-context.json stays fresh automatically by calling
scripts/agent-prime.mjs (`pnpm run agent:prime`).

```bash
./setup-agent.sh
```

After setup, validate the dual Node/Python environment:

```bash
td doctor
```

### Forbidden Actions

- ❌ **No `npm`**: Use `pnpm` exclusively.
- ❌ **No Version Managers**: Do not use `nvm`, `pnpm env`, or `volta` to
  deviate from the pinned versions.
- ❌ **No `.npmrc` Bloat**: Never add `use-node-version` (breaks Vercel).
- ❌ **No Lockfile Deletion**: Do not delete `pnpm-lock.yaml`.

Validation failure = immediate halt. Report mismatches; do not attempt to bypass.

---

## GitHub Actions Runtime Policy

All workflows must use `actions/setup-node` with
`node-version-file: '.node-version'`. Do not hardcode Node versions in
workflow files. Keep GitHub Actions pinned to their latest major versions
(e.g. `actions/checkout@v7`, `docker/setup-buildx-action@v4`).

### Deprecation Warnings & Modern Runner Policy

1. **Immediate Major Version Updates**: Third-party GitHub Actions that trigger runner deprecation warnings (e.g., Node.js runner deprecations) must be updated to their next major version immediately upon release.
2. **No Global Environment Suppressions**: Relying on global environment variables (such as `ACTIONS_ALLOW_USE_UNSECURE_NODE_VERSION` or global `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24` blocks in the workflow `env:` configuration) to suppress deprecation warnings is strictly forbidden.
3. **Dynamic / Localized Injection**: If a runner deprecation flag (e.g., `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24`) is temporarily necessary while awaiting upstream action updates, it must be injected dynamically via a centralized composite bootstrapping action (such as `setup-workspace` with `force-node24: true`) rather than polluting global workflow files.

## Appendix: CLI Entrypoint & Packaging Standards

### 1. Deterministic Imports over sys.path Manipulation
* **Rule:** Runtime mutations of the system path (sys.path.append, sys.path.insert) are strictly prohibited.
* **Reasoning:** Dynamic path manipulation opens up vectors for local path injection exploits, breaks static analysis tools, and causes unpredictable module resolution failures during containerized execution.
* **Remediation:** All internal utilities, engines, and sidecar components must be structured as absolute subpackages or declared as explicit project dependencies in pyproject.toml. Developers must install the package locally using editable installations (pip install -e .) during development.

### 2. Elimination of Test Leakage in Production
* **Rule:** Production logic must never be conditionally executed based on the presence of testing modules or frameworks (e.g., checking "pytest" in sys.modules).
* **Reasoning:** Infiltrating production blocks with test logic obscures code flow, complicates static typing, and creates brittle runtime behaviors that differ wildly between execution environments.
* **Remediation:** Rely entirely on testing framework idioms—such as pytest's monkeypatch and mocking libraries—to mimic runtime state, override environment attributes, and assert execution constraints cleanly.

### 3. Native Argument Handling
* **Rule:** Raw iteration or evaluation of sys.argv to emulate validation constraints is banned.
* **Reasoning:** Manual slicing and string matching bypass standard syntax verification engines, leading to redundant checks, unreachable dead code, and unhandled edge-case flag configurations.
* **Remediation:** Utilize concrete structural definition classes (argparse, click). If default features (such as standard help banners) must be suppressed for machine-to-machine integrations, explicitly pass configuration attributes (add_help=False) directly to the parser factory.
