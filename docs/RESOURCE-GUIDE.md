# Resource Guide: Images, Icons, Components, and Motion

Last reviewed: July 29, 2026

Use fewer, better-chosen assets. A consistent icon family, a few purposeful photos, and real app content usually look more professional than a page full of unrelated visual effects.

## The safe default

1. Start with no external image. Good layout, hierarchy, and wording come first.
2. Add a photo or illustration only if it explains the content, sets a relevant mood, or makes an empty state easier to understand.
3. Use **one icon family** in an app. The default is [Lucide](https://lucide.dev/).
4. Record every external item in the project’s `ASSET-SOURCES.md`: exact page, creator, current license, checked date, local path, modifications, product job, attribution, motion fallback, and dependency/privacy review.
5. Recheck the source’s license before publishing. This guide is practical help, not legal advice.

## How suggestions are organized

For each category that performs a useful job in the current project, the agent provides at least five exact item links. Categories with no product job are omitted. After Anthony selects a direction, the agent supplies at least five adoption candidates per remaining category with license, cost, dependency/weight, accessibility, reduced-motion, and phone/desktop notes, then auditions only the best one to three in the clickable model.

## Recommended sources

| Need | Recommended source | Cost starting point | Best for | Important licensing / handoff note |
| --- | --- | --- | --- | --- |
| Agent-searchable React catalog | [21st.dev](https://21st.dev/) | Search free; code retrieval currently metered | Components, themes, templates, and SVG logos after art direction exists. | Use the installed `21st` CLI. Verify every item and dependency. Search/retrieve only by default; do not use paid generation or external write commands without explicit permission. |
| Animated React finishing pieces | [React Bits](https://reactbits.dev/) | Free | Distinctive backgrounds, text effects, and interactive elements. | Use, modify, and distribute only as part of an application, website, or product. Preserve the copyright and permission notice. Do not sell, sublicense, or redistribute the components themselves—alone, bundled, or ported. |
| Restrained React motion | [Motion Primitives](https://motion-primitives.com/) | Free, MIT | Refined transitions, disclosure, feedback, and microinteractions. | Preserve semantics and include an equivalent reduced-motion state. |
| Icon discovery | [Iconify](https://iconify.design/) | Free | Finding a coherent family across a very large catalog. | Licenses vary by icon set. Choose one family, record that set’s license, and vendor only what the app uses. |
| Real photography | [Unsplash](https://unsplash.com/) | Free | Editorial-feeling hero or context photos. | The [Unsplash License](https://unsplash.com/license) permits broad free commercial and non-commercial use, but do not resell an unmodified image or use it to build a competing image service. Credit is appreciated. Record the photo and photographer anyway. |
| Real photography or video | [Pexels](https://www.pexels.com/) | Free | Diverse stock photos and short video. | Use the [Pexels License information](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels). Confirm the individual asset and avoid using recognizable people to imply an endorsement. |
| Friendly illustrations | [unDraw](https://undraw.co/illustrations) | Free | Empty states, onboarding context, and simple explanatory moments. | Check the current [unDraw license](https://undraw.co/license) before use. Recolor to the app’s palette and use sparingly so the app does not feel generic. |
| Premium-style illustrations | [Icons8 Ouch](https://icons8.com/illustrations) | Free with attribution; paid options exist | When a custom-looking illustration is truly useful. | The exact asset and account level determine attribution and other terms. Read the [Icons8 license](https://icons8.com/license) before download, record the creator/source, and do not remove required credit. |
| Interface icons | [Lucide](https://lucide.dev/) | Free, open source | Buttons, navigation, status, and utility actions. | Use one Lucide style and pair unfamiliar icons with a text label. See its [ISC license](https://github.com/lucide-icons/lucide/blob/main/LICENSE). |
| Small purposeful animation | [LottieFiles](https://lottiefiles.com/) | Free public library with current account limits | A successful save, a lightweight empty state, or explaining a transition across web/mobile/desktop. | Check the exact animation page and current [licensing guidance](https://help.lottiefiles.com/animation-licensing-basics-). Keep evidence, do not redistribute the standalone file, and provide a reduced-motion alternative. |
| Code-driven motion | [Motion](https://motion.dev/) | Free, MIT | Small transitions that clarify state or hierarchy. | Use only when it communicates a change. Follow its current [license](https://github.com/motiondivision/motion/blob/main/LICENSE.md) and keep an accessible reduced-motion fallback. |
| Interface building blocks | [shadcn/ui](https://ui.shadcn.com/) | Free, open source | React/Next.js app foundations. | Start with its documented components and [blocks](https://ui.shadcn.com/blocks), then make them match the project’s tokens. Review copied code like any other dependency. |
| Openly licensed typography | [Google Fonts](https://fonts.google.com/) | Free | Readable, product-specific type voice and variable fonts. | Verify the exact family license, self-host only required files when practical, and test that production does not fall back silently. |
| Pattern research | [Mobbin](https://mobbin.com/) | Browsing options vary | Seeing how established apps arrange a familiar task. | Learn the pattern, then create original content, layout, and styling. Do not copy screenshots, branding, or protected assets. |

## Official platform references

Use these to make an app feel at home on its target platform without copying another product:

| Platform | Current source | What to study |
| --- | --- | --- |
| Apple | [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) | Hierarchy, navigation, windows, menus, inputs, materials, and accessibility across Apple devices. |
| Android | [Material Design 3](https://m3.material.io/) | Adaptive layouts, expressive components, typography, motion, system bars, and Android behavior. |
| Windows | [Fluent 2](https://fluent2.microsoft.design/) | Windowed layouts, command patterns, density, keyboard/pointer behavior, tokens, and accessible components. |
| Figma | [Structure a Figma file for better code](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/) | How variables, components, semantic naming, and Auto Layout form a structured handoff. On Starter, use ordinary labeled text notes instead of paid annotations. |

Official kits provide behavior and component references; they do not replace the product's own concept, content, signature move, or art direction.

Rive is not included in the free shipping default, and Spline’s free web export currently includes a watermark. Agents may recommend either as a paid option only when its capability is materially necessary and must not purchase or make it required without Anthony’s approval.

## A practical image choice guide

Choose a **photo** when the person, place, product, or emotion is specific and real. A community event, local food, trip, or real customer story often benefits from photography.

Choose an **illustration** when the idea is abstract or when no real image is needed: a first empty inbox, a missing search result, a completed setup step. Do not use an illustration merely to fill blank space.

Choose an **icon** when the action is common and compact: search, close, settings, share, edit. Put a written label beside the icon when there is any chance it could be misread.

Choose **no visual asset** when a simple heading, example, input, and button would make the next step clearer.

## The asset handoff checklist

When telling Codex, Claude, or Antigravity to use an asset, give the agent:

- The exact source page, not a search-result page.
- The reason this asset belongs in the screen.
- The required crop, focal point, and placement.
- The creator and license summary.
- The accessible description if the asset conveys information.
- A confirmation that it was added to `ASSET-SOURCES.md`.

Example:

```text
Use this photo only in the event-detail header. Crop it wide with the subject on
the right so text can sit safely on the left. It is decorative, so use empty alt
text. Record its source URL, photographer, Unsplash License, and today’s date in
ASSET-SOURCES.md. Do not reuse it elsewhere in the app.
```

## Avoid these common problems

- Mixing outlined, filled, hand-drawn, and 3-D icon styles in one app.
- Choosing visual assets before the important information and action are clear.
- Using a trendy animation, gradient, or glass effect as a substitute for hierarchy.
- Showing a stock photo of a person that could imply they endorse the app or service.
- Copying a competitor’s distinctive screen, wording, brand, image, or component exactly.
- Treating a default component library, UI kit, or Figma template as the finished product identity.
- Treating a “free” asset as license-free. Save the source and license evidence when it is used.
- Letting animation carry meaning with no static or reduced-motion equivalent.
- Installing a catalog component before reviewing its source, dependencies, network behavior, and responsive accessibility.
