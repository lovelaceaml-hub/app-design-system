# App Design System

Shared defaults: `~/.claude/INSTRUCTIONS.md`

## Read first
- README.md
- skill/build-polished-apps/SKILL.md
- docs/HANDOFF.md

## Starting an interface
Use the [first-draft preferences](skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md) before layout. Run the project starter only in an intended target project or a disposable test folder. Preserve established branding, files and approvals.

## Check your work
- `npm run test:system`
- `npm run test:ui` (Playwright desktop, mobile, accessibility and screenshot checks)
- `git diff --check`

## Rules for this project
- `skill/build-polished-apps` in this repo is the canonical skill; edit it here.
- A change to the design process updates the skill, the affected contracts and tests, README.md and docs/HANDOFF.md together.
- The local browser direction board is the default visual workspace (Google Stitch was retired on 2026-09-30); use an external design service if Anthony chooses one.
- Keep sensitive data out of visual tools and committed artifacts. Use the owning project's approved access controls for private review of real data.
- Nothing deploys from this repo. Pushing `main` is a backup only.
