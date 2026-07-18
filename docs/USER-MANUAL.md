# User Manual: Building a Polished App with This System

This is the everyday playbook for turning an app idea into something that looks good and makes sense to a first-time person.

## Your 30-minute starting routine

1. Open the app project in Codex or Claude.
2. Say: “Use the `build-polished-apps` system for this app.”
3. Answer five simple questions in the project’s `PRODUCT-BRIEF.md`:
   - Who will use the app?
   - What is the first useful thing they should accomplish?
   - What are their three most important jobs?
   - What could confuse, frustrate, or harm them?
   - What is deliberately out of scope for this first version?
4. Choose three adjectives and one visual motif. Example: “warm, calm, trustworthy” with “simple paper-like sections.”
5. Ask the agent to make **three different visual directions** for the main journey, including a phone view and desktop view.
6. Pick the one that makes the main task clearest. Do not choose only by the most dramatic screenshot.

## How to approve a design

Ask to see the complete main journey before production work starts. It must show:

- Where the person begins.
- The normal successful path.
- What they see with no data yet.
- What they see while a page or action is loading.
- What they see when something fails and how they recover.
- What they see when the action succeeds.
- The same important path on a phone-sized screen.

Use this approval question: “Could a new person tell what to do next, why it matters, and whether it worked?” If the answer is no, ask for changes before building more screens.

## The message to paste into Codex or Claude

```text
Use the build-polished-apps system.

This app is for: [people]
The first successful moment is: [one clear task]
The important jobs are: [three tasks]
Art direction: [three adjectives]
Visual motif: [one concrete detail]
Constraints: [for example: simple, professional, mobile-first, no emoji]

First create three visual directions. Do not build production code yet. Each
direction must show the full main journey on phone and desktop, plus empty,
loading, error, and success states. Explain which familiar labels and controls
make it understandable without a tutorial.
```

When a direction is approved, replace the final instruction with:

```text
Build the approved direction using the project design tokens and reusable
components. Preserve the chosen art direction. Use real-looking content, plain
labels, accessible controls, visible keyboard focus, and a clear primary action.
Then run the browser quality checks and prepare the UI-QUALITY-REPORT.md.
```

## How to use the project documents

| Document | What you do with it |
| --- | --- |
| `PRODUCT-BRIEF.md` | Agree on who the app serves and what success looks like before design starts. |
| `USER-JOURNEYS.md` | List the real tasks a person must be able to finish and how you will know each task is complete. |
| `DESIGN.md` | Record the approved visual direction, tokens, components, imagery, and movement rules so future changes match. |
| `ASSET-SOURCES.md` | Keep the source and license record for every outside image, icon set, illustration, font, or animation. |
| `UI-QUALITY-REPORT.md` | Keep evidence from browser, accessibility, phone/desktop, and human usability checks. |

The agent can create these from the included templates. Keep them up to date as the app changes; they are the plain-language memory of why the interface is the way it is.

## The final real-person check

Before sharing the app broadly, ask someone unfamiliar with it to complete one realistic goal. For example: “You are trying to find and save Saturday’s event. Please show me how you would do that.”

Do not explain the menu or point at controls. Watch quietly and write down:

- Did they finish?
- Where did they hesitate or choose the wrong thing?
- How long did it take?
- Did they think they were finished when they were not?
- What did they expect to happen?
- How confident did they feel, from 1 to 5?

For a personal app, Anthony plus one unfamiliar person is the minimum. For a public/shared app, use 5–8 people who resemble the intended audience. Ask the coding agent to turn those findings into clear improvements, then repeat the check after meaningful changes.

## A few rules worth keeping

- One screen should have one obvious main action.
- Use words people know; do not make them learn the app’s internal vocabulary.
- Do not hide a vital action behind an icon, hover effect, gesture, or tutorial.
- Give feedback after every important action and offer recovery or Undo when appropriate.
- Test on a phone before calling it done.
- A visual effect earns its place only when it makes content, grouping, feedback, or change easier to understand.

For church-related apps, keep the established rule: professional and minimal; no cross/church imagery and no emoji in the interface unless Anthony specifically changes that decision.
