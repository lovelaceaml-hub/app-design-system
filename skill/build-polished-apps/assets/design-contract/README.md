# Design Contract Gate

Copy this package for a new interface or substantial redesign after establishing the direction and before prototype approval. For a small UI change, use focused `design-pass` checks on the affected surfaces and states.

Use one source of direction evidence:

- **New identity or new layout choice.** Set `newIdentity: true` and supply exactly three directions for a new visual identity. For meaningfully different layouts within an established identity, set it to `false` and supply two or three directions. Each direction needs committed phone and desktop artifacts. Record Anthony's `selection`. Keep the candidate research in `docs/DESIGN-CANDIDATES.json` and show only the strongest options alongside the design. Existing version 2 comparison configs without `newIdentity` keep their two-or-three rule.
- **Approved direction.** Replace `directions` with the `approvedDirection` object below and set `newIdentity: false`. Use a project-local JSON record at a full commit. The gate reads that exact Git blob and checks the selected direction, reviewer, approval date, note, revision and scope. A clear yes in chat can support that record. Keep the chat reference private and use a privacy-safe approval summary in Git. Omit `candidateManifest` when reusing retained assets only. Supply it when considering new external assets.

```js
approvedDirection: {
  recordPath: "docs/design/approvals/review-v2.json",
  recordCommit: "<full commit hash containing the recorded approval>",
  revision: "review-v2",
  scope: "Approved intake journey, responsive composition and shared controls.",
},
```

The committed JSON carries the same values as `selection` and `approvedDirection`:

```json
{
  "version": 1,
  "decision": "approved",
  "directionId": "intake",
  "selectedBy": "Anthony",
  "selectedOn": "2026-12-16",
  "note": "Approved the representative phone and desktop intake treatment.",
  "revision": "review-v2",
  "scope": "Approved intake journey, responsive composition and shared controls."
}
```

For a historical approval, record those fields from the confirmed evidence and commit the privacy-safe JSON before using the full-contract reuse path. An existing screen is a baseline for focused checks when no approval is on file.

Both paths require:

- one committed runtime-neutral prototype artifact;
- phone and desktop interaction checks for that selected prototype;
- at least four primary-journey moments plus unique empty, loading, error, and success states;
- whether signature motion is part of the approved direction.

Run this command before `design:approve`:

```text
node scripts/design-contract.mjs
```

The command checks the committed direction evidence and prototype, then opens the selected prototype, every journey moment, and every important state at the canonical phone and desktop sizes. It activates each documented control and rejects an outcome that was already visible before the action. Each important state must show its own marker while hiding the other three. It tests approved signature motion with both normal and reduced-motion settings. The approval record remains the source for confirming that Anthony's approval actually covers the work.

The gate rejects invalid direction evidence, mismatched approval fields, missing committed files, malformed selection data, inert prototypes, duplicate states, broken signature motion, and incomplete candidate evidence where required. Get Anthony's approval of the complete clickable prototype, then freeze the approved references and cite them under `## Frozen design targets` before production implementation.
