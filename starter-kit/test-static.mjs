import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

const expectedHtml = ['<main id="main-content"', '<dialog id="example-dialog"', 'aria-live="polite"', 'role="tablist"', 'data-demo-message', 'data-direction-signature', 'Direction lab', 'viewport'];
const expectedCss = [':focus-visible', 'prefers-reduced-motion', '.editorial-canvas', '.signal-canvas', '.warm-canvas', '@media (max-width: 38rem)'];
const expectedJs = ['showModal', 'aria-expanded', 'showToast', "event.key === 'Escape'", 'aria-selected'];

for (const [file, source, expected] of [['index.html', html, expectedHtml], ['styles.css', css, expectedCss], ['app.js', js, expectedJs]]) {
  for (const required of expected) {
    if (!source.includes(required)) throw new Error(`${file} is missing: ${required}`);
  }
}

console.log('Static starter-kit checks passed.');
