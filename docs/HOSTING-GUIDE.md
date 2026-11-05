# Hosting Guide: Free Tiers, Access, Cost, and Speed

Last reviewed: July 29, 2026

The default for a new full-stack React/Next.js app is Firebase App Hosting on Blaze, but the short project questionnaire makes the final recommendation. A provider is chosen from the app’s access, data, existing stack, traffic bursts, user location, cold-start tolerance, and budget—not from popularity.

## Fast answer for Anthony’s usual traffic

Ten or twenty periodic users, 50 people opening an app in one day, and even 500 visits per day are small workloads for every provider below when the app is built efficiently. At that scale, image/JavaScript weight, database location, inefficient queries, and cold starts matter more than raw visitor capacity.

Firebase’s current App Hosting example says 10,000 monthly visits have virtually no infrastructure cost under its example assumptions. Blaze still requires a billing account, and bandwidth-heavy apps can exceed the no-cost allowance. See [Firebase App Hosting costs](https://firebase.google.com/docs/app-hosting/costs).

## Provider comparison

| Provider | Free or starting tier | Best use | Access fit | When to upgrade or change |
| --- | --- | --- | --- | --- |
| Firebase Hosting | Spark, $0 | Static sites, client-rendered PWAs, offline-first apps without paid server products | Public only; a static app that needs sign-in or restricted access goes to App Hosting, because Spark serves every file publicly | Move to Blaze when server rendering, Functions/Cloud Run, paid Firebase products, or higher quotas are required. |
| Firebase App Hosting | Blaze required; usage-based with no-cost allowances | Anthony’s default full-stack React/Next.js application | Public, organization-only, and role-based apps | Review at $25/month, when bandwidth exceeds 10 GiB/month, when quotas approach limits, or when measured cold starts justify one warm instance. |
| Vercel | Hobby $0 for personal non-commercial work; Pro currently $20/month with included usage credit | Next.js, excellent previews, existing Vercel/Supabase apps | Hobby for personal work; Pro for professional/business/team use | Upgrade when organization/commercial terms require it, Hobby limits pause work, team controls are needed, or cold-start prevention/spend controls are worth the fixed fee. |
| Cloudflare Pages/Workers | Workers Free; Workers Paid currently starts at $5/month | Globally distributed lightweight APIs, edge logic, static sites | Public or authenticated apps with edge-friendly data flow | Upgrade for greater Worker limits, Durable Objects, or sustained compute. Complex relational full-stack apps may still need a separate database. |
| Netlify | Free $0/300 credits; Personal currently $9/1,000 credits; Pro currently starts at $20/3,000 credits | Framework hosting, previews, forms, functions, and small teams | Personal or team access depending on plan | Free projects pause at the credit limit. Upgrade for real traffic, auto-recharge, secret detection, team controls, or more credits. |
| Supabase | Free: two projects, 500 MB database, 5 GB egress, 50,000 MAU; Pro currently starts at $25/month | Authentication, Postgres, storage, real-time data; usually paired with a web host | Role-based and organization apps | Free projects can pause after inactivity. Upgrade for production uptime, backups, larger database/egress/storage, or more real-time connections. |
| Local + Tailscale | Usually $0 with Anthony’s existing Mac/Tailscale setup | Sensitive personal data and single-person/private tools | Anthony or specifically invited private devices | Move only when public/organization access is approved or the Mac cannot meet the availability requirement. |

Current official sources: [Firebase App Hosting pricing](https://firebase.google.com/docs/app-hosting/costs), [Vercel plans](https://vercel.com/docs/plans), [Vercel Hobby rules](https://vercel.com/docs/plans/hobby), [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Netlify pricing](https://www.netlify.com/pricing/), and [Supabase billing](https://supabase.com/docs/guides/platform/billing-on-supabase).

## Firebase App Hosting default

| Setting | Starting decision |
| --- | --- |
| Plan | Blaze |
| App runtime | 512 MiB, concurrency 80 |
| Minimum instances | 0 |
| Maximum instances | 3 |
| More than 50 simultaneous users or event burst | Load-test; raise maximum to 10 when evidence supports it |
| Warm instance | Keep zero until measured cold starts fail; then recommend one production warm instance |
| Region | Closest jointly supported App Hosting and Firestore region to the main audience |
| Private responses | `private, no-store` |
| Fingerprinted files | `public, max-age=31536000, immutable` |
| Public changing pages | `s-maxage` chosen from freshness needs, with `stale-while-revalidate` only when safe |
| Billing alerts | $5, $10, $20, and $25 |
| Manual cost review | $25/month |

Budget alerts notify; they do not cap Firebase spending. See [Firebase guidance on surprise bills](https://firebase.google.com/docs/projects/billing/avoid-surprise-bills).

## Speed and response-time gate

Every recommended provider must still pass:

- LCP at or below 2.5 seconds at p75.
- INP at or below 200 ms at p75.
- CLS at or below 0.1 at p75.
- Cached public TTFB at or below 300 ms at p75.
- Normal dynamic/authenticated TTFB at or below 800 ms at p95.
- Primary data visible within 1.5 seconds at p75.
- Fifty simultaneous representative users with no 5xx failures or material slowdown.

Use `performance:verify` on the production build. Record production field metrics and provider monitoring when available. A warm server is a measured correction, not the first response to a slow page.

## What the questionnaire produces

The agent writes `docs/HOSTING-DECISION.md` with:

1. Provider, plan, services, access, and data boundary.
2. Region, memory, concurrency, instance, and cache settings.
3. Expected cost band, alerts, and official sources checked.
4. Performance and cold-start evidence.
5. Exact upgrade triggers.

Anthony answers the product and usage questions. Claude or Codex owns the technical recommendation and explains the result in plain language.
