# Assets and Licensing

Record every selected external asset in `ASSET-SOURCES.md` before it enters an approved reference: source URL, creator, exact item or code version, license/terms, checked date, local path, modifications, in-app job, attribution, motion fallback, and dependency/privacy review. Recheck the source’s current terms before use; this guide is not legal advice. The reviewed machine-readable catalog is `assets/external-assets/source-catalog.json`; follow `external-asset-system.md` for discovery and adoption.

| Resource | Best use | Cost / licensing note |
| --- | --- | --- |
| 21st.dev | Agent-searchable React components, themes, templates, and SVG logos | Search is free; component-code retrieval is metered. Verify each item and dependency; external writes and paid generation are not authorized by default |
| React Bits | Distinctive animated React finishing pieces | Use, modify, and distribute only as part of an application, website, or product. Preserve the copyright and permission notice. Do not sell, sublicense, or redistribute the components themselves—alone, bundled, or ported |
| Motion Primitives | Refined React transitions and microinteractions | MIT; preserve semantics and reduced-motion behavior |
| Motion | Project-owned web animation and gestures | MIT; prefer small purposeful recipes |
| Iconify | Searchable icon families | Icon-set licenses vary; choose one family and record its exact license |
| Unsplash | Editorial photography | Free under Unsplash License; follow current restrictions and credit requests |
| Pexels | Stock photos and video | Free under Pexels License; verify prohibited uses |
| unDraw | Consistent illustrations | Free under its current license for product use; no scraping, bulk distribution, AI training, or automated integration |
| Icons8 / Ouch | Illustrations and assets | Free tiers often require attribution; paid terms may remove it—verify the exact asset |
| Lucide | UI icons | Open-source; use one family consistently |
| LottieFiles | Purposeful cross-platform illustrative motion | Verify the exact public asset page and current Lottie license; free accounts have current limits and standalone redistribution is prohibited |
| Mobbin | Pattern research | Research only—do not copy screens, assets, or proprietary content |
| shadcn/ui | Accessible component starting point | Own and review generated code |
| Google Fonts | Openly licensed type families | Verify the exact family license, self-host minimal files when practical, and test production loading |

Rive is not a free shipping default, and Spline's free web export currently carries a watermark. Do not introduce either as a required production dependency or purchase an upgrade without Anthony's approval.

Prefer original layout, real product content, and a small curated set of assets. Do not use decorative stock imagery, mismatched icon sets, motion that delays action, or an impressive component whose dependencies, license, or accessibility have not been inspected.
