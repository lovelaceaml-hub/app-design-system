# React, Next.js, and shadcn Recipe

Use this recipe for React or Next.js projects.

## Foundation

- Use project-owned CSS variables/tokens for color, type, spacing, radius, elevation, and motion. Do not let a component library become the product’s visual identity.
- Use shadcn/ui as the accessible component foundation; inspect and own the generated code. Use one Lucide icon family and pair non-obvious icons with text.
- Use the external asset system for selective finishing pieces. Search 21st.dev, React Bits, Motion Primitives, Motion, or Iconify only after the art direction exists; bring in the smallest reviewed source, customize it, and keep its license and dependency record.
- Prefer semantic landmarks, native form controls, server-rendered content where practical, and client components only for real interaction.
- Make states explicit: skeleton/loading, useful empty state, recoverable error state, success feedback, disabled/busy states, and long-content wrapping.

## Composition

Build a small app-level component layer over primitives: `AppShell`, `PageHeader`, `PrimaryAction`, `StatusMessage`, and task-specific cards/forms. Keep the main task visually dominant. Use dialogs for short, focused decisions; use a page for multi-step work.

## QA

Keep Playwright, axe, design-fidelity, and visual regression tests as development tooling. Provide deterministic sample routes or intercepted responses that render the approved content without exposing or mutating production data. Test imported motion with reduced motion, keyboard, touch, representative phones, production assets, and bundle/network inspection. Test the rendered application, including responsive paths and keyboard focus, rather than only component internals. See `external-asset-system.md`, `design-fidelity.md`, and `usability-accessibility-qa.md`.
