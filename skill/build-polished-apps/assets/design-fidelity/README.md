# Design Fidelity Package

Copy this package into a new app or future redesign after the project has Playwright:

- Copy `design-fidelity.config.mjs` to the project root.
- Copy `scripts/design-fidelity.mjs` into the project's `scripts/` folder.
- Add the three commands from `package-scripts.json` to `package.json`.
- Add `pixelmatch` and `pngjs` as development-only dependencies.
- Keep `tests/design-fidelity/approved/` in Git.
- Ignore `test-results/design-fidelity/`.

The agent completes the config with privacy-safe deterministic routes or exported PNGs. The primary journey must include `390 × 844` phone and `1440 × 900` desktop cases. Separate required cases freeze the decisive action plus useful empty, loading, error, and success states; one attractive screen at two sizes cannot pass approval.

## Commands

```text
npm run design:approve
npm run design:verify
npm run design:review
```

`design:approve` fails until `direction.status`, `approvedBy`, `approvedOn`, `approvalRevision`, and a specific `approvalNote` record Anthony's explicit selection. It refuses to replace existing references unless the material revision has been shown to Anthony, the revision number and approval note both change, and the agent deliberately uses `--replace-approved-reference`.

Commit the approved manifest and PNG files as a dedicated design-approval milestone before implementation. `design:verify` fails if those files are untracked, staged, or modified.

`design:verify` checks reference hashes, captures the real app with the same deterministic data and viewports, and fails above the one-percent default mismatch limit. It writes actual screenshots, difference maps, JSON evidence, and a local HTML review gallery under `test-results/design-fidelity/local/`.

`design:review` rebuilds the gallery from the most recent verification without changing references.

For a deployed app, run:

```text
npm run design:verify -- --target-base-url https://the-approved-live-app.example
```

Alternate targets keep separate evidence under `test-results/design-fidelity/live-<host>/`. Review one with:

```text
npm run design:review -- --target-base-url https://the-approved-live-app.example
```

Never place member names, credentials, protected health information, private contacts, or other personal data in reference screenshots.
