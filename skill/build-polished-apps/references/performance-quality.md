# Performance Quality Gate

Fast hosting cannot rescue a heavy interface or inefficient data flow. Treat response time, rendered speed, interaction speed, transfer size, and load behavior as part of the approved product quality.

## Default budgets

| Measure | Completion target |
| --- | ---: |
| Largest Contentful Paint | ≤ 2.5 seconds at p75 |
| Interaction to Next Paint | ≤ 200 ms at p75 |
| Cumulative Layout Shift | ≤ 0.1 at p75 |
| Cached public TTFB | ≤ 300 ms at p75 |
| Authenticated/dynamic TTFB | ≤ 800 ms at p95 |
| Primary data visible | ≤ 1.5 seconds at p75 |
| Initial compressed JavaScript | warning above 300 KiB |
| Initial transfer | warning above 2 MiB |
| Representative load | 50 simultaneous users; no 5xx or material slowdown |

Core metrics use current Google Core Web Vitals definitions. Development measurements support but do not replace real-user field metrics.

## Implementation rules

- Place compute and the primary database near the main audience and near each other.
- Cache fingerprinted assets for one year with `immutable`.
- Cache only safely shared public content at the CDN. Select `s-maxage` from the content freshness requirement and use `stale-while-revalidate` only when stale content is acceptable.
- Mark private and personalized responses `private` or `no-store`.
- Split code by route and task, lazy-load optional screens and motion, serve responsive modern images, and self-host only the required font files.
- Use narrow indexed queries, cursors rather than offsets, bounded pagination, parallel independent reads, and narrow real-time listeners.
- Do not fetch a full collection merely to display a count, first page, or one record.
- Long work belongs in a background job with immediate visible status rather than blocking a request.
- Test the production build on phone and desktop, simulated mobile networking, cold and warm paths, repeat visits, reduced motion, and the packaged or deployed host when deployment is included.

## Free package

Copy `assets/performance-quality/` into the project and add `performance:verify`. Configure at least one primary phone route, one safe interaction for INP, stable authorized data or an isolated test fixture where real data is unsafe or unauthorized, a primary-data readiness selector, a production build command, and a safe load-test route. Phone routes default to simulated fast mobile networking. Every route is measured on a first visit and a repeat visit in the same browser context; both must pass.

The command writes JSON and Markdown evidence. Core failures block completion. JavaScript or transfer-size warnings require a specific exception approved by Anthony; the tool does not accept blanket exceptions or exceptions for Core Web Vitals.

Cold-start prose is not evidence. Supply a dated provider artifact plus its measured p95, or at least four genuinely cold measured samples plus a dated evidence file. Cache-busted warm requests do not count as cold starts. Start Firebase App Hosting with `minInstances: 0`; recommend `minInstances: 1` only after application/query optimization when measured cold starts still fail the gate.
