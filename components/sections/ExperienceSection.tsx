import Link from "next/link";
import { ArrowRight, Award, Briefcase, GraduationCap } from "lucide-react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { RESUME } from "@/data/resume";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-border/70 py-20 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            05 / Journey · Credentials
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text"
          >
            Experience, ventures &amp;{" "}
            <span className="font-serif font-normal italic text-text">
              foundations.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Experience + Entrepreneurship Timeline */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3>Professional &amp; Entrepreneurial Experience</h3>
            </div>

            {RESUME.experience.map((item) => (
              <ParallaxCard key={`${item.role}-${item.organization}`} tiltMax={3}>
                <article className="rounded-card border border-border bg-surface/85 p-6 shadow-float">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-xl font-bold text-text">
                        {item.role}
                      </h4>
                      <p className="text-sm font-medium text-accent">
                        {item.organization}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge variant="accent">{item.period}</Badge>
                      <span className="text-[11px] text-muted">{item.type}</span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ParallaxCard>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-text">
                <GraduationCap
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                <h3>Education</h3>
              </div>

              <div className="space-y-4">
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
                    <p className="mt-1.5 text-sm text-muted">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3>Certifications</h3>
                </div>
                <Link
                  href="/certificate"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                >
                  View all {RESUME.certifications.length}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-card border border-border bg-surface/85 p-5 shadow-float">
                <ul className="divide-y divide-border/70">
                  {RESUME.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0"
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
      </div>
    </section>
  );
}

