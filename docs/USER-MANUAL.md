# User Manual: Building a Distinctive, Polished App

This is the everyday playbook for turning an app idea into something that feels intentionally designed for its real people and still makes sense to a first-time person.

## Your 30-minute starting routine

1. Open the app project in Codex or Claude.
2. Describe the app and its main task. `design-pass` starts intake and brings in `build-polished-apps` before layout for a new interface or substantial redesign.
3. Answer the short questions the agent asks, one to three at a time. It fills `PRODUCT-BRIEF.md` and `HOSTING-DECISION.md`, including:
   - Who will use the app?
   - What is the first useful thing they should accomplish?
   - What are their three most important jobs?
   - What could confuse, frustrate, or harm them?
   - What is deliberately out of scope for this first version?
4. Work with the agent to choose three precise adjectives, one concept sentence, one signature move, and three anti-goals. Avoid vague words such as “modern,” “clean,” or “premium.”
5. For a new identity, review **three directions** with phone and desktop evidence for each. For an established identity, review two or three layouts when they offer meaningfully different ways to use the app.
6. Pick the one that makes the main task clearest. The agent then builds only that direction into a full clickable prototype.

For the shortest version, say:

```text
Start with design-pass, then use build-polished-apps for this new identity. Make three
structurally different directions on a local direction board with authorized
real data where available, phone and desktop compositions, and clear anti-goals. Stop so
I can choose one before you build its complete clickable prototype. Do not write
production code yet.
```

See the [Fresh Design Playbook](FRESH-DESIGN-PLAYBOOK.md) when you want the full two-minute version.

For a small UI revision, name the affected screen and issue. For example, “Keep the approved design and fix the check-in button wrapping at 390 px.” The agent checks the rendered change and affected sizes and states.

## Asking for refined external assets and motion

Claude and Codex now share a reviewed external source catalog. You do not need to find or download assets yourself. Say:

> Use the external asset system. Show me the strongest options inside the clickable design.

The agent keeps the full research shortlist in the project evidence and presents only the strongest candidates with the design. It checks the exact license and dependencies, customizes selected work, tests phone/desktop and reduced motion, and records shipped items in `ASSET-SOURCES.md`.

The free-first sources include 21st.dev, React Bits, Motion Primitives, Motion, Iconify, LottieFiles, unDraw, Pexels, Unsplash, and Google Fonts. The agent may search and retrieve from 21st.dev, but paid generation and publishing are not part of this permission.

## How to approve a design

Ask to use the complete main journey before production work starts. It must be clickable and show:

- Where the person begins.
- The normal successful path.
- What they see with no data yet.
- What they see while a page or action is loading.
- What they see when something fails and how they recover.
- What they see when the action succeeds.
- The same important path on a phone-sized screen.
- The product-specific concept and signature detail.
- What common AI/template patterns the direction intentionally avoids.

Use this approval question: “Could a new person tell what to do next, why it matters, and whether it worked?” If the answer is no, ask for changes before building more screens.

When you decide which direction to expand, say one clear sentence:

> Choose [direction name] and build its clickable prototype.

The agent records the selection and builds only that direction into the complete clickable journey. After you use it and its important states work, say: “I approve this prototype for implementation.” The agent exports and commits the runtime-neutral prototype, freezes privacy-safe phone and desktop references, writes a stable target ID and paths into the active plan, builds the real app, compares it with those references, fixes mismatches, and gives you a side-by-side review. Do not approve an inert board, screenshots, or one attractive screen.

## The message to paste into Codex or Claude

```text
Start with design-pass and use build-polished-apps for this new app.

This app is for: [people]
The first successful moment is: [one clear task]
The important jobs are: [three tasks]
Art direction: [three adjectives]
Concept and signature move: [one product-specific idea and one concrete detail]
Anti-goals: [three things it must not resemble]
Constraints: [for example: simple, professional, mobile-first, no emoji]

First use a local browser direction board to create three structurally
different visual directions. Do not build production code yet. Each direction must differ on at
least four visual axes and include committed phone and desktop evidence. Explain
why it belongs to this product and which AI defaults it challenges. Stop so I
can choose one. Then build only the selected direction into a complete clickable
phone/desktop journey with empty, loading, error, and success states.
```

When a direction is approved, replace the final instruction with:

```text
Record my prototype approval, commit the runtime-neutral prototype, and freeze
the approved phone and desktop references. Add a stable target ID, committed
paths, manifest, and reference commit under ## Frozen design targets in the
active plan; make every UI implementation section cite them. Build against those
references using the same safe comparison data. Do not invent or simplify the
design. Run design:verify, performance:verify, browser function, WCAG 2.2 AA,
human-craft, hosting, and UI-QUALITY-REPORT checks. Never replace references to
hide a failure.
```

## What prevents the real app from looking worse

The agent installs the free design-fidelity package in every new app and future redesign. It locks the chosen design into versioned PNG references and hashes, then compares the real rendered app at the same `390 × 844` phone and `1440 × 900` desktop sizes.

The app is not finished when:

- An approved reference is missing or changed.
- The real layout differs by more than the one-percent default limit.
- Phone or desktop evidence is absent.
- A difference is unexplained.
- An agent tries to update the reference from the weaker implementation.

Minor semantic, focus, reduced-motion, label, or contrast improvements remain welcome. If an accessibility correction materially changes the visible direction, the agent shows the revised design before replacing the approved reference.

## How hosting and speed are chosen

The agent asks about app type, access, services, daily and simultaneous use, event bursts, user location, data sensitivity, uptime, cold starts, custom domains, and budget. It recommends the provider and exact settings in `HOSTING-DECISION.md`.

For a typical new full-stack React/Next.js app, the starting recommendation is Firebase App Hosting Blaze with Firebase Authentication and Firestore, 512 MiB, concurrency 80, zero warm instances, and maximum 3 instances. The agent measures first and recommends one warm instance only when cold starts fail the speed gate.

Run `performance:verify` with the production build. The app must meet the Core Web Vitals, response, primary-data, transfer, cold-start, repeat-visit, and 50-user load checks in the [Hosting Guide](HOSTING-GUIDE.md).

## How to use the project documents

| Document | What you do with it |
| --- | --- |
| `PRODUCT-BRIEF.md` | Agree on who the app serves and what success looks like before design starts. |
| `USER-JOURNEYS.md` | List the real tasks a person must be able to finish and how you will know each task is complete. |
| `DESIGN.md` | Compare two or three directions, record Anthony's choice, link the committed prototype, and preserve the approved concept, target ID, fidelity paths, and approval record. |
| `ASSET-SOURCES.md` | Keep the source and license record for every outside image, icon set, illustration, font, or animation. |
| `HOSTING-DECISION.md` | Keep the questionnaire, provider, plan, settings, cost controls, performance targets, and upgrade triggers. |
| `UI-QUALITY-REPORT.md` | Keep fidelity and performance evidence alongside browser, accessibility, phone/desktop, and human usability checks. |

The agent can create these from the included templates. Keep them up to date as the app changes; they are the plain-language memory of why the interface is the way it is.

## The first-use walkthrough

Before sharing the app broadly, walk through one realistic goal. If a representative user is available, invite them to try it. For example: “You are trying to find and save Saturday’s event. Please show me how you would do that.”

Do not explain the menu or point at controls. Watch quietly and write down:

- Did they finish?
- Where did they hesitate or choose the wrong thing?
- How long did it take?
- Did they think they were finished when they were not?
- What did they expect to happen?
- How confident did they feel, from 1 to 5?

Record coverage even when nobody is available to test. Fix issues found in the walkthrough and use feedback from representative users when available. Tester availability never blocks release.

## A few rules worth keeping

- One screen should have one obvious main action.
- Use words people know; do not make them learn the app’s internal vocabulary.
- Do not hide a vital action behind an icon, hover effect, gesture, or tutorial.
- Give feedback after every important action and offer recovery or Undo when appropriate.
- Test on a phone before calling it done.
- If the options are only color variations, ask for the silhouette test and start the direction step again.
- Ask what three details show a person cared about this exact product; color, radius, and shadow do not count by themselves.
- A visual effect earns its place only when it makes content, grouping, feedback, or change easier to understand.
- External assets must have a specific product job, recorded source and license, deliberate customization, and a usable static or reduced-motion state.

For church-related apps, keep the established rule: professional and minimal; no cross/church imagery and no emoji in the interface unless Anthony specifically changes that decision.
