import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3 } from "lucide-react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { RESUME } from "@/data/resume";

export function WorkSection() {
  const featured = RESUME.projects.filter((p) => p.featured);

  return (
    <section
      id="work"
      className="border-b border-border/70 py-20 sm:py-24"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              02 / Selected Work
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text"
            >
              Proof in{" "}
              <span className="font-serif font-normal italic text-text">
                numbers &amp; models.
              </span>
            </h2>
          </div>

          <ButtonLink href="/work" variant="secondary">
            View All {RESUME.projects.length} Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ParallaxCard key={project.slug} tiltMax={5} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-card border border-border bg-surface/90 p-6 shadow-float transition duration-200 ease-settle hover:border-white/30 hover:shadow-float-hover">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      0{index + 1} · {project.organization}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-text group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <Badge key={metric} variant="accent">
                        {metric}
                      </Badge>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-xs leading-relaxed text-muted">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium text-muted"
                      >
                        #{tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-text hover:text-accent"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </ParallaxCard>
          ))}
        </div>
      </div>
    </section>
  );
}
