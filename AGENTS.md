# App Design System

## Full-suite testing requires Anthony's explicit approval (2026-10-17)

This rule applies to every agent and project, including delegated agents, CI,
release wrappers and scheduled jobs. It supersedes any older instruction below
that says to run a full suite by default.

- Run a full repository or project test suite only when Anthony's current prompt
  explicitly requests full-suite testing, or after recommending the exact suite
  and receiving his explicit approval immediately before executing it.
- Approval covers only the named project, suite and run. A generic request to
  test, verify, finish, release or deploy is not approval for a full suite.
- Keep focused checks tied to the change: selected test files or cases, syntax,
  types, lint, guards and limited smoke checks. Do not recreate a full suite by
  splitting it into several supposedly focused commands.
- Full suites must not start automatically on pushes, pull-request updates,
  merges or schedules. In workflows, use a manual dispatch and an explicit
  `full_suite_approved` input that defaults to false. Agents may set it true only
  for the current user-authorized run; a release request alone does not qualify.
- Pass this rule and the precise approved scope to every helper. Before invoking
  a script, package command, deploy hook or workflow, inspect what it runs. Report
  focused evidence and any full suite left unrun without claiming a full pass.

The home of the shared `build-polished-apps` skill that Claude, Codex and Antigravity use to design and review app interfaces, plus its contract packages, starter kit and test harness. It runs locally and has no website. Private repo: https://github.com/lovelaceaml-hub/app-design-system
Current status and next steps: docs/HANDOFF.md

## Read first
- README.md
- skill/build-polished-apps/SKILL.md
- docs/HANDOFF.md

## Check your work
- `npm run test:system`
- `npm run test:ui` (Playwright desktop, mobile, accessibility and screenshot checks)
- `git diff --check`
- Confirm the shared skill links still resolve to `skill/build-polished-apps` here: `/Users/anthony/.claude/skills/build-polished-apps`, plus `/Users/anthony/.agents/skills/`, `/Users/anthony/Projects/.agents/skills/` and `/Users/anthony/.gemini/config/skills/`, which link through the Claude one.

## Rules for this project
- `skill/build-polished-apps` in this repo is the canonical skill. Edit it here. The linked skill folders must stay symlinks, never copies.
- A change to the design process must update the skill, the affected contracts and tests, README.md and docs/HANDOFF.md together.
- The local browser direction board is the visual workspace. Do not add an external design service (Google Stitch was retired on 2026-09-30) unless Anthony chooses one.
- Design artifacts must be privacy-safe committed files. Keep real personal or production data out of visual tools and committed fixtures.
- Nothing deploys from this repo. Pushing `main` is a backup only.
