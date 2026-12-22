# Vanilla JavaScript and Firebase Recipe

Use this recipe for lightweight HTML/CSS/JavaScript and Firebase apps. Keep production buildless unless the app already has a build tool.

## Structure

- Put design tokens in one CSS file using custom properties for color, type, spacing, radius, elevation, and motion.
- Build small reusable CSS component classes for buttons, form fields, navigation, cards, dialogs, and status messages. Use semantic HTML before adding ARIA.
- Use native `<button>`, `<input>`, `<select>`, `<dialog>`, and form submission where they fit. Associate every control with a visible label; use `aria-live` for concise async status.
- Keep DOM updates focused. Restore focus after dialogs and destructive confirmations; preserve user input after recoverable errors.
- Support narrow screens first; use fluid widths, readable line length, and breakpoints based on content failure rather than device names.
- Use the external asset system for icons, imagery, fonts, or illustrative motion, but do not import a React component library into a buildless app. Prefer project-owned CSS, Web Animations, SVG, or a specifically licensed Lottie asset.

## Firebase states

Model loading, empty, ready, error, saving, and saved explicitly. Do not leave a blank panel while Firestore/Auth resolves. Explain what happened and offer a safe next action. Handle permission failures without exposing technical details.

## Quality

Add Playwright, axe, and the fidelity package only as development dependencies. Serve the static app locally for tests; do not introduce a production runtime or bundler solely for QA. Use the authorized project data path for private verification. Keep sensitive records out of reference captures. Use an isolated fixture or intercepted test response when real data cannot safely or permissibly be used. Keep automated tests away from production writes. Test external files locally and in production, reduced motion, keyboard/touch equivalence, network failure, and phone performance. See `external-asset-system.md`, `design-fidelity.md`, and `usability-accessibility-qa.md`.
