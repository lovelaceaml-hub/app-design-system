# Visual Workflow

Use the [page review workflow](../assets/page-review/README.md) on the selected prototype before freezing the target. Verify each changed state with authorized real data where available. Use isolated tests for cases that cannot safely use real data. Treat release authorization as a separate decision.

Start with the shared intake from `design-pass`. Stage 1 applies to a new identity and when an established identity has meaningfully different layout options. Otherwise, for a substantial redesign covered by an existing approved direction, cite the committed approval, revision and scope, then proceed to the prototype. For a small change, use the focused `design-pass` review.

## Default workspace: local browser direction board

Anthony chose a lean, local direction workflow. Build the directions as project-owned HTML and CSS on one local browser direction board, compare them side by side, and export phone and desktop evidence from the browser. The runtime may differ, but the durable result is always committed project files.

Do not require a paid account, install another design service, or substitute Figma/Canva without Anthony’s choice. The direction board is for choosing a point of view; it does not replace the clickable prototype or responsive browser verification.

## Stage 1 — compare design options

Before generating anything, read `fresh-art-direction.md` and write: audience, first successful moment, primary task, constraints, concept sentence, three precise visual adjectives, signature move, composition rule, type voice, color/material logic, anti-goals, and the authorized data source.

Generate **three** directions for a new identity, or **two or three** layouts within an established identity when they change how the app can be used. Use the same start moment. Show intentional phone and desktop compositions for each option. Compare visual choices on at least four axes for a new identity and use the silhouette test.

This is a choice round, not three implementation projects. Use enough screens to make hierarchy, navigation, decisive action, and responsive character judgeable. Export privacy-safe phone and desktop evidence for every direction to `docs/design/directions/` and commit it.

Present the directions together. Record Anthony’s explicit selection, date, and note in `docs/DESIGN.md` before expanding a direction.

## Stage 2 — prototype only the selected direction

Turn the selected direction into one complete clickable model that Anthony can use before production approval. It must cover:

- the primary start-to-finish journey and decisive action;
- empty, loading, recoverable error, and visible success states;
- intentionally composed phone and desktop layouts;
- keyboard focus, recovery or Undo, and a reduced-motion-safe result.

Export the prototype as project-owned HTML/CSS/JavaScript/assets under `docs/design/prototype/`, or commit another runtime-neutral package with exact local run instructions. The prototype must not depend on a single runtime’s chat memory, proprietary canvas access, or an expiring share link.

Document the prototype route, tested interactions, selected direction, tokens, components, imagery, responsive composition, anti-goals, motion, canonical viewports, and deterministic reference content in `docs/DESIGN.md`.

## Stage 3 — freeze the implementation contract

After Anthony explicitly approves the complete prototype, follow `design-fidelity.md` and run `design:approve`. Commit the approved images and manifest as a dedicated design milestone.

Then add `## Frozen design targets` to the active plan. Give the target a stable ID and cite `docs/DESIGN.md`, the committed prototype, the fidelity manifest, reference commit, viewports, fixture, required states, and allowed deviations. Every implementation section that changes UI must cite that same target ID and run `design:verify` against the frozen files.

## Runtime-agnostic handoff

Tell the coding agent:

> Build frozen design target `<target ID>` from the committed `docs/DESIGN.md`, prototype bundle, deterministic fixture, and approved fidelity manifest named in the active plan. Preserve its concept, signature move, composition, type voice, responsive layouts, platform behavior, and states. Do not invent missing design, fall back to framework defaults, or update references to hide a mismatch. If a material decision is missing, stop for one question to Anthony and log the answer. Run `design:verify`, `performance:verify`, and the function/accessibility gates in `UI-QUALITY-REPORT.md`.

Include only paths and links accessible to the receiving agent.

## Art direction

Use the approved concept, adjectives, signature move, and composition rule to guide type scale, density, color, imagery, radius, and motion. Prefer deliberate hierarchy, varied but purposeful rhythm, strong text contrast, carefully edited content, and restrained effects. Avoid trend labels as requirements—especially default glassmorphism, arbitrary gradients, repeated floating cards, pill-heavy interfaces, fake metrics, or decorative motion.
