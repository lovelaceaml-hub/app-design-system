# Performance Quality Package

Copy these files into a new app or future redesign alongside the design-fidelity package:

- `scripts/performance-quality.mjs`
- `performance-quality.config.mjs`
- the `performance:verify` package script

Configure the production build command, stable measurement routes with authorized data or isolated fixtures where real data is unsafe or unauthorized, and one safe representative load route, then run:

```text
npm run performance:verify
```

For a deployed or packaged app:

```text
npm run performance:verify -- --target-base-url https://approved-preview.example
```

The command writes `test-results/performance-quality/results.json` and `report.md`. Core speed or stability failures block completion. Initial JavaScript and transfer-size warnings also block completion unless Anthony approved a specific documented exception.

For a local target, the command builds first and serves the production artifact. Phone routes use a simulated fast mobile connection, and every route is measured on both a first and repeat visit in the same browser context. A deployed target still requires dated deployment and cold-start evidence in the project report.

This development check does not pretend to be real-user field data. Keep production Core Web Vitals and provider response monitoring in `UI-QUALITY-REPORT.md`. Cold-start evidence requires a dated provider artifact and measured p95 or at least four genuinely cold samples; an explanatory sentence or cache-busted warm requests cannot pass.
