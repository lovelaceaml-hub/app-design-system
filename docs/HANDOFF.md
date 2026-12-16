# App Design System Handoff

## December 16, 2026 | First-draft defaults

The [initial profile](../skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md) belongs at intake, before the first layout. Follow [the setup procedure](SETUP-GUIDE.md#starting-another-project) for new projects. Preserve the approved direction of existing apps. A project has its own decisions, data and release scope. The private review kit remains a separate development tool.

## December 16, 2026 | Portable page review

The [review kit](../skill/build-polished-apps/assets/page-review/README.md) adds per-page approval, revision notes, targeted feedback and geometry checks to the existing design process. The booking example is intentionally independent of any existing product. It runs offline by default. Configuring Firebase, publishing a review and releasing a product are separate actions. The host project owns its backend and feedback. The private repository workflow tests the fictional example and production design contracts. Mac-specific visual baselines stay on macOS. See [the December verification record](UI-QUALITY-REPORT.md#december-16-2026--reusable-review-workflow) for the passing comparisons and the two historical screenshot differences.

## Current state

The canonical shared skill lives at `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` and is the source for shared design guidance. Verify skill discovery on the target runtime. The repository is a local tool backed up to the existing private `lovelaceaml-hub/app-design-system` remote; it has no deployed website.

On 2026-08-10 (commit `eaf1aa4`, "Rebuild the design workflow around frozen prototypes"), Section 7 of a Codex-run workflow plan rebuilt the workflow around this fixed planning sequence. That plan file is no longer on this Mac; the commit and this repository's tests hold what it decided.

1. Short product and hosting interview.
2. Two or three privacy-safe visual directions on a local browser direction board (the default since Anthony retired Google Stitch on September 30, 2026).
3. Anthony explicitly selects one direction.
4. Only the selected direction becomes a complete clickable phone/desktop prototype.
5. Runtime-neutral prototype files, fidelity references, and a stable target ID are committed and frozen into the active implementation plan.
6. Every UI implementation section cites those targets; executors do not invent or silently simplify design.

## Recent changes (2026-11-03 review)

- The hosting recommender no longer gives Firebase Hosting Spark to a static app that needs sign-in or restricted access; `references/design-hosting-interview.md` and `docs/HOSTING-GUIDE.md` say the same.
- The four contract scripts now run when launched through the linked skill folders.

## Quality contract

Production completion still requires the approved phone/desktop fidelity target, primary journey and state coverage, WCAG 2.2 AA checks, keyboard/focus evidence, browser function tests, production performance/load evidence, a human-craft review, and a no-instructions first-time-user test.

## Verification

Full-suite testing needs Anthony's explicit approval (rule dated 2026-10-17 in `AGENTS.md`). `npm test` is the full suite, and running `npm run test:ui` plus `npm run test:system` together recreates it, so do not run that pair by default.

Focused checks, from `/Users/anthony/Projects/app-design-system`:

```text
node --test tests/<area>.test.mjs   # only the area you changed
npx playwright test -g "<case>"     # only the UI case you changed
git diff --check
```

The Playwright screenshot baselines are stored only for macOS (`*-chromium-darwin.png`), so the screenshot case cannot pass on Linux or in a cloud session without new, reviewed baselines.

The design-contract tests specifically enforce two-or-three direction artifacts, Anthony's recorded choice, one selected clickable prototype, and the important states. The workflow-contract test enforces the committed handoff and frozen-plan rules.

## Boundaries and next work

- Keep `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` canonical and preserve every linked copy as a symlink.
- Keep credentials in Keychain/runtime wrappers and real personal or production data out of visual tools and committed fixtures.
- The skills/plugins/connectors roster decision is still open. Redundant wrappers may be refined or archived only after Anthony approves.
- Reviews: the 2026-11-03 end-to-end review is in [reviews/2026-11-03-review.md](reviews/2026-11-03-review.md).
