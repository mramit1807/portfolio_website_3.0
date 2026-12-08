# ADR 0001: Antigravity Weightless System & Editorial Portfolio Architecture

## Context

This portfolio presents **Amit Dwivedi** (Data Analyst & Business Analyst) using the editorial layout, typography rhythm, and metric-driven narrative structure of the reference design while adhering strictly to the `skill.md` engineering constraints: React + Next.js App Router frontend, Node.js API backend, WCAG 2.2 AA accessibility, and three-layer graceful degradation for motion.

## Decision

1. **Design Tokens (`styles/tokens.css`)**: Defined `--bg: #0b0d14`, `--text: #e8ebf5`, and `--accent: #7c9cff` once and mapped them into `tailwind.config.ts` so every component clears WCAG AAA text contrast.
2. **Typography**: Paired `Space Grotesk` (headings), `IBM Plex Sans` (body), and italic `Instrument Serif` (editorial display accents inspired by the reference site) via `next/font/google` with `display: "swap"`.
3. **Three-Layer Antigravity Motion**:
   - Layer 1 (`Float`): CSS `@keyframes drift` animating only `transform`, disabled via `@media (prefers-reduced-motion: reduce)`.
   - Layer 2 (`ParallaxCard`): `motion/react` spring tilt, disabled on coarse-pointer touch devices and reduced motion.
   - Layer 3 (`HeroSceneWrapper`): React Three Fiber low-poly geometry lazy-loaded after first paint with `aria-hidden="true"` and a static SVG fallback.
4. **MDX Case Studies & Node.js API**: Case studies live in `content/case-studies/*.mdx` for static generation, and contact inquiries post to the Node.js route handler at `app/api/contact/route.ts`.

## Consequences

- Every project case study is reachable within two clicks even with JavaScript motion disabled.
- Initial page paint is never blocked by Three.js or heavy runtime bundles.

