---
name: build-polished-apps
description: Design, build, redesign, or review modern, intuitive, accessible web and PWA interfaces. Use for new app UI, significant interface changes, visual direction, design-system work, usability reviews, and pre-release UI quality checks in Codex, Claude, or Antigravity.
---

# Build Polished Apps

Create an interface people can understand on first use. Start with the user’s first successful moment, then make the visual system serve that task.

## Workflow

1. Copy the five files in `assets/project-contracts/` into the project’s `docs/` folder. Complete the product brief and user journeys before designing.
2. Choose the visual workspace: use Claude Design by default; use Google Stitch for Google/Antigravity-centered work; use Figma only when a maintained, advanced design source of truth is worth the overhead. Read [visual-workflow.md](references/visual-workflow.md).
3. Create three genuinely different directions. Give each three precise adjectives, one visual motif, a content hierarchy, and realistic content. Do not prescribe a generic style such as glassmorphism. Select one direction only after its complete primary journey is visible on phone and desktop.
4. Read the applicable implementation recipe: [vanilla-firebase.md](references/vanilla-firebase.md) for buildless HTML/CSS/JavaScript or Firebase apps; [react-next-shadcn.md](references/react-next-shadcn.md) for React/Next.js apps.
5. Build the primary journey plus empty, loading, error, and success states. Keep one dominant action per screen; use familiar words, progressive disclosure, sensible defaults, immediate feedback, error prevention, and recovery or Undo where appropriate.
6. Read [usability-accessibility-qa.md](references/usability-accessibility-qa.md). Run development-only browser QA with Playwright; automated accessibility checks support, never replace, first-time-user testing.
7. Record external assets in `ASSET-SOURCES.md` and read [assets-and-licensing.md](references/assets-and-licensing.md) before downloading or shipping them.

## Non-negotiable design rules

- Meet WCAG 2.2 AA: keyboard access, visible focus, semantic labels, contrast, text resizing, touch targets, and non-gesture alternatives.
- Never make a tutorial, hover state, color, icon, gesture, or memory the only way to finish an important task.
- Use one coherent icon family; default to Lucide. Use imagery only when it supports comprehension or an intentional visual direction.
- Do not copy another product’s screens. Research patterns for understanding, then create original layouts and content.
- For church apps, keep the work professional and minimal; use no cross/church imagery and no emoji in the interface.

## Finish only with evidence

Complete `UI-QUALITY-REPORT.md` with desktop and phone browser evidence, critical journey results, keyboard/focus results, automated accessibility findings, state coverage, and the no-instructions usability test. For personal apps, use Anthony and one unfamiliar tester; for shared/public apps, use 5–8 representative first-time users.

