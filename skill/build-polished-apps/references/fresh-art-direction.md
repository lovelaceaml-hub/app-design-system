# Fresh Art Direction

Use this reference before creating visual directions. The goal is not novelty for its own sake. The goal is an interface whose visual character could only belong to this audience, content, and task.

## The distinctiveness test

Ask: **Could this screen be relabeled and used for an unrelated AI startup, finance dashboard, or productivity app without changing the layout?**

If yes, the art direction is not specific enough. Return to the audience, real setting, content, and desired feeling before styling more screens.

## Build taste before screens

Write these decisions before opening a visual tool:

- **Audience truth:** What do these people already recognize, value, and trust?
- **Moment:** Where are they, what are they trying to finish, and how should success feel?
- **Concept sentence:** One sentence that connects the product purpose to the visual idea.
- **Three precise adjectives:** Choose words that can change composition, type, color, or motion. Avoid vague words such as modern, clean, sleek, or premium.
- **Signature move:** One memorable visual or interaction decision that supports the task.
- **Composition rule:** State what receives space, what stays dense, and what anchors the screen.
- **Type voice:** Describe the role of display and body typography, not just a font name.
- **Color logic:** Explain where color comes from and what it communicates.
- **Material or imagery logic:** Name the texture, photography, illustration, or deliberate lack of imagery.
- **Anti-goals:** Name three things the direction must not resemble.

Use realistic content from the actual product. Do not judge a design with placeholder names, lorem ipsum, invented metrics, or vague marketing copy.

## Reference without copying

Collect three to five references that clarify a decision. Prefer official platform examples, awarded work, licensed assets, the owner's existing materials, or real objects and places connected to the product.

For every reference, record:

1. What specific quality is useful: hierarchy, rhythm, typography, material, navigation, motion, or tone.
2. What must not be copied: branding, distinctive layout, wording, illustrations, or protected assets.
3. How the principle will be transformed for this audience and task.

Do not use “make it like [product]” as the art direction. A reference is evidence for a decision, not a screen to trace.

## Three directions that are genuinely different

Each direction must include a concept sentence, three adjectives, signature move, content hierarchy, type voice, color/material logic, phone composition, desktop composition, and anti-goals.

The directions must differ on at least four of these six axes:

1. Composition and hierarchy
2. Typography and scale
3. Density and spacing rhythm
4. Color and material
5. Imagery or illustration
6. Motion and interaction character

They must also pass a **silhouette test**: when viewed small or in grayscale, the page structures should still be recognizably different. Three colorways of the same card grid are one direction, not three.

## Generic AI defaults to challenge

None of these patterns is forbidden. Each requires a product-specific reason:

- A purple, blue, or neon gradient used as the main personality
- Blurred glow blobs, glass panels, or decorative mesh backgrounds
- A large centered slogan followed by three equal feature cards
- A dashboard made mostly of equal metric tiles
- Rounded floating cards around every piece of information
- Pill labels, icon circles, or badges on nearly every element
- Oversized radii and identical spacing on every surface
- Generic abstract illustrations, fake charts, avatar rows, or invented testimonials
- A mobile layout that is only the desktop stack made narrower
- Copy such as “unlock your potential,” “seamlessly,” “reimagine,” or “supercharge”
- Centering everything because the content hierarchy was not decided
- Default shadcn/ui styling left unchanged and presented as the art direction

When one of these choices is appropriate, document why it fits the audience, task, and concept.

## The human-craft pass

After the main journey works, review the rendered phone and desktop screens at full size:

- Adjust important line breaks, measure, type scale, and vertical rhythm by eye.
- Check optical alignment of icons, labels, baselines, dividers, and uneven shapes.
- Vary density intentionally; not every region needs the same padding or surface.
- Remove containers that do not explain grouping, hierarchy, or interaction.
- Replace generic copy and fake data with concise, believable content.
- Give one or two moments special care; do not make every element compete.
- Make empty, loading, error, and success states sound like the same product.
- Confirm the phone and desktop compositions each use their space intentionally.
- Use motion only to explain feedback, continuity, or change, with reduced-motion support.

The last review question is: **What are the three details that show a person cared about this product?** If the answer is only color, radius, and shadow, refine the design.

## Respect each platform

Keep the product identity consistent while adapting behavior:

- Apple platforms follow the current Apple Human Interface Guidelines and native expectations for hierarchy, navigation, menus, windows, input, and accessibility.
- Android follows current Material guidance and platform navigation, system bars, motion, and adaptive-layout expectations.
- Windows follows current Fluent guidance for windows, commands, keyboard, pointer, and density.
- Web and PWAs remain responsive, keyboard-operable, installable where required, and WCAG 2.2 AA.

Do not imitate platform chrome in a web screenshot. Use the real target platform's components or behavior during implementation.

## Optional Figma Starter workflow

Figma is not required for high-quality art direction or implementation. Use it only when an app needs a maintained shared visual source of truth or handoff to other people. Its MCP read allowance is limited, so use browser-built direction boards for iteration and reserve Figma calls for high-value moments.

Use one Figma file per app with these pages:

1. `00 Brief + references + three directions`
2. `01 Approved journey`
3. `02 Components + handoff`

Figma Starter allows [three pages per collaborative file](https://www.figma.com/pricing-faq/). Keep the direction boards together on page 00. Use semantic layer names, Auto Layout, variables for tokens, reusable components, and ordinary labeled text notes for behavior. Do not require [saved annotations, which need a paid plan](https://help.figma.com/hc/en-us/articles/20774752502935-Add-measurements-and-annotate-designs). If agent write-to-canvas is unavailable on the Starter plan, build the direction boards in the browser, add screenshots or approved frames to Figma manually, and continue. Do not purchase or upgrade a plan without Anthony's approval.

Reserve MCP use for:

- Creating or checking the file structure and variables
- Reading the approved frame before implementation
- Comparing the coded result with the approved design

Do not spend limited calls repeatedly reading exploratory frames that are about to change.

## Prompts

### Create the directions

```text
Use the build-polished-apps skill and its fresh-art-direction reference.
Use the real product brief and content below. Create three directions that differ
on at least four axes and pass the silhouette test. Give each a concept sentence,
signature move, composition rule, type voice, color/material logic, phone and
desktop composition, and three anti-goals. Challenge generic AI defaults. Show
the complete primary journey and all important states before production code.
```

### Critique the result

```text
Review these phone and desktop screens as a skeptical design director. Identify
anything generic, template-like, decorative without purpose, copied from common
AI UI defaults, or insufficiently adapted to the real content and platform.
Then name the three strongest human-crafted details and the three highest-value
refinements. Do not redesign the product or reward novelty that hurts clarity.
```
