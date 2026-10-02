# App Design System Handoff

## Current state

The canonical shared skill lives at `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` and is linked into Claude, Codex, the Projects workspace, and Antigravity. The repository is a local tool backed up to the existing private `lovelaceaml-hub/app-design-system` remote; it has no deployed website.

On 2026-08-10 (commit `eaf1aa4`, "Rebuild the design workflow around frozen prototypes"), Section 7 of a Codex-run workflow plan rebuilt the workflow around this fixed planning sequence. That plan file is no longer on this Mac; the commit and this repository's tests hold what it decided.

1. Short product and hosting interview.
2. Two or three privacy-safe visual directions on a local browser direction board (the default since Anthony retired Google Stitch on September 30, 2026).
3. Anthony explicitly selects one direction.
4. Only the selected direction becomes a complete clickable phone/desktop prototype.
5. Runtime-neutral prototype files, fidelity references, and a stable target ID are committed and frozen into the active implementation plan.
6. Every UI implementation section cites those targets; executors do not invent or silently simplify design.

## Quality contract

Production completion still requires the approved phone/desktop fidelity target, primary journey and state coverage, WCAG 2.2 AA checks, keyboard/focus evidence, browser function tests, production performance/load evidence, a human-craft review, and a no-instructions first-time-user test.

## Verification

From `/Users/anthony/Projects/app-design-system` run:

```text
npm run test:system
npm run test:ui
git diff --check
```

The design-contract tests specifically enforce two-or-three direction artifacts, Anthony's recorded choice, one selected clickable prototype, and the important states. The workflow-contract test enforces the committed handoff and frozen-plan rules.

## Boundaries and next work

- Keep `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` canonical and preserve every linked copy as a symlink.
- Keep credentials in Keychain/runtime wrappers and real personal or production data out of visual tools and committed fixtures.
- Section 8 owns the separate skills/plugins/connectors roster decision. It may refine or archive redundant wrappers only after Anthony approves its verdicts.
- Independent cross-system review of this overhaul remains deferred to Section 13.
