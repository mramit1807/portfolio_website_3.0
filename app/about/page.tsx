import Image from "next/image";
import {
  ArrowRight,
  Award,
  Briefcase,
  Github,
  GraduationCap,
  Linkedin,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import { Float } from "@/components/motion/Float";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { RESUME } from "@/data/resume";

export const metadata: Metadata = {
  title: `About — ${RESUME.name}`,
  description: RESUME.aboutStory[0],
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Top Pill + Editorial Heading matching site obsidian theme */}
      <div className="border-b border-border/70 pb-16">
        <div className="flex flex-col items-center text-center">
          <Badge variant="accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            About Me
          </Badge>

          <h1 className="mt-5 font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-tight text-text">
            Get to Know <span className="italic text-accent">Me</span>
          </h1>
        </div>

        {/* Circular Portrait + LinkedIn/GitHub Pills + 3 Bio Paragraphs */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-center lg:col-span-4">
            <Float>
              <ParallaxCard tiltMax={5}>
                <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-accent/60 bg-[radial-gradient(circle_at_50%_35%,rgba(224,122,71,0.28),rgba(11,11,13,0.95)_75%)] shadow-float">
                  <Image
                    src={RESUME.portraitSrc}
                    alt={RESUME.portraitAlt}
                    fill
                    priority
                    sizes="224px"
                    className="scale-105 object-cover object-top"
                  />
                </div>
              </ParallaxCard>
            </Float>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink
                href={RESUME.contact.linkedin}
                variant="secondary"
                external
              >
                <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                LinkedIn
              </ButtonLink>
              <ButtonLink
                href={RESUME.contact.github}
                variant="secondary"
                external
              >
                <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                GitHub
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {RESUME.aboutStory.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-text/90 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <ButtonLink href="/work" variant="primary">
                Explore All {RESUME.projects.length} Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="ghost">
                Start a conversation
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* Four Lenses */}
      <section className="border-b border-border/70 py-16" aria-labelledby="lenses-heading">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Perspective · More than one lens
        </p>
        <h2
          id="lenses-heading"
          className="mt-3 font-display text-[length:var(--step-3)] font-bold text-text"
        >
          How I turn messy data into{" "}
          <span className="font-serif font-normal italic">actionable clarity.</span>
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESUME.lenses.map((lens, idx) => (
            <ParallaxCard key={lens.title} tiltMax={4}>
              <div className="h-full rounded-card border border-border bg-surface/90 p-6 shadow-float">
                <span className="font-mono text-xs font-semibold text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-text">
                  {lens.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {lens.description}
                </p>
              </div>
            </ParallaxCard>
          ))}
        </div>
      </section>

      {/* Experience, Education & Certifications */}
      <section className="pt-16" aria-labelledby="about-creds-heading">
        <h2 id="about-creds-heading" className="sr-only">
          Background, Education, and Certifications
        </h2>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3>Experience &amp; Entrepreneurial Background</h3>
            </div>
            {RESUME.experience.map((item) => (
              <div
                key={`${item.role}-${item.organization}`}
                className="rounded-card border border-border bg-surface/85 p-5 shadow-float"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-bold text-text">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-accent">
                      {item.organization}
                    </p>
                  </div>
                  <Badge variant="accent">{item.period}</Badge>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
                <GraduationCap
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                <h3>Education</h3>
              </div>
              <div className="space-y-3">
                {RESUME.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-card border border-border bg-surface/85 p-5 shadow-float"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-text">
                        {edu.degree}
                      </h4>
                      <Badge>{edu.period}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3>Certifications</h3>
                </div>
                <ButtonLink href="/certificate" variant="ghost" className="text-xs text-accent">
                  View all {RESUME.certifications.length}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
              <div className="rounded-card border border-border bg-surface/85 p-5 shadow-float">
                <ul className="divide-y divide-border/70">
                  {RESUME.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-display text-sm font-semibold text-text">
                        {cert.title}
                      </span>
                      <span className="text-xs text-muted">
                        {cert.issuer} · {cert.issuedDate}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

