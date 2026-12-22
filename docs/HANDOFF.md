# App Design System Handoff

## Real data by default

Use authorized real data in live interfaces, private previews and verification. Show empty or unavailable states when data cannot be shown. Use isolated synthetic tests for cases that cannot safely use real data. Keep sensitive values out of Git, captures shared outside the authorized audience and logs. The portable review kit stays disconnected from production.

## December 21, 2026 | Compact layouts and foldables

Anthony asked for persistent design preferences after reviewing core screens and the open Duo. The [first-draft profile](../skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md#compact-layouts-and-foldables) now covers concise labels, common status text, readable rows, shared controls and approved theme boundaries. Check useful paired views, hinge clearance, the on-screen keyboard and continuity while folding or rotating. The existing review and approval steps still apply.

## December 16, 2026 | Interview decisions

The shared approval rules allow focused changes to proceed when meaning, consequence and behavior are preserved. When the primary action moves or the flow changes, show one representative phone before-and-after first and use a clickable preview for flow changes. A clear yes in chat approves the recorded revision and pattern. Apply it to all covered screens, verify each and ask only about exceptions. New identities get three phone and desktop directions. Established identities get options when they offer meaningfully different ways to use the app. Show the strongest asset options with the design. The complete clickable prototype requires approval before production implementation.

The design-contract gate checks a committed approval JSON against the selection, date, revision and scope on the approved-direction path. For focused work without an approval on file, use the current screen as the baseline after checking the project records. For a screenshot difference reproduced on the unchanged revision, record it and continue. Show any new visible difference first. Use phone emulation when real phones are unavailable and record actual coverage.

## December 16, 2026 | Shared intake and approved directions

`design-pass` owns intake and the review scope. Small UI changes reuse the approved direction and focus verification on affected screens, states, interactions and breakpoints. A new interface or substantial redesign uses the same intake for the full `build-polished-apps` workflow. Its [contract validator](../skill/build-polished-apps/assets/design-contract/README.md) accepts either a new direction comparison or a project-owned approval record pinned to a Git commit. Both paths require the committed clickable prototype, phone and desktop interactions, and state coverage.

## December 16, 2026 | First-draft defaults

The [initial profile](../skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md) belongs at intake, before the first layout. Follow [the setup procedure](SETUP-GUIDE.md#starting-another-project) for new projects. Preserve the approved direction of existing apps. A project has its own decisions, data and release scope. The private review kit remains a separate development tool.

## December 16, 2026 | Portable page review

The [review kit](../skill/build-polished-apps/assets/page-review/README.md) adds per-page approval, revision notes, targeted feedback and geometry checks to the existing design process. The booking example is intentionally independent of any existing product. It runs offline by default. Configuring Firebase, publishing a review and releasing a product are separate actions. The host project owns its backend and feedback. The private repository workflow tests the fictional example and production design contracts. Mac-specific visual baselines stay on macOS. See [the December verification record](UI-QUALITY-REPORT.md#december-16-2026--reusable-review-workflow) for the passing comparisons and the two historical screenshot differences.

## Current state

The canonical shared skill lives at `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` and is the source for shared design guidance. Verify skill discovery on the target runtime. The repository is a local tool backed up to the `lovelaceaml-hub/app-design-system` remote; it has no deployed website.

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

Production completion requires the approved phone/desktop fidelity target, primary journey and state coverage, WCAG 2.2 AA checks, keyboard/focus evidence, browser function tests, production performance/load evidence, a human-craft review, and a first-use walkthrough. Tester availability never blocks release.

## Verification

Start with focused tests and follow the current `AGENTS.md` for broader verification. `npm test` runs the full UI and system suites.

Focused checks, from `/Users/anthony/Projects/app-design-system`:

```text
node --test tests/<area>.test.mjs   # only the area you changed
npx playwright test -g "<case>"     # only the UI case you changed
git diff --check
```

The Playwright screenshot baselines are stored only for macOS (`*-chromium-darwin.png`), so the screenshot case cannot pass on Linux or in a cloud session without new, reviewed baselines.

The design-contract tests enforce either two or three direction artifacts or a committed approval record at its cited revision. Both paths require Anthony's recorded choice, one selected clickable prototype, and the important states. The workflow-contract test covers the shared intake, focused small-change path, committed handoff, and frozen-plan rules.

## Boundaries and next work

- Keep `/Users/anthony/Projects/app-design-system/skill/build-polished-apps` canonical and preserve every linked copy as a symlink.
- Keep credentials in Keychain or runtime wrappers. Review sensitive data only through the owning project's approved access controls and exclude it from committed fixtures.
- The skills/plugins/connectors roster decision is still open. Redundant wrappers may be refined or archived only after Anthony approves.
- Reviews: the 2026-11-03 end-to-end review is in [reviews/2026-11-03-review.md](reviews/2026-11-03-review.md).
