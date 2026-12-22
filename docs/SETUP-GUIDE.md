# Setup Guide: Design Tools with Codex, Claude, and Antigravity

This guide uses Anthony's chosen core setup: Codex, Claude, or Antigravity; a local browser direction board for lean visual direction work; and committed local design artifacts for the cross-runtime handoff. No subscription purchase is required.

## Starting another project

Simply describe the app, who will use it and what they need to accomplish. When the shared instructions are loaded, the assistant applies the [first-draft preferences](../skill/build-polished-apps/assets/first-draft/FIRST-DRAFT.md) before writing a screen. For an existing product, specify only the changes or exceptions. A specific project brief overrides a general preference.

For an authorized new project, the agent runs this from the design system repository, replacing the target with the project's directory.

```sh
node skill/build-polished-apps/scripts/start-design.mjs /absolute/project/path --dry-run
node skill/build-polished-apps/scripts/start-design.mjs /absolute/project/path
```

Use an existing project directory. Repeating the command preserves files. Check the printed list. The profile and optional CSS go in `docs/design/`. The six contracts go in `docs/`. A missing `AGENTS.md` receives a short project-local pointer. If one already exists, keep its rules and link the profile from the appropriate design section when in scope. Keep those files in the owning project's Git handoff so a fresh worker can read them without the original Mac. Adopt new profile revisions deliberately when project files already exist.

When the shell is unavailable, use the first-draft guide directly. Native apps should translate the principles to platform components. The optional web stylesheet only applies inside `data-design-start`. Opt into `data-form` or `data-content`, `data-row-heading`, `data-action="primary"`, `data-tool`, `data-pair` and `data-choices` on the relevant elements. Add accessible names and focusable controls. Use `data-glass` sparingly and check contrast. Do not inject this sheet into a running product or import another product’s account or backend. This command does not deploy, provision anything, install dependencies or mark a design approved.

## Start with the built-in system

1. Open the project in Codex, Claude, or Antigravity.
2. Describe the product and its main task. The agent should apply the design system automatically when the shared instructions are available.
3. Answer the design and hosting questions in groups of one to three; the agent discovers the technical facts.
4. For a new identity, compare three structurally different directions on the local board. Within an established identity, show two or three layouts when they offer meaningfully different ways to use the app.
5. After choosing, use the selected direction's complete clickable phone/desktop journey before approving implementation.

The direction lab in the local starter kit shows the direction-board pattern. Do not switch to an external design tool unless Anthony chooses one.

## Compare individual pages

Use [the page review starter](../skill/build-polished-apps/assets/page-review/README.md) before freezing the chosen prototype. Give each important role and state its own review ID. Check the layout audit, collect decisions and revise the affected pages. The developer runs the tools. Anthony can review and request changes from the phone viewer.

## The permanent design-to-build handoff

No paid service is required. For every new app or future redesign, the agent:

1. Copies `assets/design-fidelity/` from the shared skill into the app.
2. Adds Playwright, `pixelmatch`, and `pngjs` as development-only tools.
3. Configures matched, privacy-safe phone and desktop cases.
4. Commits phone and desktop exports of all options from the local direction board, records Anthony's choice, and builds one runtime-neutral clickable prototype.
5. Waits for Anthony to approve the complete prototype.
6. Runs `design:approve`, commits the fidelity package, and freezes a target ID plus paths into the active plan.
7. Makes every UI implementation section cite that target and runs `design:verify` until the real app passes.
8. Gives Anthony the local `design:review` comparison.

The approved references stay in the private project repository. Generated actual images, difference maps, and reports stay under `test-results/` and are not backed up unless a project explicitly needs durable review evidence. Local and deployed checks use separate `local/` and `live-<host>/` folders so one cannot overwrite the other.

The three project commands are:

```text
npm run design:approve
npm run design:verify
npm run design:review
```

Anthony does not need to run them. Codex or Claude owns the setup and verification.

## Hosting recommendation and performance gate

1. Copy `HOSTING-DECISION.md` from `skill/build-polished-apps/assets/project-contracts/` into the app’s `docs/`.
2. Let the agent ask the remaining hosting questions and run the deterministic recommender in `assets/hosting-recommendation/`.
3. Recheck official pricing, plan terms, quotas, and region support; record the source links and date.
4. Copy `assets/performance-quality/scripts/performance-quality.mjs` and its config into the project.
5. Add `performance:verify`, configure deterministic production routes and one safe 50-user load route, build the app, and run the command.
6. Record the results in `UI-QUALITY-REPORT.md`. Core failures and undocumented size warnings block completion.

## External assets and motion shared by Claude and Codex

The reviewed 21st.dev connector is installed once at:

```text
/Users/anthony/.local/bin/21st
```

Claude and Codex share its sign-in from `~/.config/21st`, so Anthony signs in once rather than configuring every project. The token stays local and must never be printed, copied into a prompt, committed, or stored in an app.

After sign-in, agents can use:

```text
21st whoami
21st usage
21st search "calm animated task confirmation" --type component
```

Search is free; free component-code retrieval has a current allowance. The agents search first and retrieve only a candidate that fits the product. If the allowance is unavailable, they continue with React Bits, Motion Primitives, Motion, Iconify, LottieFiles, unDraw, Pexels, Unsplash, Google Fonts, or a project-owned implementation rather than buying a plan.

The shared source catalog is `skill/build-polished-apps/assets/external-assets/source-catalog.json`. Claude and Codex must:

1. Start with the app’s product concept, not an external template.
2. Provide at least five exact item links per relevant category in the reference round.
3. Provide at least five adoption candidates per still-relevant category after direction selection.
4. Audition only the best one to three inside the real clickable phone and desktop screen.
5. Check the exact license, dependencies, network behavior, accessibility, and performance.
6. Record the selected item in `ASSET-SOURCES.md`.
7. Include its normal and reduced-motion behavior in the approved design and fidelity evidence.

The connector is read-only by default. Agents may search and retrieve, but never publish, edit, delete, submit, change a profile, use paid generation, or spend credits without Anthony’s explicit request.

## Local browser direction board: the default visual workspace

The agent builds the directions as project-owned HTML and CSS and opens them side by side in a local browser. No account or external design service is needed.

1. Describe the app, the first successful moment, the three adjectives, the visual motif, and the device sizes you need.
2. If useful, include an original sketch or permitted reference image.
3. For a new identity, build three directions on the board with authorized real data where available. Export privacy-safe phone and desktop evidence for each into the project's `docs/design/directions/`, then stop for Anthony to choose.
4. Expand only the selected direction into a complete clickable journey and important states.
5. Save runtime-neutral HTML/CSS/JavaScript/assets under the project's `docs/design/prototype/`, commit them, and record the paths in `DESIGN.md`.
6. After Anthony approves the prototype, freeze its target ID, fidelity manifest, reference commit, viewports, fixture, and allowed deviations into the active plan before implementation.

Do not treat prototype code as finished production code. It still needs the accessibility, responsive, and human usability checks in this system.

## Optional only by Anthony's choice: Figma Starter

Figma is not part of the default workflow. Add it only if Anthony explicitly chooses it for a project that needs a maintained component library or handoff to other designers. The broader connector/plugin roster is still an open decision for Anthony; do not install or depend on Figma ahead of that decision.

If you choose to use it, Figma currently limits Starter-plan MCP reading to about six calls per month. Explore directions in the local/browser studio first, then reserve Figma calls for the approved frame, reusable variables/components, and implementation comparison. See [Figma’s current limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/).

### Connect Figma to Codex in the desktop app only when needed

1. Open the Codex desktop app.
2. In the upper-left corner, click **Plugins**.
3. Find **Figma** and click the **+** button.
4. Click **Install Figma**.
5. Complete the sign-in and click **Allow access** when Figma asks for permission.
6. Start a Codex task and say which Figma frame or file should guide the work.
7. Ask Codex to use the Figma context together with the app’s `DESIGN.md` and not to invent a second design system.

These are Figma’s recommended Codex app steps; see [Figma’s remote-server installation guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).

### Structure each Figma app file

Create these pages:

1. `00 Brief + references + direction options`
2. `01 Approved journey`
3. `02 Components + handoff`

Figma Starter allows [three pages per collaborative file](https://www.figma.com/pricing-faq/), so keep the complete direction boards together on page 00. Use semantic layer names, Auto Layout, variables for tokens, reusable components, and ordinary labeled text notes for behavior. [Saved Figma annotations require a paid plan](https://help.figma.com/hc/en-us/articles/20774752502935-Add-measurements-and-annotate-designs) and are not part of this setup. If the free plan blocks an agent action, continue with the local design documents and browser screenshots. Do not upgrade without Anthony's approval.

The connection is ready only when Figma's sign-in and **Allow access** flow completes and Codex can see Figma tools. Requesting the plugin installation by itself is not proof that it is connected.

**Verified August 6, 2026:** Codex can see the Figma tools and the connector recognizes Anthony Lovelace's Figma account. The account is on a Starter team with a View seat. A separate Claude Code Figma MCP connection has not been verified.

### Connect Figma to Claude Code (optional)

If you use Claude Code in Terminal, open it and run the Figma command shown in Figma’s current installation guide. Figma’s documented manual form is:

```text
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

Then restart Claude Code, type `/mcp`, select **figma**, and follow the sign-in window to allow access. This is optional—do it only if you are comfortable using Terminal or want an agent to set it up for you. The exact steps can change, so rely on [Figma’s official guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) if the screen looks different.

## What not to install by default

- Do not add a paid UI library just to make an app look modern.
- Do not add an icon, animation, or stock-image service until the interface has a clear use for it.
- Do not spend limited Figma calls repeatedly reading exploratory frames that are about to change.
- Do not put secret keys, passwords, or private user data into a visual-design prompt.

## Quick troubleshooting

**Figma does not appear in Codex.** Continue with the local direction board and committed project files. Install or reconnect Figma only if Anthony explicitly chose it for this project.

**The generated design looks impressive but confusing.** Return to the first successful moment. Ask for one clear action, familiar labels, a visible success state, and fewer optional choices.

**The design looks like a generic AI dashboard.** Ask the agent to run the distinctiveness test, name three anti-goals, replace fake content, remove unjustified cards/effects, and make the new identity directions differ on at least four axes.

**A design is pretty on desktop but fails on phone.** Treat the phone version as unfinished. Ask the agent to rebuild the hierarchy for narrow screens instead of simply shrinking the desktop layout.

**21st says “Not logged in.”** Run `21st login`, complete the free browser sign-in, and return to the agent. This is the only account step; do not paste the saved token into chat.

**An animated component looks impressive but makes the app harder to use.** Remove it or replace it with a quieter transition. Motion must explain change, confirm feedback, direct attention, or express one restrained signature moment while preserving a reduced-motion equivalent.
