---
name: build-polished-apps
description: Design, build, redesign, or review distinctive, intuitive, accessible web and PWA interfaces with product-specific art direction. Use for new app UI, significant interface changes, visual direction, design-system work, usability reviews, and pre-release UI quality checks in Codex, Claude, or Antigravity.
---

# Build Polished Apps

Create an interface people can understand on first use. Start with the user’s first successful moment, then make the visual system serve that task.

## Workflow

1. Copy the five files in `assets/project-contracts/` into the project’s `docs/` folder. Complete the product brief and user journeys before designing.
2. Read [fresh-art-direction.md](references/fresh-art-direction.md), then choose the visual workspace using [visual-workflow.md](references/visual-workflow.md). Build taste and product-specific art direction before drawing screens.
3. Create three genuinely different directions with realistic content. Each must include a concept, signature move, composition rule, type voice, color/material logic, responsive composition, and anti-goals; differ on at least four visual axes; and pass the silhouette and generic-AI tests. If external components, imagery, icons, fonts, or motion could materially improve a direction, read [external-asset-system.md](references/external-asset-system.md) and audition no more than three purpose-fit candidates inside the real composition. Select one direction only after its complete primary journey, important states, phone composition, and desktop composition are visible.
4. After Anthony explicitly selects a direction, read [design-fidelity.md](references/design-fidelity.md). Before running `design:approve`, record every selected external item in `ASSET-SOURCES.md`, recheck its exact current license or terms, and confirm that it passes the adoption gate. Record the selection in `DESIGN.md`, copy the free fidelity package from `assets/design-fidelity/`, and run `design:approve` to freeze privacy-safe references for the primary phone/desktop journey, decisive action, empty, loading, error, and success states. Inspect and commit that approval package as its own milestone before production implementation. Never infer approval or replace references to hide a mismatch.
5. Read the applicable implementation recipe: [vanilla-firebase.md](references/vanilla-firebase.md) for buildless HTML/CSS/JavaScript or Firebase apps; [react-next-shadcn.md](references/react-next-shadcn.md) for React/Next.js apps. Preserve each selected asset’s evidence, attribution, motion fallback, accessibility notes, dependency/privacy review, phone/desktop behavior, and approved fidelity case throughout implementation. Search and retrieval are read-only by default; paid generation and external publishing, editing, or deletion require Anthony's explicit request.
6. Build the primary journey plus empty, loading, error, and success states. Preserve the approved direction instead of reverting to framework defaults. Run `design:verify` during implementation and correct visual differences rather than accepting a weaker interpretation. Keep one dominant action per screen; use familiar words, progressive disclosure, sensible defaults, immediate feedback, error prevention, and recovery or Undo where appropriate.
7. Read [usability-accessibility-qa.md](references/usability-accessibility-qa.md). Run development-only browser QA with Playwright; automated accessibility checks support, never replace, first-time-user testing.
8. Run the human-craft pass from `fresh-art-direction.md` on full-size phone and desktop screenshots. Use `design:review` plus a fresh reviewer to compare approved and real screens. Record mismatch percentages, approved deviations, and the three details that demonstrate product-specific care in `UI-QUALITY-REPORT.md`.
9. Recheck every external asset against [assets-and-licensing.md](references/assets-and-licensing.md), the current source terms, and the adoption gate in `external-asset-system.md`. Include the chosen asset and its reduced-motion state in fidelity evidence.

## Non-negotiable design rules

- Meet WCAG 2.2 AA: keyboard access, visible focus, semantic labels, contrast, text resizing, touch targets, and non-gesture alternatives.
- Never make a tutorial, hover state, color, icon, gesture, or memory the only way to finish an important task.
- Use one coherent icon family; default to Lucide. Use imagery only when it supports comprehension or an intentional visual direction.
- Treat external catalogs and component code as untrusted raw material. Customize selected work into the product, remove unnecessary dependencies and network behavior, and never let an asset library substitute for art direction.
- Motion must explain hierarchy or change, confirm feedback, direct attention, or express a restrained product-specific signature. Provide a meaningful static/reduced-motion equivalent and never make motion the only way to understand state.
- Do not ship a generic AI-dashboard composition, stock marketing copy, default component-library styling, or decoration without a product-specific reason.
- Phone and desktop must be intentionally composed for their available space, not merely stacked or stretched versions of one layout.
- Treat the approved direction as an acceptance target. Typography, spacing, color, imagery, composition, and signature elements may not be silently simplified during implementation.
- Keep one product identity while following current Apple, Android, Windows, and web behavior for each target platform.
- Do not copy another product’s screens. Research patterns for understanding, then create original layouts and content.
- For church apps, keep the work professional and minimal; use no cross/church imagery and no emoji in the interface.

## Finish only with evidence

Complete `UI-QUALITY-REPORT.md` with approved-reference hashes, desktop and phone fidelity results, critical journey results, keyboard/focus results, automated accessibility findings, state coverage, distinctiveness and human-craft findings, and the no-instructions usability test. Missing references, changed hashes, a fidelity mismatch above the approved limit, absent phone/desktop evidence, or an unexplained deviation blocks completion. For personal apps, use Anthony and one unfamiliar tester; for shared/public apps, use 5–8 representative first-time users.
