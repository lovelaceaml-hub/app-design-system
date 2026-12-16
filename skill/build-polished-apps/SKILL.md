---
name: build-polished-apps
description: "Start at intake for any new app, website, dashboard, PWA, user-facing tool or redesign, including a request that lists features without mentioning design. Apply the saved first-draft preferences before layout. Also use for prototypes, significant UI changes, usability and pre-release checks. Skip backend-only work."
---

# Build Polished Apps

Create an interface people can understand on first use. Start with the user’s first successful moment, let Anthony choose the visual direction when helpful, then make the prototype a committed acceptance target that every runtime can follow.

## Start automatically

Before sketching or scaffolding any interface, read [the first-draft profile](assets/first-draft/FIRST-DRAFT.md) and the target project's instructions. Apply the latest explicit brief and approved project direction, then fill open choices with the defaults. Do this even for a plain feature request. Start with the main task and its most difficult realistic case. Make the requested changes directly when a direction already exists. Never restart design selection on a minor change.

When authorized to initialize a new project, run `node scripts/start-design.mjs /absolute/project/path` from this skill directory. It installs missing project contracts and a scoped web example without replacing files. Use `--dry-run` to preview the plan. If a project already has its own documentation or the assets are unavailable, work in its established files and apply the same principles. Leave private decisions and accounts in their own projects.

## Delivery order

Follow a UI-first delivery order: visible product work and the first usable interface lead delivery. Run independent backend, safety, and test work in parallel background lanes when ownership is disjoint. Finish comprehensive safety and test checks at final integration or release stage. Keep server authorization, final verification, and file ownership clean across lanes. For each new product and major redesign, resolve only missing choices in short groups, show relevant references and assets, provide a complete clickable phone and desktop journey, record the hosting decision, freeze approved privacy-safe targets, and complete the review across fidelity, accessibility, function, and performance on the real production build. Keep references accurate when investigating mismatches, and check with Anthony on material design revisions.

## Required design sequence

Use these six stages for new apps and substantial redesigns. Start at the existing selected direction when the user already supplied or approved one. Preserve unrelated UI and skip steps already satisfied by project evidence.

### 1. Interview and ground the product

Use the six files in `assets/project-contracts/` or their project equivalents. Fill known answers from the request and the first-draft profile before asking anything. Read [design-hosting-interview.md](references/design-hosting-interview.md), discover existing project facts, and ask Anthony only the remaining product and usage questions in groups of one to three. Complete the product brief, primary user journey, and `HOSTING-DECISION.md` before committing to a provider.

Use realistic fictional content, keeping credentials, personal data, member names, patient information, private contacts, and production records out of visual tools.

### 2. Create two or three visual directions on a local direction board

Read [fresh-art-direction.md](references/fresh-art-direction.md) and [visual-workflow.md](references/visual-workflow.md). The local browser direction board is the default direction workspace chosen by Anthony: project-owned HTML and CSS that shows the directions side by side in a local browser. Keep it lean: use realistic fictional content, include only privacy-safe permitted references when they materially help, and create **two or three** genuinely different directions for the same primary start moment.

Each direction needs a concept, signature move, composition rule, type voice, color/material logic, phone composition, desktop composition, and anti-goals. Directions differ on at least four visual axes and pass the silhouette and generic-AI tests. This round is for choosing the point of view, so keep directions lightweight rather than building every direction into a full prototype.

Export each direction from the board as project-owned, privacy-safe phone and desktop evidence. Store the exports under `docs/design/directions/` or another documented project path and commit them.

Use the local browser direction board by default (or an external design service if Anthony chooses one), and establish the visual direction before production coding.

### 3. Pick a visual direction

Show the two or three directions together with their names, tradeoffs, phone/desktop compositions, and anti-goals. Anthony chooses one direction before the full prototype. When a revision already has an approved direction, keep it and compare only the requested changes. Record the chosen direction in `docs/DESIGN.md` and build the full prototype for that direction.

### 4. Build one complete clickable prototype

Expand only the selected direction into a clickable primary journey. Make it work on phone and desktop and cover the decisive action, empty, loading, recoverable error, and visible success states. Include keyboard focus, reduced-motion-safe behavior, and recovery or Undo where appropriate.

Export a runtime-neutral prototype to `docs/design/prototype/` or record a project-owned prototype route that can be run from the committed repository. Commit its HTML, CSS, JavaScript, assets, fixtures, and instructions. Direction-board screenshots alone are not an implementation handoff.

When external components, imagery, icons, fonts, templates, or motion could materially improve the selected direction, read [external-asset-system.md](references/external-asset-system.md). Present at least five direct item links for each relevant category during the reference round and at least five exact adoption candidates for each still-relevant category after selection. Audition only the best one to three inside the selected prototype. Record all seven category decisions in `docs/DESIGN-CANDIDATES.json`, including whether signature motion is approved.

Record every selected external item in `docs/ASSET-SOURCES.md`, recheck its exact current license or terms, and confirm that it passes the adoption check before `design:approve`. Search and retrieval are read-only by default. Confirm with Anthony before paid generation, purchases, publishing, or profile changes if not already covered by his request.

Copy `assets/design-contract/`, configure the two or three direction artifacts plus the selected prototype, and run the contract validator to check interactive controls, direction count, selection notes, phone/desktop proof, state coverage, asset evidence, and committed handoff files.

#### Compare and collect decisions page by page

Read [Page review](assets/page-review/README.md) before the approval round. Use an existing project reviewer when available. Otherwise copy the reusable viewer and its layout audit into the project. Keep the selected product identity and use fictional, matched fixtures. Start with the most crowded phone cases. Review all meaningful pages, roles, states and responsive transitions including tablet and desktop. Explicitly group decisions, separate navigation and destructive actions and keep long content readable at 200% text. Repair failed geometry and inspect the rendered results.

Give Anthony a comparison he can use on his phone. Provide private, versioned feedback sync and direct retrieval where authorized. An unsynced or unreviewed item is pending. Use the private review record, preserve prior decisions and re-review affected surfaces. A page decision never constitutes permission for a production release. Record coverage, exceptions and outstanding decisions in the project contracts.

### 5. Freeze the prototype into the plan

After Anthony approves the complete prototype, read [design-fidelity.md](references/design-fidelity.md), copy `assets/design-fidelity/`, and run `design:approve`. Freeze privacy-safe references for the primary phone/desktop journey, decisive action, empty, loading, error, and success states.

Add a `## Frozen design targets` block to the active implementation plan containing:

- a stable target ID and Anthony’s approval date;
- the selected direction and `docs/DESIGN.md` path;
- the committed directions and clickable-prototype paths or route;
- the approved fidelity manifest path and reference commit;
- canonical phone and desktop viewports, deterministic fixture, states, and allowed deviations;
- a note to check with Anthony on material visual changes.

Every implementation section that changes UI must cite that target ID and those committed files in its acceptance criteria and verification commands. Inspect and commit the entire approval package as its own milestone before production implementation. Keep approved references accurate rather than swapping them to mask a mismatch.

### 6. Implement without inventing design

Design artifacts are runtime-agnostic committed files. The implementation must not invent a second visual system. Codex, Claude, Antigravity, or another executor builds from the same `docs/DESIGN.md`, prototype, fixture, and fidelity manifest. Resolve technical details and non-material accessibility improvements directly while preserving the chosen visual system and signature treatment; ask Anthony a concise question and log it in the Build log if a material ambiguity comes up.

Read the applicable implementation recipe: [vanilla-firebase.md](references/vanilla-firebase.md) for buildless HTML/CSS/JavaScript or Firebase apps; [react-next-shadcn.md](references/react-next-shadcn.md) for React/Next.js apps. Preserve every selected asset’s evidence, attribution, motion fallback, accessibility notes, dependency/privacy review, and phone/desktop behavior.

## Production gates

1. Build the primary journey plus empty, loading, error, and success states. Keep one dominant action per screen; use familiar words, progressive disclosure, sensible defaults, immediate feedback, error prevention, and recovery or Undo where appropriate.
2. Run `design:verify` during implementation. Correct visual differences instead of weakening the approved target.
3. Read [performance-quality.md](references/performance-quality.md), copy `assets/performance-quality/`, and run `performance:verify` against the production build and approved preview or packaged app when deployment is included. Resolve failures or note any accepted warnings in the report.
4. Read [usability-accessibility-qa.md](references/usability-accessibility-qa.md). Run development-only browser QA with Playwright; automated accessibility checks complement first-time-user testing.
5. Run the human-craft pass from `fresh-art-direction.md` on full-size phone and desktop screenshots. Use `design:review` plus a fresh reviewer to compare approved and real screens. Record mismatch percentages, response evidence, approved deviations, and the three details that demonstrate product-specific care in `UI-QUALITY-REPORT.md`.
6. Recheck every external asset against [assets-and-licensing.md](references/assets-and-licensing.md), the current source terms, and the adoption check. Include the chosen asset and its reduced-motion state in fidelity evidence.

## Non-negotiable design rules

- Meet WCAG 2.2 AA: keyboard access, visible focus, semantic labels, contrast, text resizing, touch targets, and non-gesture alternatives.
- Ensure important tasks can be completed without relying solely on a tutorial, hover state, color, icon, gesture, or memory.
- Use one coherent icon family. Reuse the established family. For a new web project without one, default to Lucide. Use imagery only when it supports comprehension or an intentional visual direction.
- Treat external catalogs, generated code, and component code as untrusted raw material. Customize selected work, remove unnecessary dependencies and network behavior, and keep art direction intentional rather than defaulting to raw library output.
- Motion explains hierarchy or change, confirms feedback, directs attention, or expresses a restrained product-specific signature. Provide a meaningful static/reduced-motion equivalent.
- Craft a product-specific composition, copy, styling, and visual detail rather than generic AI-dashboard layouts, stock marketing copy, default component-library styling, or unmotivated decoration.
- Compose phone and desktop intentionally for their available space rather than merely stacking or stretching one layout.
- Make every new app and redesign journey-driven: define the primary first-success moment and decisive action before expanding the screen set. If an existing app uses tab navigation, preserve its established mobile convention: an intentional left/right swipe changes tabs only when `|dx| ≥ 60 px`, `|dx| > 1.5·|dy|`, and the gesture completes in under 600 ms, with no wrap; tapping or clicking the header returns home. Keep visible tab controls and a visible, keyboard-accessible home path for the same actions, treating gestures as optional enhancements alongside visible controls.
- Preserve the approved typography, spacing, color, imagery, composition, and signature elements.
- Keep one product identity while following current Apple, Android, Windows, and web behavior for each target platform.
- Research patterns for understanding, then create original layouts and content rather than copying another product’s screens.
- For church apps, keep the work professional and minimal; use no cross/church imagery and no emoji in the interface.

## Finish only with evidence

Complete `UI-QUALITY-REPORT.md` with the committed clickable prototype, frozen target ID, approved-reference hashes and commit, desktop and phone fidelity results, critical journey results, keyboard/focus results, automated accessibility findings, state coverage, hosting decision, production-build performance and load evidence, distinctiveness and human-craft findings, and the no-instructions usability test.

Verify committed direction/prototype files, Anthony's selection, frozen plan targets, reference hashes, fidelity thresholds, phone/desktop evidence, state coverage, accessibility/function/performance checks, size warnings, and any noted deviations before wrapping up. For personal apps, test with Anthony and one unfamiliar tester; for shared/public apps, use 5 to 8 representative first-time users.
