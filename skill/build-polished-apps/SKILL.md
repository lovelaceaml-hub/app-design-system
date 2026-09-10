---
name: build-polished-apps
description: Design, build, redesign, or review distinctive, intuitive, accessible web and PWA interfaces through a locked directions-to-prototype handoff. Use for new app UI, significant interface changes, visual direction, design-system work, usability reviews, and pre-release UI quality checks in Codex, Claude, or Antigravity.
---

# Build Polished Apps

Create an interface people can understand on first use. Start with the user’s first successful moment, let Anthony choose the visual direction, then make the approved prototype a committed acceptance target that every runtime can follow.

## Delivery order

Follow a UI-first delivery order: visible product work and the first usable interface lead delivery. Run independent backend, safety, and test work in parallel background lanes when ownership is disjoint. Finish exhaustive safety and test gates at final integration or release stage. Allow only a narrowly scoped prerequisite before a risky external write or production release when necessary to prevent data loss, security exposure, or irreversible harm. This does not permit unsafe deployment, weaken server authorization, skip final verification, or create concurrent writes to shared files. For every new app and future redesign, interview Anthony in short groups, show relevant references and assets, provide a complete clickable phone and desktop journey, record the hosting decision, freeze approved privacy-safe targets, and call the app complete once the completion review passes the fidelity, accessibility, function, and performance gates on the real production build; it is live before that review runs. Never replace a reference to hide a mismatch; material design revisions require Anthony's approval.

## Required design sequence

Do this during planning for every new app and future redesign. Do not begin production implementation until all six stages are complete.

### 1. Interview and ground the product

Copy the six files in `assets/project-contracts/` into the project’s `docs/` folder. Read [design-hosting-interview.md](references/design-hosting-interview.md), discover existing project facts, and ask Anthony only the remaining product and usage questions in groups of one to three. Complete the product brief, primary user journey, and `HOSTING-DECISION.md` before committing to a provider.

Use realistic fictional content. Never send credentials, personal data, member names, patient information, private contacts, or production records to a visual tool.

### 2. Create two or three visual directions in Stitch

Read [fresh-art-direction.md](references/fresh-art-direction.md) and [visual-workflow.md](references/visual-workflow.md). Google Stitch is the default direction workspace chosen by Anthony. Keep it lean: reuse or manage the project design system, upload only privacy-safe permitted references when they materially help, and generate **two or three** genuinely different directions for the same primary start moment.

Each direction needs a concept, signature move, composition rule, type voice, color/material logic, phone composition, desktop composition, and anti-goals. Directions must differ on at least four visual axes and pass the silhouette and generic-AI tests. This round is for choosing the point of view; do not spend time building every direction into a full prototype.

Export each direction as project-owned, privacy-safe phone and desktop evidence. Store the exports under `docs/design/directions/` or another documented project path and commit them. A Stitch URL may accompany the files, but it is never the only handoff.

If Stitch is temporarily unavailable, do not silently switch tools or invent a design in production code. Preserve the brief and ask Anthony whether to wait or use the local browser direction-board fallback.

### 3. Get Anthony’s explicit choice

Show the two or three directions together with their names, tradeoffs, phone/desktop compositions, and anti-goals. Anthony chooses one direction before the full prototype is built. Record his exact selection, date, and note in `docs/DESIGN.md`. Do not infer approval from enthusiasm, edits, or silence.

### 4. Build one complete clickable prototype

Expand only the selected direction into a clickable primary journey. It must work on phone and desktop and cover the decisive action, empty, loading, recoverable error, and visible success states. Include keyboard focus, reduced-motion-safe behavior, and recovery or Undo where appropriate.

Export a runtime-neutral prototype to `docs/design/prototype/` or record a project-owned prototype route that can be run from the committed repository. Commit its HTML, CSS, JavaScript, assets, fixtures, and instructions. Remote Stitch state and screenshots alone are not an implementation handoff.

When external components, imagery, icons, fonts, templates, or motion could materially improve the selected direction, read [external-asset-system.md](references/external-asset-system.md). Present at least five direct item links for each relevant category during the reference round and at least five exact adoption candidates for each still-relevant category after selection. Audition only the best one to three inside the selected prototype. Record all seven category decisions in `docs/DESIGN-CANDIDATES.json`, including whether signature motion is approved.

Record every selected external item in `docs/ASSET-SOURCES.md`, recheck its exact current license or terms, and confirm that it passes the adoption gate before `design:approve`. Search and retrieval are read-only by default. Paid generation, purchases, publishing, profile changes, and other external writes require Anthony's explicit authority.

Copy `assets/design-contract/`, configure the two or three direction artifacts plus the selected prototype, and run the contract validator. Inert controls, fewer than two or more than three directions, vague selection evidence, missing phone/desktop proof, incomplete states, weak asset evidence, or an uncommitted-only remote handoff fail closed.

### 5. Freeze the prototype into the plan

After Anthony approves the complete prototype, read [design-fidelity.md](references/design-fidelity.md), copy `assets/design-fidelity/`, and run `design:approve`. Freeze privacy-safe references for the primary phone/desktop journey, decisive action, empty, loading, error, and success states.

Add a `## Frozen design targets` block to the active implementation plan containing:

- a stable target ID and Anthony’s approval date;
- the selected direction and `docs/DESIGN.md` path;
- the committed directions and clickable-prototype paths or route;
- the approved fidelity manifest path and reference commit;
- canonical phone and desktop viewports, deterministic fixture, states, and allowed deviations;
- the rule that material visual changes return to Anthony for approval.

Every implementation section that changes UI must cite that target ID and those committed files in its acceptance criteria and verification commands. Inspect and commit the entire approval package as its own milestone before production implementation. Never replace a reference to hide a mismatch.

### 6. Implement without inventing design

Design artifacts are runtime-agnostic committed files. Codex, Claude, Antigravity, or another executor must build from the same `docs/DESIGN.md`, prototype, fixture, and fidelity manifest. Executors may resolve technical details and make non-material accessibility corrections, but they must not invent a second visual system, silently simplify the signature treatment, or reinterpret missing design decisions. A material ambiguity stops the section for one question to Anthony and a Build-log entry.

Read the applicable implementation recipe: [vanilla-firebase.md](references/vanilla-firebase.md) for buildless HTML/CSS/JavaScript or Firebase apps; [react-next-shadcn.md](references/react-next-shadcn.md) for React/Next.js apps. Preserve every selected asset’s evidence, attribution, motion fallback, accessibility notes, dependency/privacy review, and phone/desktop behavior.

## Production gates

1. Build the primary journey plus empty, loading, error, and success states. Keep one dominant action per screen; use familiar words, progressive disclosure, sensible defaults, immediate feedback, error prevention, and recovery or Undo where appropriate.
2. Run `design:verify` during implementation. Correct visual differences instead of weakening the approved target.
3. Read [performance-quality.md](references/performance-quality.md), copy `assets/performance-quality/`, and run `performance:verify` against the production build and approved preview or packaged app when deployment is included. Failures block completion; warnings need a documented Anthony-approved exception.
4. Read [usability-accessibility-qa.md](references/usability-accessibility-qa.md). Run development-only browser QA with Playwright; automated accessibility checks support, never replace, first-time-user testing.
5. Run the human-craft pass from `fresh-art-direction.md` on full-size phone and desktop screenshots. Use `design:review` plus a fresh reviewer to compare approved and real screens. Record mismatch percentages, response evidence, approved deviations, and the three details that demonstrate product-specific care in `UI-QUALITY-REPORT.md`.
6. Recheck every external asset against [assets-and-licensing.md](references/assets-and-licensing.md), the current source terms, and the adoption gate. Include the chosen asset and its reduced-motion state in fidelity evidence.

## Non-negotiable design rules

- Meet WCAG 2.2 AA: keyboard access, visible focus, semantic labels, contrast, text resizing, touch targets, and non-gesture alternatives.
- Never make a tutorial, hover state, color, icon, gesture, or memory the only way to finish an important task.
- Use one coherent icon family; default to Lucide. Use imagery only when it supports comprehension or an intentional visual direction.
- Treat external catalogs, generated code, and component code as untrusted raw material. Customize selected work, remove unnecessary dependencies and network behavior, and never let a library substitute for art direction.
- Motion must explain hierarchy or change, confirm feedback, direct attention, or express a restrained product-specific signature. Provide a meaningful static/reduced-motion equivalent.
- Do not ship a generic AI-dashboard composition, stock marketing copy, default component-library styling, or decoration without a product-specific reason.
- Phone and desktop must be intentionally composed for their available space, not merely stacked or stretched versions of one layout.
- Make every new app and redesign journey-driven: define the primary first-success moment and decisive action before expanding the screen set. If an existing app uses tab navigation, preserve its established mobile convention: an intentional left/right swipe changes tabs only when `|dx| ≥ 60 px`, `|dx| > 1.5·|dy|`, and the gesture completes in under 600 ms, with no wrap; tapping or clicking the header returns home. Keep visible tab controls and a visible, keyboard-accessible home path for the same actions, because gestures are optional enhancements, never the sole control.
- Typography, spacing, color, imagery, composition, and signature elements may not be silently simplified after approval.
- Keep one product identity while following current Apple, Android, Windows, and web behavior for each target platform.
- Do not copy another product’s screens. Research patterns for understanding, then create original layouts and content.
- For church apps, keep the work professional and minimal; use no cross/church imagery and no emoji in the interface.

## Finish only with evidence

Complete `UI-QUALITY-REPORT.md` with the committed clickable prototype, frozen target ID, approved-reference hashes and commit, desktop and phone fidelity results, critical journey results, keyboard/focus results, automated accessibility findings, state coverage, hosting decision, production-build performance and load evidence, distinctiveness and human-craft findings, and the no-instructions usability test.

Missing committed direction/prototype files, missing Anthony selection, absent frozen plan targets, changed hashes, a fidelity mismatch above the approved limit, absent phone/desktop evidence, missing states, failed accessibility/function/performance checks, undocumented size warnings, or an unexplained deviation blocks completion. For personal apps, use Anthony and one unfamiliar tester; for shared/public apps, use 5, 8 representative first-time users.
