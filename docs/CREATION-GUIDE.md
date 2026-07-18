# Creation Guide: How the Polished App Design System Works

This project is a reusable operating system for design decisions. It helps an agent move from “make a nice app” to a repeatable process with visible proof that the interface works.

## What is inside this project

- `skill/build-polished-apps/` is the instruction set used by Codex, Claude, and Antigravity when they create, redesign, or review an interface.
- `starter-kit/` contains neutral design tokens, accessible reusable interface examples, and a responsive gallery. It has two tracks: lightweight vanilla JavaScript/Firebase projects and React/Next.js projects.
- `templates/` contains the five project contracts: product brief, user journeys, design record, asset sources, and quality report.
- `docs/` contains the guides Anthony reads: the user manual, setup guide, creation guide, research guide, and resource guide.
- `quality-harness/` is development-only browser testing support. It does not ship in a lightweight production app.

## The flow an agent must follow

```text
Brief → three visual directions → approved clickable main journey
      → implementation with shared tokens → browser and accessibility checks
      → no-instructions human test → quality report → handoff
```

### 1. Establish the problem before styling

The agent creates or updates `PRODUCT-BRIEF.md` and `USER-JOURNEYS.md`. The brief establishes audience, first successful moment, main tasks, risks, and exclusions. The journeys turn that into observable tests: a person starts at a known point, completes a goal, and can tell they succeeded.

This prevents a polished-looking but purposeless dashboard. It also keeps a first version small enough to test.

### 2. Choose deliberate art direction

The agent asks for three descriptive words and one visual motif. These decisions guide hierarchy, typography, color, image selection, surfaces, and motion. They replace blanket requests such as “use glassmorphism,” which do not say who the app is for or what should be easy to understand.

The agent then produces three **meaningfully different** directions for the primary journey. A direction is not different merely because it changes the accent color. It changes visual hierarchy, page composition, tone, or information grouping while still serving the same task.

### 3. Approve a complete journey, not a single hero screen

Before production implementation, the selected direction must show desktop and phone layouts plus empty, loading, error, and success states. This forces important questions into the design early: What happens when no data exists? What does the person do if a request fails? How do they know a save worked?

The choice of visual workspace is flexible:

- **Claude Design** is the default where Anthony already has access.
- **Google Stitch** is an alternative for Antigravity or Google-centered work.
- **Figma** is optional when detailed visual collaboration or a lasting source of truth is worthwhile.
- The included starter kit is the no-subscription fallback.

### 4. Implement using the correct recipe

For a lightweight Firebase/vanilla-JavaScript app, keep the production app buildless. Use native HTML controls where possible, project-owned CSS tokens, reusable CSS components, and the development-only testing harness outside the deployable application.

For a React/Next.js app, start with [shadcn/ui](https://ui.shadcn.com/) components, [Lucide](https://lucide.dev/) icons, and project-owned tokens. shadcn/ui supplies a component foundation; it does not decide the product’s art direction or replace accessibility review.

In either recipe, agents must use real content, explicit labels, visible focus, an obvious primary action, responsive layouts, and component states. They must avoid unexplained decoration, inconsistent icon families, and controls that work only with a mouse.

### 5. Prove quality in a browser

The quality harness uses Playwright for critical user journeys, phone and desktop screenshots, visual comparisons, keyboard/focus checks, and automated axe checks. It also covers empty, loading, error, success, long-content, and narrow-screen states.

Automated axe checks are useful but incomplete. Playwright explicitly recommends automated testing plus manual accessibility assessment and inclusive user testing. The quality report therefore records both automated evidence and human test findings. Use [Playwright’s accessibility documentation](https://playwright.dev/docs/accessibility-testing) as the implementation reference.

## How to update the system safely

1. Make a change in the canonical project copy, not in a stray linked copy.
2. Update the relevant documentation and template in the same change. If a rule changes how an agent behaves, update the skill too.
3. Check both recipes: lightweight vanilla/Firebase and React/Next.js.
4. Run the starter-kit gallery and the quality harness.
5. Forward-test the skill with independent agents on three situations:
   - A buildless church PWA, following the church rules: professional and minimal, no cross/church imagery, no emoji.
   - A new React app.
   - A usability critique of an existing screen.
6. Confirm each agent can follow the process without unwritten context. Tighten the skill wherever an agent makes a predictable wrong assumption.
7. Update this guide’s date and the research/resource guides if outside tools, licenses, or pricing assumptions changed.

## The shared skill links

The canonical skill lives inside this project. Linked copies are placed in Anthony’s Claude, Codex, workspace, and Antigravity skill folders so the same instructions are used everywhere. A symbolic link is like a shortcut: editing the canonical file changes what every shortcut points to.

If a linked copy stops working, do not create a separate edited version. Restore the link to the canonical `skill/build-polished-apps` folder so the environments cannot drift apart.

## Decisions deliberately left to each app

This system gives a strong process, but it does not force every app to look identical. Each project still chooses its audience, tone, three art-direction words, visual motif, typography, branded colors, content, imagery, and main user journeys. Those decisions belong in the project’s `DESIGN.md`, not in a global rule.

## What “done” means

An interface is ready to hand off when:

- Its first successful moment is written and works on phone and desktop.
- One visual direction has been explicitly approved and documented.
- All important states are designed and implemented.
- Keyboard, labels, focus, contrast, text growth, and error recovery meet the project’s WCAG 2.2 AA baseline.
- Browser tests and screenshot checks have run.
- A real first-time person has completed a no-instructions task, with results recorded and major problems fixed.
- Asset sources and license notes are recorded.
- `UI-QUALITY-REPORT.md` contains the evidence and any remaining known limitations.
