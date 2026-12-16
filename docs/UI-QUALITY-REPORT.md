# UI Quality Report: Fresh Interface Studio

## December 16, 2026 | Reusable review workflow

The [review starter](../skill/build-polished-apps/assets/page-review/README.md) uses two fictional booking examples. The [browser workflow](https://github.com/lovelaceaml-hub/app-design-system/actions/runs/49927572083) records desktop, mobile, interaction and geometry checks. The example intentionally includes an orphaned action in Before. Check the After results separately. An automated pass never approves a design.

- [Verified run for `e38c650`](https://github.com/lovelaceaml-hub/app-design-system/actions/runs/49927572083) passed 29 system tests and 20 browser checks. Chromium, Firefox and WebKit each measured 104 paired comparisons covering 2 pages, 26 widths and 2 text/theme combinations. Each engine flagged 46 Before cases and no After cases, with zero runtime errors. Run the checks again on every product.
- A new project with the same page IDs had an empty checklist. Returning to the original project restored its decisions. The same sample and equivalent config built identical offline files in two locations. A new design or project changed the fingerprint.
- Actual browser checks exercised side-by-side display, full-width views, high-density touch coordinates, matched actions, adjustments, targeting, notes, undo, reopen and reload. A separate image-only comparison loaded two exported pages, hid live style controls and recorded a revision request. The optional Firebase version compiled with independent fixture settings. No new service was provisioned for the generic kit.
- Enlarged text uncovered overflow in the older starter's header, navigation sample, spacing scale, status content, description grid and summary columns. The fixes use available text width. The browser regression includes both sides of the 608px and 832px transitions. An additional local wide-font check covered 25 widths from 320px through 1920px.
- The two strict historical macOS screenshot checks remain open. The pinned browser found 10 differing desktop pixels and 7 mobile pixels compared with the July references, both before and after this change. A separate same-browser capture comparing commit `5d4543c` with the updated starter at default text had identical decoded pixels on desktop and mobile. The approved images and thresholds are unchanged.
- Hardware touch, genuine software keyboards, screen readers and actual service sign-in must still be tested for each target app. Record those results in that application's report.

## August 10, 2026 | Starter kit checks

**Checked:** August 10, 2026
**Interface:** `starter-kit/` component gallery and direction lab
**Purpose:** Confirm that the reusable foundation demonstrates clearly different visual directions, behaves correctly, and remains accessible before other projects copy from it.

## Result

The automated, accessibility, responsive, visual, approved-design fidelity, hosting-recommendation, and performance-evaluation checks pass. The rebuilt planning contract now requires two or three committed direction sets, Anthony's recorded choice, one committed runtime-neutral clickable prototype, and frozen plan targets before implementation. The reusable fidelity gate still fails closed unless a project has Anthony-approved, committed references for the primary journey and important states at the required phone and desktop sizes. This report does not claim that automation proves a resulting app is intuitive, distinctive, or fast for every real user; every adaptation still requires full-size design review, production monitoring, and real-person testing.

## Permanent fidelity gate

| Check | Result | Evidence |
| --- | --- | --- |
| Faithful implementation | Pass | Seven approved cases compare at 0% changed pixels, including the primary phone and desktop compositions. |
| Complete reference package | Pass | Primary journey, decisive action, empty, loading, error, and success roles are required before approval. |
| Typography regression | Correctly blocked | An intentional type-family, size, and tracking change exceeded the 1% limit. |
| Spacing regression | Correctly blocked | Intentional padding and gap changes exceeded the 1% limit. |
| Color regression | Correctly blocked | Intentional foreground, background, surface, and border changes exceeded the 1% limit. |
| Layout regression | Correctly blocked | An intentional column and content-order change exceeded the 1% limit. |
| Imagery regression | Correctly blocked | An intentional signature-art shape, color, and composition change exceeded the 1% limit. |
| Reference integrity | Pass | Missing, altered, replaced-without-new-approval, uncommitted, and contract-mismatched references fail closed. |
| Protected composition | Pass | Navigation, headings, primary actions, and signature design elements cannot be masked directly or through a wrapper. |
| Local and deployed targets | Pass | Alternate target verification keeps separate evidence instead of overwriting local results. |
| External design export | Pass | A privacy-safe PNG export can serve as the approved source without requiring Figma. |
| Independent review | Pass | A fresh reviewer found no remaining completion-blocking issues after rechecking the implementation and both policy adapters. |

Each project records per-screen mismatch percentages and reviewer decisions in its own `UI-QUALITY-REPORT.md`. The reusable test intentionally breaks the approved design to prove the gate catches visual regressions instead of merely exercising the success path.

## External asset system

| Check | Result | Evidence |
| --- | --- | --- |
| Shared agent access | Pass | The reviewed `@21st-dev/cli` 1.15.0 is installed in Anthony’s user-owned `~/.local` tools folder and available to Claude and Codex. |
| Live catalog discovery | Pass | The shared `lovelaceaml-hub` free account returned three current component candidates for an accessibility-focused motion query without consuming a code retrieval. |
| Credential safety | Pass | The saved 21st authentication file is local, excluded from project repositories, and owner-only (`600`). |
| Free-first authority boundary | Pass | Search and retrieval are allowed; paid generation, publishing, editing, deletion, submission, profile changes, and credit spending require a separate explicit request. |
| Catalog integrity | Pass | Ten reviewed sources have unique IDs, HTTPS source and current-terms links, platform/category metadata, cost and license modes, and a shipping rule. |
| Project evidence contract | Pass | `ASSET-SOURCES.md` requires exact source, creator, checked terms, local path, modifications, product job, attribution, motion fallback, dependency/privacy review, responsive evidence, and fidelity coverage. |
| Motion quality | Pass | Motion needs a useful job, keyboard/touch equivalence, reduced-motion meaning, flashing protection, phone performance, and stable fidelity evidence. |
| Framework fit | Pass | React sources stay in React projects; buildless PWAs use project-owned CSS/Web Animations/SVG or a specifically licensed Lottie asset instead of importing React. |
| Independent review | Pass | A fresh reviewer rechecked workflow ordering, React Bits licensing, 21st terms, repeatable per-asset evidence, and normal-test enforcement and found no remaining blockers. |
| Two organized shortlists | Pass | Every relevant category requires five exact item links in the reference and adoption rounds before narrowing to one to three finalists. |
| Direction choice is bounded | Pass | The contract accepts exactly two or three committed phone/desktop direction artifact sets and requires Anthony's dated selection before prototype approval. |
| Static-only approval blocked | Pass | The selected direction needs one committed clickable phone/desktop prototype, at least four journey moments, and the important states. |
| Mechanical click proof | Pass | The contract browser activates the selected prototype and at least four journey moments at phone and desktop sizes; each explicit outcome must be absent before activation and visible afterward. |
| Frozen plan handoff | Pass | The workflow contract requires a stable target ID, committed prototype and fidelity files, and matching references in every UI implementation section. |
| Important-state identity | Pass | Empty, loading, error, and success each require a unique visible selector at phone and desktop sizes, while the other three state markers must be hidden; four identical generic shells cannot pass. |
| Signature motion proof | Pass | Approved signature motion must change its deterministic state marker and retain a visible outcome with both normal and reduced-motion settings; a deliberately inert version fails. |

The system does not automatically install a search result. Retrieved code remains untrusted input and must pass source, dependency, privacy, accessibility, performance, responsive, licensing, and fidelity review first.

## Hosting and performance system

| Check | Result | Evidence |
| --- | --- | --- |
| Full-stack default | Pass | The 500-visit/day, 50-simultaneous-user scenario recommends Firebase App Hosting Blaze, 512 MiB, concurrency 80, `minInstances: 0`, `maxInstances: 3`, and measure-then-warm. |
| Static default | Pass | Only a genuinely static app without database, uploads, jobs, email, AI, or real-time services recommends Firebase Hosting Spark. |
| Existing architecture | Pass | Vercel/Supabase stays in place when migration has no clear benefit. |
| High-burst scaling | Pass | More than 50 simultaneous users or a scheduled burst raises the tested ceiling to 10 without forcing a warm instance. |
| Sensitive local boundary | Pass | Sensitive local work remains bound to `127.0.0.1` behind Tailscale until public hosting is approved. |
| Cost controls | Pass | The decision record requires $5/$10/$20/$25 alerts, a $25 manual review, and an explicit reminder that Firebase alerts are not hard caps. |
| Core performance failures | Pass | LCP, INP, CLS, response, primary-data, 5xx, load p95, and slowdown regressions fail mechanically. |
| Size warnings | Pass | JavaScript and transfer warnings block completion unless Anthony approves a specific documented exception. |
| Missing evidence | Pass | Missing routes, fewer than four samples, missing 50-user load evidence, missing cold-start strategy, and weak exceptions fail closed. |
| Production and network evidence | Pass | Local runs require a production build and production server; phone routes use simulated fast mobile networking and every route must include passing first-visit and repeat-visit evidence. |
| Public-cache freshness | Pass | The questionnaire requires a public-content freshness answer and turns it into a specific `s-maxage`/`stale-while-revalidate` policy; private content remains `private, no-store`. |
| Cold-start proof | Pass | Non-static apps require a dated provider artifact with measured p95 or four genuinely cold samples; prose and cache-busted warm requests cannot pass. |

## Browser evidence

| Check | Desktop | Phone |
| --- | --- | --- |
| Page loads and main heading is visible | Pass | Pass |
| Example form accepts a project name and confirms the save | Pass | Pass |
| Every live demonstration control gives feedback | Pass | Pass |
| Tabs reveal matching content and support arrow keys | Pass | Pass |
| Empty, loading, error, and success examples are present | Pass | Pass |
| Three direction concepts and unique signatures are present | Pass | Pass |
| Long content and 200% text size avoid page-level horizontal scrolling | Pass | Pass |
| Automated axe accessibility scan, including the open dialog | No detected violations | No detected violations |
| Keyboard operation of responsive controls | Dialog opens and closes | Navigation opens and closes |
| Approved full-page screenshot comparison | Pass | Pass |

The approved screenshots are stored beside the Playwright test in `tests/ui-quality.spec.js-snapshots/`.

## State coverage

The gallery visibly demonstrates normal controls plus empty, loading, error, success, and informational states. It also includes long-page responsive layouts, reduced-motion behavior, explicit form labels, visible focus styles, a skip link, and touch-friendly controls.

## Distinctiveness and human craft

| Check | Result | Evidence |
| --- | --- | --- |
| Directions remain structurally different beyond color | Pass | Editorial ledger, civic signal, and warm preparation ribbon use different composition, type, density, material, and action treatment. |
| Generic AI/template defaults are challenged | Pass | Each direction records explicit anti-goals; no gradient-glow hero, equal feature-card set, fake analytics, avatar row, or generic startup copy is used. |
| Realistic content drives the comparison | Pass | All three directions use the same Saturday preparation task, confirmed assignments, open roles, date, and decisive action. |
| Phone composition is intentionally reviewed | Pass | Approved Pixel 7 screenshot shows each direction recomposed; a separate automated resizing check confirms no page-level horizontal scrolling at 200% text size. |
| Typography, rhythm, and optical alignment reviewed | Pass | Editorial line breaks and rules, signal divisions and action bar, and warm seal/list rhythm were inspected in the rendered screenshots. |
| Small preview text meets AA contrast | Pass | The warm “Ready” label is automatically checked at 4.5:1 or higher even though the decorative preview is hidden from assistive technology. |

Three details that demonstrate product-specific care:

1. The editorial direction treats preparation as a dignified service ledger instead of a dashboard.
2. The signal direction makes the two open roles the unmistakable time-sensitive message.
3. The warm direction keeps human assignments and readiness together instead of substituting anonymous metrics.

## Checks run

```text
node starter-kit/test-static.mjs
Static starter-kit checks passed.

npm test
20 Playwright checks passed
1 external asset, 6 direction/prototype/motion, 7 hosting, 6 performance,
and 1 frozen-workflow contract passed
1 fidelity integration passed as part of the normal test command

npm run test:fidelity-tool
1 passed: seven reference cases, five intentional visual regressions,
and fail-closed approval, integrity, masking, route, and threshold checks

npm audit
0 vulnerabilities
```

## Human test status

Not yet applicable to the gallery as a product: it is a design and component reference, not a finished user-facing app. Every app that adopts it must run the no-instructions test described in the User Manual. A personal app requires Anthony plus one unfamiliar tester; a shared/public app requires 5–8 representative first-time users.

## Known limitation

Automated axe checks cannot detect every WCAG, usability, or visual-quality problem. Each real app still needs manual keyboard and screen-reader review for its critical journey, content at realistic lengths, product-specific art-direction approval, and observation of first-time users. Figma is optional; browser evidence and project-owned design documents are the reliable core record.
