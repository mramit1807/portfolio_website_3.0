# Amit Dwivedi — Antigravity Portfolio

Personal portfolio for **Amit Dwivedi** (Data Analyst & Business Analyst), combining an editorial metric-driven layout with the three-layer Antigravity design system.

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 18
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS custom properties (`styles/tokens.css`)
- **Motion & 3D:** Motion (`motion/react`), Three.js via React Three Fiber & drei
- **Content:** Static MDX case studies (`content/case-studies/*.mdx`)
- **Backend:** Node.js API route (`app/api/contact/route.ts`)
- **Quality:** ESLint, Prettier, Playwright + `@axe-core/playwright`

## Getting Started

Requires Node.js LTS (v20+ recommended).

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # TypeScript strict check
npm run build        # production build
npm run lint         # ESLint and Prettier
npm run test:a11y    # Playwright with axe-core
```

## Project Structure

```text
amit-antigravity-portfolio/
├── app/
│   ├── api/contact/route.ts
│   ├── case-studies/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── motion/           # Float, ParallaxCard, usePrefersReducedMotion
│   ├── scene/            # Lazy-loaded React Three Fiber HeroScene
│   ├── sections/         # Hero, Work, About, Skills, Experience, Contact
│   └── ui/               # Badge, ButtonLink
├── content/case-studies/ # MDX case studies
├── data/resume.ts        # Resume content & impact metrics
├── docs/decisions/       # Architecture decision records
├── lib/case-studies.ts   # MDX file reader
├── public/images/        # Personal portrait (amit-dwivedi.jpg)
├── styles/tokens.css     # Design tokens
├── tests/a11y.spec.ts    # Playwright + axe checks
├── skill.md
└── README.md
```

## Contact

- **Email:** mr.raj.1807@gmail.com
- **Phone:** +91 9211411806
- **LinkedIn:** [linkedin.com/in/amitofficial1807](https://linkedin.com/in/amitofficial1807)
- **GitHub:** [github.com/mrraj1807-max](https://github.com/mrraj1807-max)
- **Portfolio:** [amitportfolio.infy.click](https://amitportfolio.infy.click)

