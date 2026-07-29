# Visual Workflow

## Choose a workspace

| Situation | Default | Use it for |
| --- | --- | --- |
| Fast exploration | Browser direction boards or Claude Design | Compare three complete directions without spending limited external-tool calls |
| Antigravity or Google-centered work | Google Stitch | Google-native visual exploration and handoff |
| Team or long-lived design handoff | Optional Figma | Durable shared components, variables, comments, and structured handoff |

Do not require a paid account, plugin, or external service without the owner’s approval. A visual workspace informs implementation; it does not replace responsive browser verification.

The workflow does not depend on Figma. For solo work, the browser direction boards, screenshots, `DESIGN.md`, and tested implementation are enough. If a project needs a long-lived shared design file, use free Figma Starter after local exploration and reserve its limited agent access for the approved journey, reusable system, and implementation comparison. If Figma is disconnected or a free-plan limitation blocks an action, continue with browser evidence and project-owned design documents; do not request a purchase without approval.

## Direction brief

Before generating anything, read `fresh-art-direction.md` and write: audience, first successful moment, primary task, constraints, concept sentence, three precise visual adjectives, signature move, composition rule, type voice, color/material logic, anti-goals, and realistic content examples. Create three directions that differ on at least four visual axes and pass the silhouette test—not just color.

For each direction provide clickable key moments on phone and desktop, not only screenshots. Show the primary start-to-finish journey, decisive action, empty/loading/error/success states, recovery, and feedback. The selected direction must become a complete clickable model that Anthony can use before approval. Explain why the direction belongs to this product and which common AI defaults it intentionally avoids. Decide with the product owner before production coding. Document the prototype route, tested interactions, approved direction, tokens, components, imagery, responsive composition, anti-goals, motion, canonical viewports, and deterministic reference content in `DESIGN.md`.

After Anthony explicitly selects a direction, follow `design-fidelity.md` and run `design:approve` before production implementation. The frozen images and hashes become the acceptance target.

## Handoff prompt

Tell the coding agent: “Build the approved clickable direction from `docs/DESIGN.md` and its versioned fidelity references. Preserve its concept, signature move, composition, type voice, deterministic content, responsive layouts, platform behavior, and all system states. Do not fall back to framework defaults or update the approved references to hide a mismatch. Run `design:verify` and `performance:verify`, correct failures, and apply the distinctiveness, human-craft, usability, accessibility, hosting, and speed gates in `UI-QUALITY-REPORT.md`.” Include design files/links only when they are accessible to the agent.

## Art direction

Use the approved concept, adjectives, signature move, and composition rule to guide type scale, density, color, imagery, radius, and motion. Prefer deliberate hierarchy, varied but purposeful rhythm, strong text contrast, carefully edited content, and restrained effects. Avoid trend labels as requirements—especially default glassmorphism, arbitrary gradients, repeated floating cards, pill-heavy interfaces, fake metrics, or decorative motion.
