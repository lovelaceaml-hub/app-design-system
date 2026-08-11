# Research Guide: Making Apps Feel Modern and Easy

Last reviewed: July 29, 2026

This guide turns design research into simple decisions for a real app project. It is not a list of visual trends to copy. The goal is an app that looks intentional, helps a new person finish an important task quickly, and continues to work for people using a keyboard, phone, screen reader, or larger text.

## The central idea

An app feels current and intentionally designed when its purpose is clear, its visual character grows from the real audience and content, and it responds confidently to the person using it. It does **not** need shiny effects, crowded dashboards, unusual controls, or a tutorial to achieve that.

Start every project with this sentence:

> A first-time **[person]** can **[complete one useful task]** in **[situation]** without being taught where to tap.

That is the app's *first successful moment*. It tells the design agent what to optimize before it starts choosing colors or components.

## The repeatable design process

1. **Write the product brief.** Name the people using the app, their first successful moment, their three main tasks, what could go wrong, and what the app will not do yet.
2. **Build an art direction.** Use a concept sentence, three precise adjectives, one signature move, a composition rule, type and color logic, and three anti-goals. Do not begin with a vague trend name such as “modern” or “make it glassmorphism.”
3. **Explore two or three structural directions in Stitch.** Use the same primary start moment, require differences on at least four axes and a silhouette test, commit phone/desktop evidence, and compare clarity and fit rather than the prettiest screenshot.
4. **Audition external material deliberately.** After the concept exists, compare at most three purpose-fit component, icon, image, font, or motion candidates inside the real phone and desktop composition. Reject anything with unclear terms, weak accessibility, unjustified dependencies, or generic template character.
5. **Complete one selected clickable journey.** After Anthony chooses a direction, expand only that option. Commit its runtime-neutral prototype, including empty, loading, error, and success moments on phone and desktop.
6. **Freeze and build from shared targets.** Add the prototype, fidelity manifest, reference commit, and stable target ID to the active plan. Every UI section cites them; Codex, Claude, or Antigravity implements without inventing or falling back to framework defaults.
7. **Run the human-craft pass.** Review full-size phone and desktop screenshots for type, line breaks, rhythm, optical alignment, purposeful containers, realistic content, motion, and platform behavior. Name three details that show product-specific care.
8. **Test the actual experience.** Run automated checks, then give a first-time person one realistic goal without explaining the interface. Fix what blocks, confuses, or delays them.

## What makes an interface easy without instructions

People make quick guesses from labels, placement, feedback, and patterns they already know. A good interface rewards those guesses.

These rules draw on [Nielsen Norman Group’s usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), especially visibility of system status, matching real-world language, user control, consistency, error prevention, and recognition rather than recall. They also follow [Apple’s onboarding guidance](https://developer.apple.com/design/human-interface-guidelines/onboarding): let people learn by doing, keep help optional and contextual, and delay nonessential setup until it is needed. [GOV.UK’s service standard](https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use) reinforces the central test—people should succeed the first time with minimal help.

- Put one dominant, clearly worded action on each screen. “Add appointment” is clearer than a plus icon with no label.
- Put information in the order someone needs it. Show the next decision before optional settings.
- Use familiar controls for familiar jobs: buttons for actions, text fields for text, checkboxes for multiple choices, radios for one choice, and links for navigation.
- Use plain language that reflects the person’s goal. Do not make them learn internal business terms.
- Reveal extra detail only when it matters. This is *progressive disclosure*: the simple path stays simple while advanced choices remain available.
- Choose helpful defaults and show what will happen. A person should not have to remember information from another screen just to proceed.
- Confirm important actions immediately. Tell people when something saved, is loading, failed, or can be undone.
- Prevent predictable mistakes with clear constraints, examples, review screens, and an Undo or recovery path when practical.

Never make an important action depend only on a tutorial, hover state, gesture, color, icon, or something the person must remember. Give it a visible label or another reliable path.

## Modern visual decisions that age well

Use a small visual system rather than decorating every screen separately.

- **Hierarchy:** Give the page one clear title, a short supporting message when useful, one primary action, and quieter supporting actions.
- **Typography:** Use a limited type scale with comfortable line height. Prefer readable body text over tiny labels and oversized headings.
- **Space:** Reuse a consistent spacing scale. Empty space is useful when it separates decisions and helps scanning.
- **Color:** Use color to communicate structure and status, not as the only way to communicate meaning. Keep the main palette small and verify contrast.
- **Surfaces:** Use cards, borders, or shadows only when they show grouping or depth. Do not put every item in a floating card.
- **Motion:** Animate feedback, a change of state, or spatial continuity. Keep it brief and respect reduced-motion preferences. Do not add motion solely to look impressive.
- **Content:** Real names, realistic amounts, useful empty states, and believable errors make a prototype easier to judge than placeholder filler.

The starter kit supplies neutral tokens for these decisions. Each app may brand them, but should still reuse the same spacing, typography, radius, and status rules.

## Why AI-generated interfaces often look alike

AI tools tend to converge on patterns that are common in their examples and easy to assemble: centered marketing copy, gradient accents, equal card grids, metric tiles, pill labels, large radii, generic illustrations, and placeholder analytics. These patterns can be appropriate, but become a problem when they appear before the product's hierarchy and character are decided.

The system challenges each default rather than banning it. A choice earns its place when the agent can connect it to the audience, task, concept, and target platform. The practical test is whether the screen could be relabeled for an unrelated app without changing its structure. If it could, the direction needs more product truth.

## Accessibility is part of usability

This system uses **WCAG 2.2 AA** as the baseline. WCAG is a W3C web standard designed for a broad range of disabilities and also improves general usability. It explicitly expects a mix of testable checks and human evaluation. See the [WCAG 2.2 standard](https://www.w3.org/TR/WCAG22/) and W3C’s [summary of what changed in 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).

Before calling a screen finished, check:

- Every action can be reached and used with a keyboard; the current focus is always visible and not hidden behind another element.
- Every control has a clear accessible name and visible label where a new person needs one.
- Text, essential icons, and controls have sufficient contrast; text can grow without losing information or controls.
- Touch targets have comfortable size and spacing. Dragging, hovering, and precise pointer movement have another way to complete the task.
- Images that convey information have useful text alternatives; decorative images are ignored by assistive technology.
- Error messages say what happened and how to recover. Status messages are announced when needed.
- The same information is not communicated only with color, position, shape, or sound.

Automated scans find useful common problems but cannot prove an app is accessible. Playwright’s own guidance recommends combining automated scans with manual accessibility checks and inclusive user testing. See [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing).

## The no-instructions usability test

Test the person’s understanding, not their ability to follow your explanation.

1. Choose a real goal, such as “Find and save Sunday’s event” or “Add a new volunteer.”
2. Give only the scenario and goal. Do not point out buttons, menus, or vocabulary.
3. Ask the person to think aloud. Stay quiet unless they are truly stuck.
4. Record whether they finished, time taken, wrong turns, moments of hesitation, false completion, errors, and their confidence from 1–5.
5. Ask: “What did you expect would happen?” and “What, if anything, was confusing?”
6. Improve the interface, then retest the same kind of person with the changed screen.

For a personal/internal app, Anthony and one person unfamiliar with the app are the minimum check. For a shared or public app, test with 5–8 representative first-time users. An AI reviewer can identify likely issues, but it cannot certify that real people will understand the app.

## AI tools: what each is best for

| Tool | Best role | Default decision |
| --- | --- | --- |
| Google Stitch | Generate two or three privacy-safe visual directions, manage the design system, use permitted references, and create the selected prototype. | Anthony's default lean visual workspace. Export and commit runtime-neutral files; remote state is never the sole handoff. |
| Local browser direction board | Preserve the same direction and prototype contract when Stitch is temporarily unavailable. | Fallback only after Anthony chooses it; never a silent tool switch. |
| Figma Starter + Figma MCP | Optional team or long-lived handoff. | Not part of the default; use only after Anthony explicitly chooses it for the project. |
| Codex or Claude | Turn the approved design and project rules into working, accessible code. | Use for implementation and review. |
| Shared external asset system | Search 21st.dev and the reviewed free-first source catalog for selective components, icons, imagery, fonts, and motion. | Use only after art direction exists; customize, license-check, test, and include the selection in fidelity evidence. |
| Antigravity or another independent agent | Browser-test and critique the result without the builder’s assumptions. | Use as a second set of eyes before handoff. |

Anthropic describes [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) as a research-preview visual-work tool. Google describes [Stitch](https://developers.googleblog.com/en/stitch-a-new-way-to-design-uis/) as an experiment for generating UI designs and front-end code from prompts or images. Figma’s [MCP documentation](https://developers.figma.com/docs/figma-mcp-server/) explains that it passes structured design context to agents; it is not a magic one-click conversion to perfect final code.

## Prompt Anthony can paste into an agent

```text
Use the build-polished-apps system for this app.

People using it: [who they are]
First successful moment: [one task they can complete]
Three main tasks: [tasks]
Art direction: [three adjectives]
Concept and signature move: [one product-specific idea and one concrete detail]
Anti-goals: [three things the design must not resemble]
Important constraints: [for example: professional, no emoji, works on phone]

Use Google Stitch to create two or three structurally different visual directions
for the same primary start moment. Make them differ on at least four visual axes,
pass the silhouette test, and export committed phone/desktop evidence. Stop for
Anthony to choose. Then expand only the selected direction into a runtime-neutral
clickable prototype with empty, loading, error, and success states. Freeze the
approved target ID and committed files into the active plan before production code.
```

## Sources used in this guide

- [W3C: Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C: What’s new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [Playwright: Accessibility testing](https://playwright.dev/docs/accessibility-testing)
- [Nielsen Norman Group: 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Apple: Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)
- [GOV.UK: Make the service simple to use](https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use)
- [Anthropic: Introducing Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs)
- [Google Developers Blog: Introducing Stitch](https://developers.googleblog.com/en/stitch-a-new-way-to-design-uis/)
- [Figma: MCP server introduction](https://developers.figma.com/docs/figma-mcp-server/)
- [Figma: MCP rate limits and access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)
- [Apple: Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Google: Material Design 3](https://m3.material.io/)
- [Microsoft: Fluent 2](https://fluent2.microsoft.design/)
