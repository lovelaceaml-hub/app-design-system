---
name: build-polished-apps
description: "Companion to design-pass for new apps, sites, dashboards, PWAs, user-facing tools and substantial redesigns. Reuse the design-pass intake, apply first-draft preferences before layout and turn the approved direction into a verified build. Use relevant checks for material revisions and focused checks for small UI changes."
---

# Build Polished Apps

Create an interface people can understand on first use. Start with the user’s first successful moment, let Anthony choose the visual direction when helpful, then make the prototype a committed acceptance target that every runtime can follow.

## Start from design-pass

`design-pass` is the entry point for visual work. Reuse its brief, primary task, difficult case, fixtures, baseline and approval sources. If this skill is invoked directly, use `design-pass` for any missing intake and continue from the same record. Read [FIRST-DRAFT.md](assets/first-draft/FIRST-DRAFT.md) before layout for a new interface or redesign. Apply the latest explicit brief and approved project direction first.

For small UI changes, use the current design and `design-pass` focused checks. For material revisions within that direction, use the checks below that apply to the affected journey, components and states. Reserve the full sequence and design-contract gate for new interfaces and substantial redesigns. Reuse existing project records and link to the confirmed decision when the implementation plan or quality report needs it.

Follow the approval boundary in `design-pass`. A clearer label with the same meaning and behavior stays in focused checks. Moving the primary action or changing the flow requires one representative phone before-and-after first and a clickable preview for flow changes. Use a local clickable preview on Anthony's Mac if a private phone preview is unavailable. A clear yes in chat approves the named revision and pattern. Record it, apply it to every affected screen and verify each screen. Return to Anthony for cases that need different treatment.

When authorized to initialize a new project, run `node scripts/start-design.mjs /absolute/project/path` from this skill directory. It installs missing project contracts and a scoped web example without replacing files. Use `--dry-run` to preview the plan. If a project already has its own documentation or the assets are unavailable, work in its established files and apply the same principles. Leave private decisions and accounts in their own projects.

## Use authorized real data

Use authorized real data by default in live interfaces, private previews and verification. Use empty or unavailable states when data is missing or access is unavailable. Use synthetic data only in isolated tests when real data cannot safely or permissibly be used. Keep sensitive values out of Git, logs, public fixtures and screenshots, and away from unauthorized audiences. Use verified records and permissions from the owning project. Keep preview access to live records scoped and read-only.

## Compact, consistent screens

Use the [first-draft preferences](assets/first-draft/FIRST-DRAFT.md#compact-layouts-and-foldables) to check the crowded screen before repeating a pattern. Compare core screens as a set and preserve approved themed experiences. On Duo, plan both panes and verify the transition between closed and open while an edit is in progress. Include that check in the existing review.

## Delivery order

Follow a UI-first delivery order. Visible product work and the first usable interface lead delivery. Run independent backend, safety, and test work in parallel background lanes when ownership is disjoint. Finish comprehensive safety and test checks at final integration or release stage. Keep server authorization, final verification, and file ownership clean across lanes. For each new product and major redesign, show relevant references and assets, provide a complete clickable phone and desktop journey, record the hosting decision, freeze approved privacy-safe targets, and complete the review across fidelity, accessibility, function, and performance on the real production build. Keep references accurate when investigating mismatches, and check with Anthony on material design revisions.

## Required design sequence

Use these six stages for new apps and substantial redesigns. Start at the existing selected direction when the user already supplied or approved one. Preserve unrelated UI and skip steps already satisfied by project evidence.

### 1. Complete the shared brief

Use the six files in `assets/project-contracts/` or their project equivalents. Use [design-hosting-interview.md](references/design-hosting-interview.md) as a checklist for the shared intake. Resolve any remaining material product and usage questions in groups of one to three. Reuse the product brief, primary user journey, and `HOSTING-DECISION.md` when current. Fill gaps before committing to a provider.

Record the authorized data source, review audience and unavailable states in the brief. Keep sensitive records within the owning project's approved access controls.

### 2. Compare directions when they change how the product works

Read [fresh-art-direction.md](references/fresh-art-direction.md) and [visual-workflow.md](references/visual-workflow.md). The local browser direction board is the default workspace. For a new identity, create **three** directions for the same primary start moment. For a substantial redesign that keeps an approved identity, show **two or three** layouts when they offer meaningfully different ways to use the app. Otherwise, continue with the approved direction. Use the same authorized data and permitted references across directions.

Each direction needs a concept, signature move, composition rule, type voice, color/material logic, phone composition, desktop composition, and anti-goals. Directions differ on at least four visual axes and pass the silhouette and generic-AI tests. This round is for choosing the point of view, so keep directions lightweight rather than building every direction into a full prototype.

Export each direction from the board as project-owned, privacy-safe phone and desktop evidence. Store the exports under `docs/design/directions/` or another documented project path and commit them.

Use the local browser direction board by default (or an external design service if Anthony chooses one), and establish the visual direction before production coding.

### 3. Pick a visual direction

Show phone and desktop for every option, with its name, tradeoffs and anti-goals. Anthony chooses one direction before the full prototype. When an existing approved direction covers the brief and the redesign needs no layout choice, cite the committed approval record, its revision and the scope it covers in `docs/DESIGN.md` or the equivalent project record.

### 4. Build one complete clickable prototype

Expand only the selected direction into a clickable primary journey. Make it work on phone and desktop and cover the decisive action, empty, loading, recoverable error, and visible success states. Include keyboard focus, reduced-motion-safe behavior, and recovery or Undo where appropriate.

Export a runtime-neutral prototype to `docs/design/prototype/` or record a project-owned prototype route that can be run from the committed repository. Commit its HTML, CSS, JavaScript, assets, fixtures, and instructions. Direction-board screenshots alone are not an implementation handoff.

When external components, imagery, icons, fonts, templates, or motion could materially improve the design, use [external-asset-system.md](references/external-asset-system.md). Keep the research shortlists in project evidence and show Anthony only the strongest options alongside the design. Audition the best one to three in the design and record the decisions in `docs/DESIGN-CANDIDATES.json`. Reuse existing asset records for retained items.

Record every selected external item in `docs/ASSET-SOURCES.md`, recheck its exact current license or terms, and confirm that it passes the adoption check before `design:approve`. Search and retrieval are read-only by default. Confirm with Anthony before paid generation, purchases, publishing, or profile changes if not already covered by his request.

Copy [the design contract](assets/design-contract/README.md) for the full workflow. Configure either the new direction artifacts and selection or the existing approved direction record, then configure the selected prototype. Run the validator for committed evidence, interactive controls, phone/desktop proof, state coverage, and applicable asset evidence.

#### Compare and collect decisions page by page

Read [Page review](assets/page-review/README.md) before the approval round. Use an existing project reviewer when available. Otherwise copy the reusable viewer and its layout audit into the project. Keep the selected product identity and use matched authorized data. Use the project reviewer for any data that cannot be included in portable artifacts. Start with the most crowded phone cases. Review all meaningful pages, roles, states and responsive transitions including tablet and desktop. Explicitly group decisions, separate navigation and destructive actions and keep long content readable at 200% text. Repair failed geometry and inspect the rendered results.

Give Anthony a comparison he can use on his phone or a local clickable preview on his Mac when private phone access is unavailable. Provide private, versioned feedback sync and direct retrieval where authorized. A clear yes in chat is enough when recorded with the exact revision and scope. Apply an approved pattern across affected screens and verify each one. Reopen only exceptions that need different treatment. Release authorization is separate.

### 5. Freeze the prototype into the plan

Get Anthony's explicit approval on the complete clickable prototype before production implementation. Record the revision and exactly what he approved. Then follow [design-fidelity.md](references/design-fidelity.md), copy `assets/design-fidelity/`, and run `design:approve`. Freeze privacy-safe references for the primary phone/desktop journey, decisive action, empty, loading, error, and success states.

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
2. Run `design:verify` during implementation. Compare any difference against the unchanged revision under the same conditions. Record matching baseline differences and continue. Show Anthony any new visible change first. Preserve approved references and thresholds.
3. Read [performance-quality.md](references/performance-quality.md), copy `assets/performance-quality/`, and run `performance:verify` against the production build and approved preview or packaged app when deployment is included. Resolve failures or note any accepted warnings in the report.
4. Read [usability-accessibility-qa.md](references/usability-accessibility-qa.md). Run development-only browser QA with Playwright; automated accessibility checks complement first-time-user testing.
5. Run the human-craft pass from `fresh-art-direction.md` on full-size phone and desktop screenshots. Use `design:review` to compare approved and real screens. Record mismatch percentages, response evidence, approved deviations, and the three details that demonstrate product-specific care in `UI-QUALITY-REPORT.md`.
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

Verify committed direction/prototype files, Anthony's selection, frozen plan targets, reference hashes, fidelity thresholds, phone/desktop evidence, state coverage, accessibility/function/performance checks, size warnings, and any noted deviations before wrapping up. Run a first-use walkthrough and use representative feedback if available. Tester availability never blocks release. Use phone emulation if hardware is unavailable and record what was tested. Finish with a short verification summary and one representative capture for material changes.
