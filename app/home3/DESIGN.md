# Home3 — Ideas deserve wings

An isolated homepage concept at `/home3`. Existing `/`, `/home2`, shared components, global styles and dependencies are unchanged. This draft is marked noindex.

## Direction

Forest green, soft paper, lime and a small orange accent extend the existing brand. Editorial typography pairs the existing local Plus Jakarta Sans and Inter fonts with a system serif. A custom vector wing sculpture ties the hero to the Devwings name. Project imagery, logos, founder photograph and business claims come from the existing project.

## Research references

- [Lama Lama identity-led motion](https://rickcreates.com/design/r/2026-07-20-lama-lama): use the brand itself as the source of a motion system.
- [Salo creative agency website](https://kurtstubbings.com/project/salo-creative-agency-website/): expressive scroll motion supporting a clear agency presentation.
- [Devwings](https://www.devwings.com/): business context; the local project supplies the current brand and page content.

These are directional references, not copied layouts or assets.

## Interaction

- Spring-based pointer tilt, floating wing sculpture, orbital accent and animated ticker.
- Once-only section reveals and tactile project hover states.
- Four accessible service disclosures with coordinated illustrations.
- Mobile navigation with expanded state, Escape handling and responsive dismissal.
- Manual motion pause and system reduced-motion support. Core content is rendered on the server and remains visible without animation.
- Existing contact, portfolio, service, about and process routes remain the destinations; no placeholder submissions or invented case-study URLs.

The homepage is the only newly designed page. No new dependencies or remote assets are required.

## Verification

- Route compiles and responds with HTTP 200 in the existing Next.js development server.
- ESLint passes for the new route; TypeScript project checking passes.
- Desktop and mobile browser review, including 390px and 320px widths, with no horizontal page overflow or broken images.
- Verified service selection, paused-motion content, mobile menu, Escape dismissal and section navigation (24px top spacing).
- The original homepage, root layout, global stylesheet and home2 page retain their original SHA-256 hashes.
