import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Float } from "@/components/motion/Float";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { ParticlePortrait } from "@/components/motion/ParticlePortrait";
import { HeroSceneWrapper } from "@/components/scene/HeroSceneWrapper";
import { ButtonLink } from "@/components/ui/Button";
import { RESUME } from "@/data/resume";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/70 pb-16 pt-8 sm:pb-24 sm:pt-12"
    >
      {/* Obsidian glow + architectural grid + Layer 3 lazy-loaded 3D particles */}
      <div className="editorial-glow subtle-grid pointer-events-none absolute inset-0" />
      <HeroSceneWrapper />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top telemetry row matching reference site */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#e07a47]"
            />
            <span>Data. Analytics. Strategy.</span>
          </div>
          <span>Based in India · Thinking in Systems</span>
        </div>

        {/* Side discipline markers + Center Stippled Particle Portrait */}
        <div className="relative mt-4 flex flex-col items-center">
          <div className="pointer-events-none absolute left-0 top-14 hidden flex-col gap-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted lg:flex">
            <span className="text-accent">01 / Presence</span>
            <div className="flex flex-col gap-1.5 border-l border-border pl-3">
              <span className="text-base leading-none text-accent">+</span>
              <span>Power BI &amp; DAX</span>
              <span>SQL &amp; Python</span>
              <span>Financial Rigor</span>
            </div>
          </div>

          {/* Centerpiece halftone portrait that dissolves into particles on scroll */}
          <div className="relative w-full">
            <ParticlePortrait
              src={RESUME.portraitSrc}
              alt={RESUME.portraitAlt}
            />

            {/* Overlapping editorial display title matching Sarthak Sharma reference */}
            <div className="relative z-20 -mt-24 text-center sm:-mt-28">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.34em] text-muted/90 sm:text-[11px]">
                A Data-Driven Perspective on Decisions
              </p>

              <h1 className="font-serif text-[clamp(3.35rem,9vw,6.8rem)] font-normal leading-[0.95] tracking-tight text-text">
                Amit <span className="italic">Dwivedi</span>
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-center text-base leading-relaxed text-muted sm:text-lg">
            I turn raw data into business insights, build executive Power BI
            dashboards, and automate workflows.
          </p>

          {/* Reference-style centered CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <ButtonLink href="/#work" variant="primary">
              Explore my work
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        {/* Bottom hero telemetry */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span>Scroll to discover ↓</span>
          <span>Analysing &amp; Accounting Since 2023</span>
          <span>{RESUME.availability}</span>
        </div>

        {/* Quantifiable Impact Strip (Layer 1 Float + Layer 2 ParallaxCard) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESUME.impactMetrics.map((metric, idx) => (
            <Float key={metric.label} delayed={idx % 2 === 1}>
              <ParallaxCard tiltMax={4}>
                <div className="h-full rounded-card border border-border bg-surface/90 p-5 shadow-float transition-colors duration-200 hover:border-white/25">
                  <p className="font-serif text-4xl font-normal text-text">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-xs text-muted">{metric.context}</p>
                </div>
              </ParallaxCard>
            </Float>
          ))}
        </div>
      </div>
    </section>
  );
}
