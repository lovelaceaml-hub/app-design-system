# Anthony's Polished App Design System

## Quick links

- **Website:** none — this is a shared design skill and starter kit that runs locally on this Mac
- **Status:** Local only
- **Docs:**
  - [User Manual](docs/USER-MANUAL.md) — how to use it
  - [Setup Guide](docs/SETUP-GUIDE.md) — how to install or run it
  - [Creation Guide](docs/CREATION-GUIDE.md) — how it was built
  - [All documents →](docs/)

A shared system for helping Codex, Claude, and Antigravity create app interfaces that look intentional and make the next action obvious to a first-time user.

## What is included

- `skill/build-polished-apps/` — the reusable AI workflow.
- `starter-kit/` — a framework-free visual and interaction reference.
- `tests/` — desktop, mobile, accessibility, keyboard, journey, and screenshot checks.
- `docs/` — Anthony's handbook, setup instructions, research, and resource guide.

The completed starter-kit verification is recorded in [UI Quality Report](docs/UI-QUALITY-REPORT.md). The current tool and asset recommendations are in the [Research Guide](docs/RESEARCH-GUIDE.md) and [Resource Guide](docs/RESOURCE-GUIDE.md).

## The workflow

1. Define who the app is for and their first successful moment.
2. Compare three genuinely different visual directions.
3. Approve one complete journey, including mobile and non-happy states.
4. Build from the approved design rules and reusable components.
5. Verify the real interface in a browser.
6. Test with people who receive a goal but no interface instructions.

The skill applies different recipes to lightweight Firebase apps and React/Next.js apps while preserving one quality standard.

## For AI agents

Invoke `$build-polished-apps` when creating, redesigning, or reviewing an app interface. Follow the project contracts copied from `skill/build-polished-apps/assets/project-contracts/` and do not declare the interface finished without a completed quality report.
