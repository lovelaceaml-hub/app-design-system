# Design-to-Build Fidelity Gate

Use this gate for every new app and every future redesign that begins with an approved visual direction. Existing stable interfaces do not need a retrofit until they are redesigned.

## 1. Make the design eligible for approval

Do not ask Anthony to approve a hero screen alone. Show the complete primary journey, decisive action, useful empty state, bounded loading state, recoverable error, visible success, and intentional phone and desktop compositions. Use authorized real data in private review. Keep sensitive values out of committed references.

The config assigns every screenshot one role: `primary`, `decisive-action`, `empty`, `loading`, `error`, or `success`. Approval requires all six roles, with separate canonical phone and desktop cases for `primary`. Additional cases may cover more journey screens or target platforms.

Record the selected direction, exact source route or exported PNGs, approval date, screen list, canonical viewports, deterministic fixture, and allowed deviations in `docs/DESIGN.md`.

## 2. Freeze the acceptance target

Copy `assets/design-fidelity/` into the app and install its development-only dependencies. The default viewports are:

- Phone: `390 × 844`
- Desktop: `1440 × 900`

Complete `design-fidelity.config.mjs`. Set `direction.status` to `approved`, `approvedBy` to `Anthony`, `approvedOn` to the date, `approvalRevision` to `1`, and `approvalNote` to a specific record of what Anthony selected only after he explicitly chooses the direction.

Run:

```text
npm run design:approve
```

The command captures or imports PNG references, computes SHA-256 hashes, and writes a versioned manifest under `tests/design-fidelity/approved/`. Keep that folder in Git. Never place secrets, real member names, private contacts, health information, credentials, or other personal data in a fixture or screenshot.

Commit the manifest and reference PNGs as a dedicated design-approval milestone before implementation. `design:verify` fails while they are untracked, staged, or modified and records the exact reference commit in its evidence.

The command refuses to overwrite an existing approved manifest. Use `--replace-approved-reference` only after a material revision has been shown to Anthony and approved, then increase `approvalRevision` and write a different approval note describing the accepted revision. A repeated revision or approval note fails. Do not recapture references from the weaker implementation to make a test pass.

## 3. Build against deterministic content

Match the data, state, viewport, locale, timezone, color scheme, reduced-motion setting, and device scale across the design and implementation. Freeze only evidence safe for the repository audience. Use permissible, non-sensitive real data for reference captures or capture the empty or unavailable state. Use synthetic fixtures only in isolated tests when real data cannot safely or permissibly be used. Keep captures and tests disconnected from production writes.

Preserve the approved:

- Composition and responsive hierarchy
- Type family, scale, weight, line breaks, and density
- Color, material, imagery, icon treatment, radius, and elevation
- Signature design element and dominant action
- Empty, loading, error, success, and decisive interaction states

An implementation may improve semantics, focus, reduced motion, labels, or contrast without changing the design character. If a necessary accessibility or usability correction materially changes the composition or signature treatment, revise the design source and show it to Anthony before replacing the references.

## 4. Verify continuously

Run:

```text
npm run design:verify
```

The tool verifies reference hashes, captures the real implementation at the same sizes, compares pixels with a default one-percent maximum mismatch, and writes actual screenshots, difference maps, JSON results, and `report.html` under `test-results/design-fidelity/local/`.

Missing references, altered hashes, mismatched dimensions, absent phone/desktop cases, or any case over the limit fails. A case may be stricter than one percent but never more permissive.

Masks are exceptional. Each requires a specific reason, may cover no more than five percent of the viewport in total, and cannot cover navigation, headings, primary actions, or elements marked with `data-signature-design` or `data-direction-signature`. Prefer deterministic content instead of masks.

When deployment is part of the task, also verify the live or packaged build:

```text
npm run design:verify -- --target-base-url https://the-live-app.example
```

Live evidence is kept separately under `test-results/design-fidelity/live-<host>/`. Use the same `--target-base-url` with `design:review` to rebuild that report.

## 5. Review and finish

Run `npm run design:review` and compare approved and real phone/desktop screens for composition, typography, spacing, color, imagery, responsive behavior and signature character. If the same difference appears in the unchanged revision under the same conditions, attach that comparison, record it as baseline drift and continue. Show Anthony any new visible change first. Preserve the strict results, approved images and thresholds. Additional reviewers are optional.

Record every case, mismatch percentage, reviewer decision, and approved deviation in `UI-QUALITY-REPORT.md`. The fidelity gate supplements functional, accessibility, platform, and first-time-user tests; it does not replace them.

For Flutter, use the same approval manifest and privacy rules with golden tests plus simulator screenshots. For Tauri, verify the webview with this Playwright package and inspect the packaged window, menus, title bar, and platform behavior separately.
