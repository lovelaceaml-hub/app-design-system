# Visual Workflow

## Choose a workspace

| Situation | Default | Use it for |
| --- | --- | --- |
| Most projects | Claude Design | Fast visual exploration and a clickable primary journey |
| Antigravity or Google-centered work | Google Stitch | Google-native visual exploration and handoff |
| Complex, long-lived product design | Figma | Shared source of truth, comments, and structured MCP handoff |

Do not require a paid account, plugin, or external service without the owner’s approval. A visual workspace informs implementation; it does not replace responsive browser verification.

## Direction brief

Before generating anything, write: audience, first successful moment, primary task, constraints, three visual adjectives, one visual motif, and content examples that resemble the real app. Create three directions that differ in hierarchy, composition, and tone—not just color.

For each direction show the primary start-to-finish journey on a phone and desktop-sized screen, including the decisive action and feedback. Decide with the product owner before coding. Document the approved direction, tokens, components, imagery, and motion in `DESIGN.md`.

## Handoff prompt

Tell the coding agent: “Build the approved direction from `docs/DESIGN.md`. Preserve the primary journey, use real-looking content, provide responsive layouts and all system states, and apply the quality gate in `UI-QUALITY-REPORT.md`.” Include design files/links only when they are accessible to the agent.

## Art direction

Use the chosen adjectives and motif to guide type scale, density, color, imagery, radius, and motion. Prefer deliberate hierarchy, generous but purposeful spacing, strong text contrast, and restrained effects. Avoid trend labels as requirements—especially a default glassmorphism look, arbitrary gradients, or decorative motion.

