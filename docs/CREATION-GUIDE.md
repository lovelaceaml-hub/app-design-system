# Creation Guide: How the Polished App Design System Works

This project is a reusable operating system for design decisions. It helps an agent move from “make a nice app” to a repeatable process with visible proof that the interface works.

## What is inside this project

- `skill/build-polished-apps/` is the instruction set used by Codex, Claude, and Antigravity when they create, redesign, or review an interface.
- `starter-kit/` contains neutral design tokens, accessible reusable interface examples, a responsive framework-free gallery, and three visibly different art-direction demonstrations.
- `skill/build-polished-apps/assets/project-contracts/` contains the six project contracts: product brief, user journeys, design record, asset sources, hosting decision, and quality report.
- `skill/build-polished-apps/assets/design-fidelity/` contains the reusable approval, screenshot comparison, hash verification, and HTML review package.
- `skill/build-polished-apps/assets/external-assets/` contains the reviewed free-first machine-readable source catalog used by both agents.
- `skill/build-polished-apps/assets/hosting-recommendation/` contains the deterministic questionnaire normalization, recommendation matrix, and Markdown handoff.
- `skill/build-polished-apps/assets/performance-quality/` contains the production-build browser, transfer, cold-start evidence, and 50-user load evaluator.
- `docs/` contains the guides Anthony reads: the user manual, setup guide, creation guide, research guide, and resource guide.
- `tests/` and `playwright.config.js` are the development-only browser quality harness. They do not ship in a lightweight production app.

## The flow an agent must follow

```text
Brief + hosting interview → direction options on a local board → Anthony chooses one
      → five-or-more exact candidates per relevant category → one selected clickable prototype
      → committed runtime-neutral handoff → frozen plan targets + phone/desktop references
      → implementation with shared tokens → automated fidelity correction loop
      → production performance/load gate → browser, craft, and accessibility checks
      → first-use walkthrough
      → quality report → handoff
```

### 1. Establish the problem before styling

The agent creates or updates `PRODUCT-BRIEF.md` and `USER-JOURNEYS.md`. The brief establishes audience, first successful moment, main tasks, risks, and exclusions. The journeys turn that into observable tests: a person starts at a known point, completes a goal, and can tell they succeeded.

This prevents a polished-looking but purposeless dashboard. It also keeps a first version small enough to test.

### 2. Build product-specific art direction

The agent uses the product's audience, real setting, and first successful moment to define a concept sentence, three precise adjectives, one signature move, a composition rule, type and color logic, and three anti-goals. These decisions guide hierarchy, typography, color, image selection, surfaces, and motion. They replace vague requests such as “modern” or “use glassmorphism.”

The agent then uses a local browser direction board to produce **three structurally different directions** for a new identity. Start all options at the same primary moment. For an established identity, explore two or three layouts only when they offer meaningfully different ways to use the app. Each must differ on at least four of six axes: composition, typography, density, color/material, imagery, and motion. The directions must remain recognizably different at thumbnail size or in grayscale. A direction is not different merely because it changes the accent color.

This is deliberately a choice round rather than two or three full prototypes. The agent exports privacy-safe phone and desktop evidence for each direction, commits it, and stops for Anthony to select one.

The distinctiveness test asks whether a screen could be relabeled for an unrelated AI startup, finance dashboard, or productivity app without changing its layout. If yes, the agent returns to the real product context before styling more screens.

### 3. Approve a complete journey, not a single hero screen

After Anthony chooses, only the selected direction becomes a clickable model on desktop and phone with empty, loading, error, and success states. This forces important questions into the design early: What happens when no data exists? What does the person do if a request fails? How do they know a save worked?

The agent exports the selected prototype as runtime-neutral project files, commits it with `docs/DESIGN.md`, and records its local run path. A share link or screenshot may support the handoff but cannot replace those files.

External catalogs enter only after the product concept exists. Claude and Codex share the reviewed 21st CLI at `~/.local/bin/21st` and its local sign-in, plus the source catalog for React Bits, Motion Primitives, Motion, Iconify, LottieFiles, unDraw, Pexels, Unsplash, and Google Fonts. Each relevant category gets at least five exact links before narrowing; agents audition only the best one to three candidates inside the real composition and select on product fit, license, accessibility, dependency/privacy impact, responsive behavior, and reduced-motion quality. Search and retrieval are the default authority boundary; paid generation and external publishing or mutation require a separate request.

### 4. Implement using the correct recipe

Before implementation, the agent copies the fidelity package into the app and configures the design source, real route, matched data case safe for the reference audience, viewports, and one-percent maximum difference. `design:approve` captures reference PNGs, records SHA-256 hashes, and refuses to overwrite an approved manifest without an explicit material-revision path. The agent then commits the references as a dedicated approval milestone and adds a stable target ID plus the committed design/prototype/manifest paths to `## Frozen design targets` in the active plan. Every UI implementation section cites that target; verification fails if the references are not committed and unchanged.

Any selected external asset is recorded in `ASSET-SOURCES.md` before it enters an approved reference. The record includes its exact source and creator, current terms, local path, modification, product job, attribution, reduced-motion behavior, dependency/network/privacy review, and fidelity evidence. Retrieved code is reviewed as untrusted input rather than installed blindly.

For a lightweight Firebase/vanilla-JavaScript app, keep the production app buildless. Use native HTML controls where possible, project-owned CSS tokens, reusable CSS components, and the development-only testing harness outside the deployable application.

For a React/Next.js app, start with [shadcn/ui](https://ui.shadcn.com/) components, [Lucide](https://lucide.dev/) icons, and project-owned tokens. shadcn/ui supplies behavior and component foundations; its default styling is never the finished art direction.

In either recipe, agents must use realistic deterministic content, explicit labels, visible focus, an obvious primary action, responsive layouts, and component states. They must avoid unexplained decoration, inconsistent icon families, controls that work only with a mouse, and silent simplification of the approved direction.

The hosting decision runs before infrastructure is chosen. The deterministic recommender selects a baseline from app type, access, services, traffic, bursts, region, sensitivity, cold-start tolerance, budget, and existing architecture. Full-stack work defaults to Firebase App Hosting Blaze; static work can stay on Spark; existing Vercel/Supabase systems remain when migration has no clear benefit; sensitive local work stays behind Tailscale.

### 5. Prove quality in a browser

The quality harness uses Playwright for critical user journeys, phone and desktop screenshots, visual comparisons, keyboard/focus checks, and automated axe checks. The fidelity tool uses `pixelmatch` and `pngjs` to compare the real app with hashed approved references, fails above one percent by default, and writes actual screenshots, difference maps, JSON results, and a local HTML gallery. It also fails when a reference is missing, altered, the wrong size, or no longer matches the configured direction.

The performance package measures production-build LCP, INP, CLS, response time, primary-data readiness, JavaScript and total transfer, cold-start evidence, and a 50-user representative load. Core failures and undocumented size warnings block completion. Development results support, but do not replace, real-user field metrics and provider monitoring.

Fidelity and regression checks serve different purposes. Fidelity proves the built app still matches Anthony's selected design; regression snapshots prove an already accepted implementation did not change unexpectedly. Both remain development-only.

Automated axe checks are useful but incomplete. Playwright explicitly recommends automated testing plus manual accessibility assessment and inclusive user testing. The quality report therefore records both automated evidence and human test findings. Use [Playwright’s accessibility documentation](https://playwright.dev/docs/accessibility-testing) as the implementation reference.

## How to update the system safely

1. Make a change in the canonical project copy, not in a stray linked copy.
2. Update the relevant documentation and template in the same change. If a rule changes how an agent behaves, update the skill too.
3. Check both recipes: lightweight vanilla/Firebase and React/Next.js.
4. Run the starter-kit gallery and the quality harness.
5. Run the fidelity tool's faithful and intentional-regression cases.
6. Forward-test the skill with independent agents on three situations:
   - A buildless church PWA, following the church rules: professional and minimal, no cross/church imagery, no emoji.
   - A new React app.
   - A usability critique of an existing screen.
7. Confirm each agent can follow the process without unwritten context. Tighten the skill wherever an agent makes a predictable wrong assumption.
8. Update this guide’s date and the research/resource guides if outside tools, licenses, or pricing assumptions changed.

## The shared skill links

The canonical skill lives inside this project. Linked copies are placed in Anthony’s Claude, Codex, workspace, and Antigravity skill folders so the same instructions are used everywhere. A symbolic link is like a shortcut: editing the canonical file changes what every shortcut points to.

If a linked copy stops working, do not create a separate edited version. Restore the link to the canonical `skill/build-polished-apps` folder so the environments cannot drift apart.

## Decisions deliberately left to each app

This system gives a strong process, but it does not force every app to look identical. Each project still chooses its audience, tone, three art-direction words, visual motif, typography, branded colors, content, imagery, and main user journeys. Those decisions belong in the project’s `DESIGN.md`, not in a global rule.

## What “done” means

An interface is ready to hand off when:

- Its first successful moment is written and works on phone and desktop.
- Committed direction options were compared, or the existing approval was cited. Anthony's choice is recorded.
- The selected direction is a committed runtime-neutral clickable model.
- One visual direction has been explicitly approved and documented.
- The active plan freezes a stable target ID, prototype, manifest, reference commit, states, viewports, and allowed deviations; every UI implementation section cites it.
- Privacy-safe phone and desktop references are versioned and their hashes are intact.
- The real implementation passes `design:verify` or records a confirmed baseline difference. The review compares the approved and actual screens.
- The approved direction passes the silhouette and distinctiveness tests.
- All important states are designed and implemented.
- Keyboard, labels, focus, contrast, text growth, and error recovery meet the project’s WCAG 2.2 AA baseline.
- Browser tests and screenshot checks have run.
- `HOSTING-DECISION.md` records the provider, plan, settings, cost controls, and upgrade triggers.
- The production build passes `performance:verify`, including 50-user load and cold-start evidence.
- The quality report names three details that demonstrate product-specific human care.
- The first-use walkthrough is complete, with results recorded and usability blockers fixed. Tester availability never blocks release.
- Asset sources and license notes are recorded.
- External components and motion have a useful product job, reduced-motion equivalent, and reviewed dependency/privacy impact.
- `UI-QUALITY-REPORT.md` contains the evidence and any remaining known limitations.
