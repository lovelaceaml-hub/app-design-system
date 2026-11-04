# Pacing Project Design Reference

**Provenance:** Originally synthesized from a Google Stitch project; this file is now the source of truth.
**Source screen:** High-contrast runner landing-page concept
**Device target:** Mobile-first; use responsive 12-column desktop and 4-column mobile layouts
**Last synthesized:** 2026-08-06

This is the shared visual reference for Codex, Claude, and Antigravity when extending the current Pacing design. It is intentionally project-specific; unrelated apps should create their own `DESIGN.md` rather than inheriting this aesthetic.

## 1. Visual theme and atmosphere

High-contrast brutalism: raw, gritty, athletic, editorial, and mathematically precise. The interface should feel urgent and performance-driven, with a strict grid, hard edges, stark monochrome contrast, and visible structural borders.

The emotional goals are:

- **Urgency:** condensed, aggressive typography and tight leading.
- **Precision:** strict alignment, technical labels, and disciplined spacing.
- **Endurance:** a distraction-free monochrome canvas that keeps attention on performance data.

## 2. Color palette and roles

Use monochrome colors by default. Avoid decorative color.

| Role | Color | Use |
|---|---|---|
| Background / surface | `#131313` | Main canvas and page background |
| Deep surface | `#0e0e0e` | Lowest-level panels and recessed areas |
| Raised surface | `#1c1b1b` / `#201f1f` | Cards, containers, and grouped content |
| Elevated surface | `#2a2a2a` / `#353534` | Hover states, active regions, and tonal separation |
| Primary | `#ffffff` | Headlines, critical information, and primary actions |
| On primary | `#2f3131` | Text on white controls |
| Secondary text | `#c4c7c8` | Supporting copy and secondary information |
| Outline | `#8e9192` | Quiet borders and inactive controls |
| Outline variant | `#444748` | Dividers and low-emphasis strokes |
| Error | `#ffb4ab` | Errors and destructive warnings |

Photography should be black and white with crushed blacks, blown-out highlights, and hard directional lighting.

## 3. Typography rules

- **Display and headlines:** Anton, uppercase where appropriate, with compact line-height and strong visual mass.
- **Body copy:** Archivo Narrow for readable supporting text while preserving the condensed speed aesthetic.
- **Technical labels and data:** Space Mono, bold, uppercase, and letter-spaced.

| Style | Font | Size / line height | Use |
|---|---|---|---|
| Display large | Anton | 80px / 80px | Hero statements and major numbers |
| Headline large | Anton | 48px / 48px | Section headings |
| Headline mobile | Anton | 32px / 32px | Mobile section headings |
| Headline medium | Anton | 24px / 28px | Card and component headings |
| Body large | Archivo Narrow | 18px / 26px | Introductory copy |
| Body medium | Archivo Narrow | 16px / 24px | Standard copy |
| Label caps | Space Mono | 12px / 16px, 10% tracking | Tags, timestamps, split times |
| Stats large | Anton | 40px / 40px | Performance metrics |

## 4. Geometry, depth, and components

- **Corners:** `0px` radius everywhere. Use sharp rectangles and occasional 45-degree clipped-corner details.
- **Borders:** Prefer visible 3px white structural borders for major sections and 1px borders for inputs and secondary dividers.
- **Shadows:** Do not use soft Gaussian shadows. If elevation is needed, use a hard, opaque offset such as `4px 4px 0 #ffffff`.
- **Buttons:** White fill, dark text, 3px border, square corners. Hover by inverting to a dark fill with white text.
- **Cards:** Dark raised surface with 3px white borders. Use Anton for titles and high-contrast monochrome imagery.
- **Inputs:** Dark background, 1px white or gray border, 3px focused border, Space Mono placeholder or technical text.
- **Progress bars:** Square ends, dark unfilled track, solid white filled portion.
- **Chips and tags:** Compact rectangular boxes with 1px borders and Space Mono label text.
- **Charts:** Sharp unsmoothed lines; use square data points rather than circles.

## 5. Layout principles

- Use a 4px spacing unit. Standard mobile margin is 16px; standard desktop margin is 40px; standard gutter is 16px.
- Use a 4-column mobile grid and a 12-column desktop grid.
- Prefer asymmetry that remains locked to the grid; the composition should suggest movement without becoming chaotic.
- Separate major sections with borders as well as whitespace.
- Keep primary actions visually dominant and keep technical metadata compact.
- Design mobile first, then expand the same hierarchy for desktop rather than inventing a second visual language.

## 6. Agent handoff rules

When Codex, Claude, or Antigravity changes a screen:

1. Read this file before proposing visual changes.
2. Preserve the palette, typography roles, square geometry, and hard-edge depth model unless Anthony explicitly approves a new direction.
3. Describe any intentional deviation in the task summary.
4. For a new screen, first create a clickable journey and verify both mobile and desktop layouts.
5. Update this file only when Anthony approves an intentional change to the Pacing design system.
