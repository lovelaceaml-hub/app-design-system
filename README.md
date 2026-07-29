# Anthony's Polished App Design System

## Quick links

- **Website:** none — this is a shared design skill and starter kit that runs locally on this Mac
- **Status:** Local only
- **Docs:**
  - [User Manual](docs/USER-MANUAL.md) — how to use it
  - [Setup Guide](docs/SETUP-GUIDE.md) — how to install or run it
  - [Creation Guide](docs/CREATION-GUIDE.md) — how it was built
  - [Fresh Design Playbook](docs/FRESH-DESIGN-PLAYBOOK.md) — how to avoid basic or AI-looking results
  - [All documents →](docs/)

A shared system for helping Codex, Claude, and Antigravity create app interfaces that feel product-specific, human-crafted, and easy to understand on the first use.

## What is included

- `skill/build-polished-apps/` — the reusable AI workflow.
- `skill/build-polished-apps/assets/design-fidelity/` — the free approval, comparison, and review package copied into new apps and future redesigns.
- `skill/build-polished-apps/assets/external-assets/` — the reviewed free-first source catalog shared by Claude and Codex.
- `starter-kit/` — a framework-free visual and interaction reference with a three-direction art-direction lab.
- `tests/` — desktop, mobile, accessibility, keyboard, journey, and screenshot checks.
- `docs/` — Anthony's handbook, setup instructions, research, and resource guide.

The completed starter-kit verification is recorded in [UI Quality Report](docs/UI-QUALITY-REPORT.md). The current tool and asset recommendations are in the [Research Guide](docs/RESEARCH-GUIDE.md) and [Resource Guide](docs/RESOURCE-GUIDE.md).

## The workflow

1. Define who the app is for and their first successful moment.
2. Compare three structurally different visual directions that pass the silhouette and generic-AI tests.
3. Audition only purpose-fit external assets or motion from the reviewed source catalog.
4. Approve one complete journey, including mobile and non-happy states.
5. Freeze privacy-safe phone and desktop references with `design:approve`.
6. Build from the approved concept, composition, design rules, and reviewed assets.
7. Run `design:verify`, correct mismatches, and inspect the difference gallery.
8. Verify accessibility and usability with people who receive a goal but no interface instructions.

The skill applies different recipes to lightweight Firebase apps and React/Next.js apps while preserving one quality standard.

## For AI agents

Invoke `$build-polished-apps` when creating, redesigning, or reviewing an app interface. Follow the project contracts copied from `skill/build-polished-apps/assets/project-contracts/` and do not declare the interface finished without intact approved references, passing phone/desktop fidelity evidence, and a completed quality report.
