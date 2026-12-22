# Fresh Design Playbook

This is the short path to designs that feel specific, gracious, and carefully made instead of basic or AI-generated.

## What to say

Open the app project in Codex or Claude and say:

```text
Use build-polished-apps and the fresh-art-direction process.

Design for the real people and content in this project. Use a local browser
direction board to create three directions for a new identity that are structurally
different, not color variations. Show phone and desktop evidence for each, then stop so I can choose.
Do not build the full prototype or production code until I choose one.
```

You do not need to name a visual trend. The agent will help turn the app's purpose into three precise adjectives, one concept, and one signature detail.

## What you will receive first

Each direction must show:

- A name and one-sentence concept
- Three precise adjectives and three anti-goals
- A different composition, type voice, density, and visual character
- Authorized data source and unavailable states
- Intentional phone and desktop compositions for the same start moment
- The reason it belongs to this audience instead of any generic app

If the options look like the same screen in different colors, reject them and ask for the silhouette test.

## How to choose

Choose the direction that best answers these questions:

1. Does it feel made for these people and this task?
2. Can a first-time person see what to do next?
3. Is there one memorable detail that supports the experience?
4. Does the phone version feel composed for a phone rather than squeezed?
5. Would the design still feel intentional without gradients, shadows, or animation?

The most dramatic screenshot is not automatically the best product. Your choice prevents the agent from spending time building a full prototype for every direction.

## What happens after you choose

Say: “Choose [direction name] and build its clickable prototype.” The agent records that choice, then expands only that direction into a complete primary journey on phone and desktop, including the decisive action, empty, loading, recoverable error, and visible success states.

The prototype is exported as runtime-neutral project files and committed. Screenshots may be included, but they are never the only handoff. You use the clickable prototype before final approval.

When it works, say: “I approve this prototype for implementation.” The agent then freezes the approved `390 × 844` phone and `1440 × 900` desktop screens, creates a stable design target ID, and writes those committed paths and hashes into the implementation plan. Every UI section must cite that target.

The agent must fix implementation mismatches instead of simplifying the design or updating the reference from the weaker app. A material redesign returns to you for approval; routine technical and accessibility work remains the agent's responsibility.

## What travels between agents

Codex, Claude, and Antigravity all receive the same committed files:

- `docs/DESIGN.md`
- the direction evidence under `docs/design/directions/`
- the selected clickable prototype under `docs/design/prototype/`
- the deterministic fixture and approved fidelity manifest
- the active plan's `## Frozen design targets` block

An executor may not invent missing design or replace these files to make its implementation pass. If a material choice is absent, it stops and asks you one question.

## The final quality check

Before sharing the app, ask:

> What are the three details that show a person cared about this product?

Color, rounded corners, and shadows do not count by themselves. The answer should include choices such as typography, content rhythm, platform behavior, a useful signature interaction, carefully written feedback, or an intentional phone composition.

The finished app must also pass phone/desktop fidelity, function, WCAG 2.2 AA accessibility, keyboard/focus, production performance/load, and a first-use walkthrough. Use feedback from representative users when available.
