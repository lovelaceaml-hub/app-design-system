# App Design System contract

## Orientation

This private repository is Anthony's canonical cross-runtime design workflow, reusable skill, contract packages, starter kit, and verification harness. It has no deployed website. Read `README.md`, `skill/build-polished-apps/SKILL.md`, and `docs/HANDOFF.md` first.

## Plan and Build log

The active cross-project plan is `/Users/anthony/.claude/plans/i-m-having-codex-take-memoized-ritchie.md`; its `## Build log` is the routing and completion record. Section 7 owns the directions → Anthony choice → clickable prototype → frozen plan targets rebuild. Do not begin Sections 8–14 here.

## Verification

Run from `/Users/anthony/Projects/app-design-system`:

```text
npm run test:system
npm run test:ui
git diff --check
```

Also inspect the complete diff, confirm all shared skill locations resolve to the canonical `skill/build-polished-apps` directory, and check that the active plan's Build log matches pushed commits.

## Traps and boundaries

- Edit the canonical skill here; linked skill directories must remain symlinks, never copies.
- The local browser direction board is the chosen lean visual workspace; do not add an external design service without Anthony's choice. Design artifacts must be privacy-safe committed files.
- Credentials stay in Keychain/runtime wrappers. Never print or commit them.
- The repository has no deployment trigger. Push only the existing private `main` remote after explicit-file staging and full diff inspection.
- Preserve unrelated work. Material design-process changes must be reflected in the skill, affected contracts/tests, README, and handoff together.
