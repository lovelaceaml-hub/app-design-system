# Hosting Decision

Complete this after the short hosting interview and before implementation commits to a provider. Use the deterministic recommender in `assets/hosting-recommendation/` as a starting point, then verify current official pricing, plan rules, and regional availability.

## Status

- **Decision:** Pending / Recommended / Approved for deployment
- **Provider and plan:**
- **Architecture:**
- **Reason this fits the app:**
- **Reviewed on:**

## Questionnaire summary

- **Application type:** Static / full-stack / real-time / offline-first / AI-heavy / local-private
- **Access:** Public / organization-only / role-based / single-person
- **Authentication / roles:**
- **Database / real-time data:**
- **Uploads / media:**
- **Background jobs / email / AI:**
- **Daily visits:**
- **Peak simultaneous users:**
- **Scheduled bursts:**
- **Main user location:**
- **Important secondary regions:**
- **Data sensitivity:**
- **Availability requirement:**
- **Cold-start tolerance:** Accept / avoid / measure-then-warm
- **Public-content freshness:** None / seconds / minutes / hours / daily
- **Custom domain:**
- **Monthly budget:**
- **Existing hosting and migration benefit:**

## Recommended services and settings

| Area | Decision |
| --- | --- |
| Hosting | |
| Authentication | |
| Database | |
| Storage | |
| Region / co-location | |
| Memory | |
| Concurrency | |
| Minimum instances | |
| Maximum instances | |
| Static asset caching | |
| Public content caching | |
| Private content caching | |
| Deployment route | |
| Expected monthly cost band | |

## Performance acceptance targets

- **LCP:** ≤ 2.5 seconds at p75.
- **INP:** ≤ 200 ms at p75.
- **CLS:** ≤ 0.1 at p75.
- **Cached public response:** ≤ 300 ms at p75.
- **Authenticated/dynamic response:** ≤ 800 ms at p95.
- **Primary data visible:** ≤ 1.5 seconds at p75.
- **Initial JavaScript:** warn above 300 KiB compressed; document any exception.
- **Initial transfer:** warn above 2 MiB; document any exception.
- **Load evidence:** 50 simultaneous representative users, no 5xx failures, and no material response-time collapse.
- **Cold-start evidence:**
- **Phone / repeat-visit / production-build evidence:**

## Cost controls

- **Budget alerts:** $5 / $10 / $20 / $25
- **Manual review threshold:** $25
- **Expected monthly band:**
- **Provider calculator / pricing links checked:**
- **Automatic shutdown:** No; alerts are notifications rather than hard caps.

## Upgrade triggers and exceptions

- **Upgrade when:**
- **Keep one warm instance when:**
- **Raise maximum instances when:**
- **Approved performance or cost exceptions:**
- **Deployment approval and date:**
