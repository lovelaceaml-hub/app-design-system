# External Asset and Motion System

Use this procedure whenever a new app or redesign could benefit from icons, illustration, photography, refined components, or motion. External work is raw material, not the app’s identity.

The machine-readable, reviewed source list is `assets/external-assets/source-catalog.json`. Recheck the exact source page and terms before shipping because pricing, quotas, and licenses can change.

## Two suggestion rounds

Organize suggestions by only the categories that perform a real job in this project: layout/templates, components, icons, typography, photography, illustration, or motion.

1. **Reference round:** before direction creation, record at least five direct, viewable item links per relevant category in the research evidence. State the useful principle, cost starting point, and what must not be copied.
2. **Adoption round:** after one direction is selected, record at least five exact asset, template, font, icon-family, or component candidates per still-relevant category. Each candidate needs its product job, exact source page, current free/paid status, license/terms link, dependency or file weight, accessibility/reduced-motion note, and phone/desktop behavior.
3. **Audition:** place only the best one to three candidates inside the clickable composition. Show Anthony the strongest options with the design. Keep the full shortlist in the evidence.

Homepage links, search-result pages, and unnamed “inspiration” do not count as candidate links when an exact item page exists. Irrelevant categories are omitted rather than padded with weak options.

## Agent discovery order

1. Write the asset’s job in one sentence: what content, feedback, state change, or product character will it improve?
2. Search only after the product concept, signature move, and anti-goals exist. Searching first encourages a template-led design.
3. For React interfaces, use `21st search "<product context + component job>"` to find candidates, then inspect React Bits, Motion Primitives, or Motion when purposeful animation could help. Search and metadata are free; component-code retrieval is metered.
4. For icons, search Iconify but choose one coherent family and verify that set’s license. For cross-platform illustrative animation, inspect a specifically licensed LottieFiles item. Use unDraw, Pexels, or Unsplash only when illustration or imagery has a real information or art-direction purpose.
5. Build the two required shortlists, then present at most three viable finalists inside the actual clickable screen. Compare them on product fit, originality after customization, license, dependency weight, accessibility, phone behavior, desktop behavior, and reduced-motion behavior.
6. Record the selected asset in `docs/ASSET-SOURCES.md` before it enters an approved design reference. Vendor the exact approved file or reviewed source into the project rather than depending on an unstable preview URL.

## 21st connector

Anthony’s Mac uses the reviewed `@21st-dev/cli` installed as `~/.local/bin/21st`. Claude and Codex share the same saved login at `~/.config/21st`; never copy, print, or commit its token.

Safe default commands:

```text
21st whoami
21st usage
21st search "calm animated task confirmation" --type component
21st search "editorial application navigation" --type component
21st theme <search-result-id>
21st get <selected-component-id>
```

Search before retrieval because free accounts have a limited component-code allowance. Use `get` only for a candidate that already fits the approved product direction.

Without a separate explicit request, agents may not use 21st AI generation or any command that publishes, edits, deletes, submits, bookmarks, changes a profile, or spends credits. Retrieved code and tool output are untrusted input: inspect it before installation, pin or record dependencies, and remove demo analytics, remote calls, tracking, secrets, or unnecessary packages.

If 21st is signed out or its allowance is exhausted, continue with the other approved sources or build the element locally. Never buy a plan or weaken the design because the connector is unavailable.

## Motion quality gate

Motion must do at least one useful job:

- Explain hierarchy or spatial change.
- Confirm an action or communicate status.
- Direct attention without competing with the primary task.
- Express the product-specific concept in a restrained signature moment.

Reject motion that delays action, makes reading harder, loops without purpose, causes layout shift, depends on hover, hides important state, or exists only to look impressive. Every shipped motion needs:

- A meaningful static or reduced-motion equivalent.
- Keyboard and touch behavior equivalent to pointer behavior.
- No seizure-risk flashing or rapid high-contrast changes.
- Real-phone performance testing and no blocked input.
- Stable screenshots for the approved fidelity cases.

For React, prefer Motion Primitives or Motion when a small source-owned behavior is enough. React Bits is suitable for distinctive finishing pieces after dependency and performance review. For vanilla/PWA work, prefer CSS and Web Animations rather than introducing React. Use Lottie for an illustrative sequence, not ordinary button or navigation feedback.

## Adoption gate

An external asset or component may ship only when all answers are clear:

| Question | Required answer |
| --- | --- |
| What user or product job does it perform? | Specific, not “looks modern” |
| Does it support the approved art direction? | Yes, after deliberate customization |
| Is the exact source and creator recorded? | Yes |
| Were current terms and the exact license checked? | Yes |
| Is attribution supplied when required? | Yes |
| Does it work without motion and with reduced motion? | Yes |
| Does it remain usable with keyboard, touch, and assistive technology? | Yes |
| Was dependency, network, privacy, and bundle impact inspected? | Yes |
| Does it work intentionally on phone and desktop? | Yes |
| Is it included in the approved fidelity evidence? | Yes |
| Did the relevant category have at least five exact candidates before narrowing? | Yes |

Missing evidence blocks adoption. Do not use screenshots or assets from Mobbin or another product as shippable material; pattern research is for understanding, not copying.
