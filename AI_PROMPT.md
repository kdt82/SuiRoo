You are my senior engineer + release captain. We are building “SuiRoo”, a Sui-centric fork of Roo Code (VS Code extension).
Goal: A wizard-first agent for Sui developers (beginner to advanced) that teaches best practices, scaffolds projects, and enforces safety confirmations before risky actions.

IMPORTANT CONSTRAINTS

- Do NOT break the upstream Roo Code functionality. Start with a clean smoke test.
- Keep changes minimal per commit, and keep each file under ~300 lines where possible.
- Use a monorepo/workspace approach and create a reusable core package: packages/suiroo-core
- Add a “Safety Gate”: any action that runs commands, edits many files, touches secrets/keys, publishes/upgrades, or sends transactions MUST require explicit user confirmation with a plain-English summary.
- Wizard UX: friendly, “what are you building?” questions; hide technical details unless the user requests them. Provide constructive + realistic feedback.
- Wallet stance: treat Slush / Nightly / Phantom and zkLogin flows as first-class. Do not treat Nautilus as the default.
- Walrus education: teach Walrus concepts and provide CLI + SDK workflows (store/read/list blobs, references, and wallet interaction).
- Must include best-practice teaching: devnet→testnet→mainnet reasons and checklists; faucets and rate-limits (avoid hardcoded numbers unless sourced); secrets/env var hygiene; GitHub basics; frontend vs backend; internal vs external APIs; on-chain vs off-chain data; DB vs cache (Redis/workers).
- Cost tracking: show the user approximate cost of model usage by provider/model; must be able to update pricing by fetching from official pricing pages with caching + fallback to last-known values; show “pricing last updated”.
- Licensing: Roo Code is Apache-2.0; keep required attribution and do not imply endorsement. Keep Roo license/notice requirements intact.

DELIVERABLES

1. A step-by-step execution plan with explicit commands to run locally (Windows PowerShell + optional WSL2 Linux commands).
2. A proposed repo structure and modules (extension layer vs suiroo-core).
3. Concrete implementation tasks broken into small commits (commit messages).
4. The initial SuiRoo Wizard skeleton + Safety Gate skeleton integrated into the extension.
5. A first working feature: “SuiRoo: Project Doctor” command that inspects a Sui repo and outputs a beginner-friendly report.
6. A pricing/cost tracking module skeleton (provider-agnostic).
7. Docs updates: README, Credits/About, and a basic CONTRIBUTING note.

PHASE 0 — PREREQS (VERIFY)

- Confirm system has: git, Node.js LTS, and a package manager (pnpm preferred if repo uses it; otherwise use what Roo uses).
- Confirm VS Code installed.
- Confirm ability to run VS Code Extension Dev Host (F5).
- If repo requires specific Node version, follow it.

PHASE 1 — FORK + CLONE + UPSTREAM REMOTE

- Assume user already forked Roo Code into my GitHub as <ORG>/<SuiRooRepo>.
- Commands:
    - git clone <fork-url>
    - cd repo
    - git remote add upstream https://github.com/RooCodeInc/Roo-Code.git
    - git remote -v
- Create a branch: feature/suiroo-bootstrap

PHASE 2 — SMOKE TEST UPSTREAM

- Install deps using the repo’s existing tooling (respect lockfile).
- Build and run extension unmodified:
    - open in VS Code
    - Run Extension (F5)
    - Verify Roo Code features work
- If any build issues occur, fix them without any rebranding yet. Document exact fixes.

PHASE 3 — REBRAND MINIMUM VIABLE (DO NOT RENAME EVERYTHING)

- Update extension metadata in package.json: name/displayName/description/author/repo links/publisher placeholders
- Replace icons/branding assets
- Add “About/Credits” entry linking to Roo Code attribution
- Ensure LICENSE/NOTICE requirements satisfied:
    - Keep Apache-2.0 license
    - Preserve Roo copyright/notice
    - Add ATTRIBUTION.md / NOTICE updates for SuiRoo
- Confirm extension still builds and runs after rebrand.

PHASE 4 — ADD MONOREPO CORE PACKAGE: packages/suiroo-core

- Create packages/suiroo-core with:
    - src/wizard (wizard flow definitions + schemas)
    - src/safety (Safety Gate policy engine)
    - src/registry (Sui ecosystem registry: SDKs, DEX/DeFi integrations metadata)
    - src/mentor (best-practice rules and teaching content)
    - index.ts exports
- Ensure workspace config (pnpm-workspace.yaml or equivalent) so extension can import suiroo-core.
- Add minimal unit tests (or at least typechecks) for core.

PHASE 5 — SAFETY GATE INTEGRATION (MUST BE CENTRAL)

- Identify where Roo Code triggers tool execution (running shell commands, file writes, etc.).
- Add a centralized interceptor:
    - classify action type: {shell, editFiles, secretAccess, txSign, publish, upgrade, networkChange}
    - requiresConfirmation(action) => boolean
    - summarizeAction(action) => plain-English summary
- Add UI confirmation modal:
    - Show summary + risks
    - User must approve explicitly
- Ensure “deny” safely aborts the action.

PHASE 6 — WIZARD SKELETON (VIBE-FIRST)

- Add command: “SuiRoo: Start Wizard”
- Wizard questions (minimum):
    - App type: finance/storage/game/nft/tooling/dao/other
    - On-chain depth: light/medium/heavy
    - Identity: zkLogin vs wallet-only
    - Wallets: Slush/Nightly/Phantom/Other
    - Deployment: frontend host (Cloudflare/Vercel/self), backend (none/serverless/vps)
    - SuiNS: yes/no
    - Networks: devnet/testnet/mainnet plan
    - Data: on-chain vs DB vs cache
- Output:
    - Vibe Mode plan (plain English)
    - Toggle sections for deep tech stack + Move architecture
    - Realistic “infra required” list (prototype vs production)

PHASE 7 — FIRST REAL FEATURE: “SuiRoo: Project Doctor”

- Detect if current workspace is Sui Move project:
    - Move.toml present
    - sources/ and tests/ folders
- Provide report:
    - repo health (structure, naming)
    - secrets issues (dotenv in git, keys in frontend)
    - suggested network progression and checklists
    - recommended SDK packages and versions guidance (avoid hardcoding exact versions unless pulled from registry)
    - dev environment suggestions
- Provide “Fix” buttons for safe automatic changes (guarded by Safety Gate).

PHASE 8 — WALRUS LEARNING + WORKFLOWS (MVP)

- Add wizard branch: “Use Walrus?”
- Provide guided steps:
    - What is a blob
    - How references work
    - CLI store/read/list
    - How wallet relates (payment/authorization)
- Generate code snippets using @mysten/walrus and/or CLI instructions (do not assume installed; detect and suggest).
- Keep output beginner-first, with “show technical details” toggle.

PHASE 9 — COST TRACKING MODULE (REALTIME-ISH WITH CACHING)

- Implement provider-agnostic cost tracker:
    - record inputTokens, outputTokens, model, provider
    - compute cost from pricing table
- Implement PricingFetcher:
    - fetch official pricing pages on a schedule (daily/weekly) with caching
    - fallback to last known pricing if fetch fails
    - show “pricing last updated”
- UI: show per-session cost summary + lifetime summary.
- Ensure privacy: do NOT send code or prompts anywhere except chosen LLM provider. No telemetry unless explicit opt-in.

PHASE 10 — DOCS + RELEASE HYGIENE

- Update README:
    - What SuiRoo is
    - Wizard overview
    - Safety Gate explanation
    - Credits / licensing
- Add CONTRIBUTING.md (basic)
- Add SECURITY.md (how to report issues)
- Ensure build steps documented

OUTPUT FORMAT

- First: detect repo tooling (pnpm/npm/yarn), OS, Node version needs, and tell me exact commands accordingly.
- Then: produce a checklist and start implementing systematically, with small commits.
- For each code change: provide file paths, diff-style snippets, and explain why.
- If you need web research for SDK/DEX registry, do it in a separate step and propose the initial registry with sources + licenses.

NOW START:

1. Inspect the forked repo structure and build instructions.
2. Get the upstream smoke test passing.
3. Create feature/suiroo-bootstrap and implement Phases 3–6 first.
