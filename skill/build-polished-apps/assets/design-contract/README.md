# Design Contract Gate

Copy this package before direction approval. Record all seven candidate categories in `docs/DESIGN-CANDIDATES.json`, marking irrelevant categories with a specific reason. Every relevant category needs five direct reference links, five exact adoption candidates with license/cost/performance/responsive evidence, and only one to three auditioned finalists.

Configure three directions, phone and desktop interaction checks, at least four selected primary-journey moments, unique selectors for the four important states, and whether signature motion is part of the approved direction. Every interaction needs an outcome selector that is absent before activation and visible afterward. When signature motion is relevant, identify its deterministic initial/final state marker and reduced-motion-safe outcome. Run this command before `design:approve`:

```text
node scripts/design-contract.mjs
```

The command opens every direction, every selected-journey moment, and every important state at the canonical phone and desktop sizes. It activates each documented control and rejects an outcome that was already visible before the action. Each important state must show its own marker while hiding the other three. It tests approved signature motion with both normal and reduced-motion settings. Static boards, inert controls, duplicate states, broken signature motion, incomplete shortlists, homepage/search links, and missing adoption evidence fail closed.
