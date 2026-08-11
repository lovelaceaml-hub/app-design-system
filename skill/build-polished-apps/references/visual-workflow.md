# Visual Workflow

## Default workspace: Google Stitch

Anthony chose a lean Stitch workflow after a live demo. Use Stitch for visual generation, design-system management, permitted reference uploads, and runtime-neutral export/handoff. The access method may differ by runtime, but the durable result is always committed project files.

Do not require a paid account, install another design service, or substitute Figma/Canva without Anthony’s choice. A remote Stitch project informs the work; it does not replace committed evidence or responsive browser verification.

## Stage 1 — compare two or three directions

Before generating anything, read `fresh-art-direction.md` and write: audience, first successful moment, primary task, constraints, concept sentence, three precise visual adjectives, signature move, composition rule, type voice, color/material logic, anti-goals, and realistic fictional content.

Generate **two or three** structurally different directions for the same start moment. Each must include intentional phone and desktop compositions and differ on at least four visual axes. Use the silhouette test and explain why it belongs to this product, what familiar patterns keep it understandable, and which common AI defaults it rejects.

This is a choice round, not three implementation projects. Use enough screens to make hierarchy, navigation, decisive action, and responsive character judgeable. Export privacy-safe phone and desktop evidence for every direction to `docs/design/directions/` and commit it. A Stitch screen ID or URL is useful metadata, never the only artifact.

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

## When Stitch is unavailable

Preserve the product brief and direction specifications. Tell Anthony the connection is unavailable and ask whether to wait or use the local browser direction-board fallback. Do not silently reroute to another external tool, and do not let an executor invent the design during production implementation.

## Art direction

Use the approved concept, adjectives, signature move, and composition rule to guide type scale, density, color, imagery, radius, and motion. Prefer deliberate hierarchy, varied but purposeful rhythm, strong text contrast, carefully edited content, and restrained effects. Avoid trend labels as requirements—especially default glassmorphism, arbitrary gradients, repeated floating cards, pill-heavy interfaces, fake metrics, or decorative motion.
