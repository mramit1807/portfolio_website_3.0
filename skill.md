# Antigravity: Skills and Stack — Amit Dwivedi

> A portfolio where nothing feels bolted down. Cards drift, panels tilt and settle, and depth shifts with the pointer, while the content underneath stays fast, readable and easy to reach.

| Item | Detail |
| --- | --- |
| Role | Data Analyst & Business Analyst |
| Status | Ready for local install & deployment |
| Live site | [amitportfolio.infy.click](https://amitportfolio.infy.click) |
| Source | [github.com/mrraj1807-max](https://github.com/mrraj1807-max) |

## Architecture Summary

- **Frontend:** Next.js (App Router), React 18, TypeScript (strict), Tailwind CSS + `styles/tokens.css`, Motion (`motion/react`), React Three Fiber (`@react-three/fiber` + `@react-three/drei`), MDX (`next-mdx-remote` + `gray-matter`)
- **Backend:** Node.js Next.js App Router API route (`app/api/contact/route.ts`)
- **Typography:** `Space Grotesk` (headings), `IBM Plex Sans` (body), italic `Instrument Serif` (editorial display accents)
- **Three-Layer Antigravity Effect:**
  1. Ambient drift (`components/motion/Float.tsx` + CSS `@keyframes drift`)
  2. Pointer depth (`components/motion/ParallaxCard.tsx` with spring physics)
  3. 3D hero scene (`components/scene/HeroSceneWrapper.tsx` lazy-loaded after first paint with `aria-hidden="true"` and static SVG fallback)
- **Accessibility:** WCAG 2.2 AA target, skip link, `:focus-visible` accent ring, `usePrefersReducedMotion`, Playwright + `axe-core` suite in `tests/a11y.spec.ts`.

