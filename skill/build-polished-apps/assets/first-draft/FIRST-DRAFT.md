# Start with the user's task

Read this before the first wireframe, generated prototype or UI implementation. It applies even if the request only describes functionality. Use the latest explicit direction, the target project's constraints and approved decisions first. Apply these defaults to the remaining choices. A default is a proposal, never a prior approval.

## Establish the first screen

1. Identify the exact product and audience. Name the task someone came to finish, the action they will take and the visible sign of success. Start there. An overview is useful only when assessing an overview is the task.
2. Read any existing design lock, current implementation, private review for this project and supplied examples. Capture the baseline when revising. For a new product, label the first proposal honestly. Do not invent a previous release.
3. Pre-fill the product brief from the request and existing evidence. Ask only about missing choices that materially change the outcome. Offer a recommendation and a concrete example. Never require the user to repeat the preferences below.
4. Choose a realistic crowded case before laying out the easy one. Use long titles and names, meaningful dates, different permissions, multiple actions and an on-screen keyboard where applicable. Use the actual data and permissions available to the authorized audience.

## Data for design and verification

Use authorized real data by default in live interfaces, private previews and verification. Use empty or unavailable states when data is missing or access is unavailable. Use synthetic data only in isolated tests when real data cannot safely or permissibly be used. Keep sensitive values out of Git, logs, public fixtures and screenshots, and away from unauthorized audiences.

## Default design preferences

- **Purpose.** Put the next useful item and the obvious action in view. Prioritize real information over oversized headers, promotional copy, repeated titles, nested cards and explanatory paragraphs. Put rare details and infrequent operations behind clear disclosures.
- **Composition.** Start at 320 and 390 CSS pixels for phone-capable apps. Fit as much useful information as the task allows without tiny text, shortened names or competing touch areas. Compose tablet and desktop deliberately. Constrain forms and use wider tables or adjacent sections when they help comparison.
- **Visual direction.** For an unbranded product, lead with a calm monochrome foundation, a restrained pastel accent, light and dark themes, subtle meaningful motion and selective glass where it improves hierarchy. Choose typography and imagery for this audience. Prefer opaque surfaces where contrast matters. Honor existing branding and platform conventions. Give genuinely different directions a fair comparison.
- **Consistency.** Establish shared type, spacing, geometry, interaction states and icon conventions before building the second screen. Keep the same action in a predictable position. Start with a 4px spacing rhythm, 44px touch targets, 48px prominent submissions and 16 to 20px utility icons. Let controls grow with text.
- **Actions.** Keep the primary decision explicit. Pair related buttons at equal height and shape. Move variable names into the content. Use balanced grids or deliberate full-group stacking instead of stray final buttons. Put navigation in the heading or row. Compact familiar tools into named icons with keyboard focus and tooltips. Keep consequential labels visible. Separate destructive actions and preserve confirmation or undo.
- **Comfort.** Make status and selection understandable without color. Support enlarged text, keyboard focus, reduced motion and transparency, and non-gesture alternatives. Keep important content clear of sticky controls, floating controls, keyboards and safe areas.

## Compact layouts and foldables

- Lead with the next task and the information needed to finish it. Prefer compact rows and short action labels. Remove filler, repeated headings, oversized tiles and nested cards. Compare visible rows, taps and scrolling before and after. Keep names, text and touch targets comfortable.
- Show a common status once. Mark exceptions when the list is mixed. Keep a meaningful accessible description on each affected row. Leave important warnings and consequences beside the action.
- Use one set of controls, pickers, spacing and navigation patterns across core screens. Keep approved campaign, event and other themed experiences distinct. Check their boundaries when changing shared styles.
- On Duo and other foldables, put related tasks on both sides when open. Pair a list with details or a calendar with the selected day. Keep content and controls clear of the hinge. When an assistant uses one side, fit the current task into the other. For a continuous workspace, use the available width and keep actions within easy reach.
- Start editing, open the keyboard, fold and reopen, then rotate. Preserve the draft, selection, scroll position, focus and Back behavior. Test closed, partly open and open in the native simulator when available. Check enlarged text, loading and error states at each affected width.

## First review and handoff

Use the current direction for existing projects. For a small UI change, use the affected states and breakpoints from `design-pass`. For a new visual identity, show three distinct directions on phone and desktop using the same task. Within an established identity, compare two or three layouts when they offer meaningfully different ways to use the app. Put the recommended direction first. For a new interface or substantial redesign, show the decisive action and its result at phone and desktop sizes. Include loading, empty, error, success and recovery early enough to affect layout.

Before applying the pattern widely, check for overflow, obstructed controls, stray rows, mismatched actions, clipping and layout jumps at default and 200% text. Check actual breakpoints and keyboard behavior. Inspect screenshots. Fix recurring issues in shared components. Use the page reviewer and layout audit where appropriate. Record the version, exceptions, evidence and open decisions.

Compare and adjust by page with private feedback sync where configured. Read saved feedback directly when requested. Use a separate project identity, review origin, records and authorization. Never inherit another project's approvals, accounts, artwork, secrets, Firebase configuration or production connections. Carry a preference to other projects only when the user made it general. Confirm material changes to approved work. Keep design approval separate from release authorization.

The optional `first-draft.css` file illustrates starting tokens and action layouts for an unbranded web prototype. It applies only inside a `data-design-start` container. Adapt the values to the project's own component system before implementation.
