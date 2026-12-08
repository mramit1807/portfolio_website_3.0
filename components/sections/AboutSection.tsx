import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { RESUME } from "@/data/resume";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border/70 py-20 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Narrative Column ("More than one lens") */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              03 / About · Get to Know Me
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text"
            >
              Analytics meets{" "}
              <span className="font-serif font-normal italic text-text">
                financial accountability.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-muted">
              {RESUME.aboutStory[0]}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {RESUME.aboutStory[1]}
            </p>

            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Read full About Me page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {/* Monochrome portrait card matching the dark obsidian aesthetic */}
            <div className="mt-7 flex items-center gap-4 rounded-2xl border border-border bg-surface/90 p-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-surface-elevated">
                <Image
                  src="/images/amit-dwivedi.jpg"
                  alt={RESUME.portraitAlt}
                  fill
                  sizes="56px"
                  className="scale-110 object-cover object-[50%_20%] grayscale contrast-125"
                />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-text">
                  Pursuing Online MBA — Data Science &amp; Business Analytics
                </p>
                <p className="text-xs text-muted">
                  Lovely Professional University · B.A. (Hons.) Political
                  Science, University of Delhi
                </p>
              </div>
            </div>
          </div>

          {/* 4-Lens Asymmetric Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {RESUME.lenses.map((lens, idx) => (
              <ParallaxCard key={lens.title} tiltMax={4}>
                <div className="flex h-full flex-col justify-between rounded-card border border-border bg-surface/90 p-6 shadow-float transition-colors duration-200 hover:border-white/25">
                  <div>
                    <span className="font-mono text-xs font-semibold text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-text">
                      {lens.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {lens.description}
                    </p>
                  </div>
                </div>
              </ParallaxCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
