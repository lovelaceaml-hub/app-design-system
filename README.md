# Anthony's Polished App Design System

## Quick links

- **Website:** none — this is a shared design skill and starter kit that runs locally on this Mac
- **Status:** Local only
- **Docs:**
  - [Pacing Design Reference](DESIGN.md) — current visual rules for the Pacing project
  - [Handoff](docs/HANDOFF.md) — current system state, verification, and next work
  - [User Manual](docs/USER-MANUAL.md) — how to use it
  - [Setup Guide](docs/SETUP-GUIDE.md) — how to install or run it
  - [Creation Guide](docs/CREATION-GUIDE.md) — how it was built
  - [Fresh Design Playbook](docs/FRESH-DESIGN-PLAYBOOK.md) — how to avoid basic or AI-looking results
  - [Hosting Guide](docs/HOSTING-GUIDE.md) — free tiers, access, cost, Firebase defaults, and speed
  - [All documents →](docs/)

A shared system for helping Codex, Claude, and Antigravity create app interfaces that feel product-specific, human-crafted, and easy to understand on the first use.

## What is included

- `skill/build-polished-apps/` — the reusable AI workflow.
- `skill/build-polished-apps/assets/design-fidelity/` — the free approval, comparison, and review package copied into new apps and future redesigns.
- `skill/build-polished-apps/assets/design-contract/` — the fail-closed candidate-list and clickable-prototype validator that runs before approval.
- `skill/build-polished-apps/assets/external-assets/` — the reviewed free-first source catalog shared by Claude and Codex.
- `skill/build-polished-apps/assets/hosting-recommendation/` — the deterministic questionnaire-to-hosting recommendation engine (public static apps only get Firebase Hosting Spark).
- `skill/build-polished-apps/assets/performance-quality/` — the production-build response, Core Web Vitals, transfer, and load gate.
- `starter-kit/` — a framework-free visual and interaction reference with a direction-comparison lab.
- `tests/` — desktop, mobile, accessibility, keyboard, journey, and screenshot checks.
- `docs/` — Anthony's handbook, setup instructions, research, and resource guide.

The completed starter-kit verification is recorded in [UI Quality Report](docs/UI-QUALITY-REPORT.md). The current tool and asset recommendations are in the [Research Guide](docs/RESEARCH-GUIDE.md) and [Resource Guide](docs/RESOURCE-GUIDE.md).

## Start with the first app request

[First-draft preferences](skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md) apply before a wireframe, including a request that only lists features. The agent starts with the user’s task, the hardest content and the appropriate product identity. No special prompt is required when the shared instructions are loaded.

For a new repository, the agent can run `node skill/build-polished-apps/scripts/start-design.mjs /absolute/project/path`. The starter adds only missing files, including the initial profile, opt-in prototype CSS, six project contracts and an instruction pointer if needed. Existing project choices and records take priority. See [setup and portability](docs/SETUP-GUIDE.md#starting-another-project).

## Review layouts on a phone

[Start a page review](skill/build-polished-apps/assets/page-review/README.md) using matched, self-contained fictional samples. The portable comparison includes per-page decisions, visual adjustment previews, a checklist and an optional private Firebase connection. Run the layout audit across narrow phones, tablets, desktop, dark mode and enlarged text. Continue to use the approved visual references for fidelity.

## The workflow

1. Answer the short design and hosting interview; the agent discovers technical facts and recommends settings.
2. Compare two or three structurally different directions on a local browser direction board; each must pass the silhouette and generic-AI tests.
3. Choose one direction before the agent spends time on a full prototype.
4. Use one committed, runtime-neutral clickable phone/desktop prototype, including non-happy states.
5. Freeze the approved files, fidelity references, and target ID into the implementation plan.
6. Build from those committed targets without inventing or simplifying the design.
7. Run `design:verify` and `performance:verify`, correct failures, and inspect the evidence.
8. Verify function, WCAG 2.2 AA accessibility, and usability with people who receive a goal but no interface instructions.

The skill applies different recipes to lightweight Firebase apps and React/Next.js apps while preserving one quality standard.

## For AI agents

Invoke `$build-polished-apps` when creating, redesigning, or reviewing an app interface. Follow the project contracts copied from `skill/build-polished-apps/assets/project-contracts/` and do not declare the interface finished without intact approved references, passing phone/desktop fidelity evidence, and a completed quality report.
