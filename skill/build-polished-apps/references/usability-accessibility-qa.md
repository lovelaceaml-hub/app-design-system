# Usability and Accessibility Quality Gate

## First-use design

Make the next step obvious without an explanation. Use familiar language, visible labels, sensible defaults, progressive disclosure, immediate feedback, and recovery/Undo for consequential actions. Make important controls available by pointer, keyboard, and plain text—not by color, hover, icon-only controls, gestures, or remembered instructions.

## WCAG 2.2 AA baseline

Verify keyboard completion, visible focus, semantic headings and landmarks, labels/instructions, readable error messages, text zoom/reflow, contrast, target size, and alternatives to dragging or complex gestures. Use automated scanning to find issues, then inspect real interactions manually.

## Playwright development-only harness

Add Playwright and `@axe-core/playwright` as development dependencies only. Cover:

- Critical user journeys on desktop and a narrow phone viewport.
- Screenshots for stable visual regression checks.
- Approved-reference fidelity checks that compare the real phone and desktop implementation with the selected direction.
- Axe scans of key states.
- Tab/focus order, Escape/Enter behavior, dialog focus restoration, and no-mouse completion.
- Empty, loading, error, success, long-content, and narrow-screen states.

Do not claim that axe or a passing test suite proves usability or accessibility. Record both automated and manual evidence in `UI-QUALITY-REPORT.md`.

Visual regression and design fidelity are different. Regression snapshots show that the current implementation did not change unexpectedly; fidelity references prove that the implementation still matches what Anthony approved. Keep both when both provide value.

## No-instructions test

Walk through a realistic first-use goal with authorized real data and no tutorial. Use an isolated test if the task cannot safely or permissibly use real data. Record completion, wrong turns, false completion, errors and any usability blockers. Use feedback from representative users when available. Tester availability never blocks release. Use phone emulation when hardware is unavailable and record actual device, keyboard and interaction coverage. Fix usability blockers found in the walkthrough before release.
