# App Design System

## Direct approvals (2026-11-25)

Treat user-configured procedures below as defaults. Anthony's direct request or simple approval covers the action and its normal steps, including any clear exception. Carry it across turns and handoffs without asking again or requiring a particular phrase or approval page. Prefer focused tests. A direct request or simple approval for a full suite covers that run. Use the actual approval scope and report any tool or access limit that remains.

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
