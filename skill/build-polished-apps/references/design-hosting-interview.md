# Design and Hosting Interview

Use this checklist within the shared `design-pass` intake for new apps and substantial redesigns. Read the [first-draft profile](../assets/first-draft/FIRST-DRAFT.md) and pre-fill the known layout and interaction preferences. Ask only what the request, project files and intake leave unresolved. Work one topic at a time, ask one to three short questions per message, and recommend the technical choice after Anthony answers the product and usage questions.

## Required design answers

Resolve the following from the brief, project evidence and shared preferences. Ask only where the answer materially changes the design.

1. Who uses the app, where they use it, and what they already understand.
2. The first successful moment and the complete primary journey.
3. The two or three other important jobs and the important empty, loading, error, and success states.
4. Phone, tablet, desktop, installed-PWA, and native-platform priorities.
5. Authorized data source, reviewer access and empty or unavailable cases.
6. Three precise character words, one product concept, one signature move, and three anti-goals.
7. Existing brand material, content, or behavior that must be preserved.
8. Accessibility, language, privacy, safety, and permission constraints.
9. Whether photography, illustration, icons, templates, or motion perform a useful product job.
10. Examples Anthony likes or dislikes and the exact principle to learn without copying.

Do not ask Anthony to choose a framework, database, cache header, region code, instance count, or other implementation detail. Discover the existing stack and recommend those settings.

## Required hosting answers

Before implementation commits to infrastructure, establish:

1. Static, full-stack, real-time, offline-first, AI-heavy, or local/private application.
2. Public, organization-only, role-based, or single-person access.
3. Authentication, database, uploads, background jobs, email, AI, and real-time needs.
4. Expected daily visits, peak simultaneous users, and scheduled event bursts.
5. Main user location and any important secondary region.
6. Ordinary, personal, sensitive-local, or regulated data.
7. Availability requirement, cold-start tolerance, safely public content freshness, custom-domain need, and monthly budget.
8. Existing hosting and whether migration has a clear speed, security, reliability, or cost benefit.

Record the answers in `HOSTING-DECISION.md`. Use the deterministic recommender under `assets/hosting-recommendation/`, then check current official pricing, quotas, plan terms, and regional availability. The recommender is a consistent starting point, not permission to deploy or purchase.

## Recommendation rules

- Full-stack React/Next.js defaults to Firebase App Hosting Blaze with Firebase Authentication and Firestore.
- Public static/PWA work without sign-in or server products defaults to Firebase Hosting Spark. A static app that needs sign-in or organization-only/role-based access does not, because Spark serves every file publicly.
- Preserve an existing Vercel/Supabase architecture when migration has no clear benefit.
- Sensitive local work stays on loopback/Tailscale unless public hosting is explicitly approved.
- Typical Firebase runtime settings begin at 512 MiB, concurrency 80, `minInstances: 0`, and `maxInstances: 3`.
- More than 50 expected simultaneous users or a scheduled burst requires a representative load test and may raise `maxInstances` to 10.
- Use measure-then-warm: keep scale-to-zero until measured cold starts fail the performance contract, then recommend one warm production instance and record the expected cost.
- Set billing alerts at $5, $10, $20, and $25. The $25 level triggers manual review; alerts are not hard caps.

## Hosting evidence

The decision record must contain provider, plan, services, region/co-location rule, memory, concurrency, min/max instances where applicable, cache rules, deployment route, expected cost band, budget alerts, performance targets, cold-start strategy, and measurable upgrade triggers. Missing answers or current official-source checks block a final recommendation.
