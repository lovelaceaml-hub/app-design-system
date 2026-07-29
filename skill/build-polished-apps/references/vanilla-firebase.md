# Vanilla JavaScript and Firebase Recipe

Use this recipe for lightweight HTML/CSS/JavaScript and Firebase apps. Keep production buildless unless the app already has a build tool.

## Structure

- Put design tokens in one CSS file using custom properties for color, type, spacing, radius, elevation, and motion.
- Build small reusable CSS component classes for buttons, form fields, navigation, cards, dialogs, and status messages. Use semantic HTML before adding ARIA.
- Use native `<button>`, `<input>`, `<select>`, `<dialog>`, and form submission where they fit. Associate every control with a visible label; use `aria-live` for concise async status.
- Keep DOM updates focused. Restore focus after dialogs and destructive confirmations; preserve user input after recoverable errors.
- Support narrow screens first; use fluid widths, readable line length, and breakpoints based on content failure rather than device names.

## Firebase states

Model loading, empty, ready, error, saving, and saved explicitly. Do not leave a blank panel while Firestore/Auth resolves. Explain what happened and offer a safe next action. Handle permission failures without exposing technical details.

## Quality

Add Playwright, axe, and the fidelity package only as development dependencies. Serve the static app locally for tests; do not introduce a production runtime or bundler solely for QA. Use baked fictional fixture data or intercepted Firebase responses so reference captures never read or write production. See `design-fidelity.md` and `usability-accessibility-qa.md`.
