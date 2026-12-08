"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  FileSpreadsheet,
  FolderGit2,
  Search,
} from "lucide-react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { RESUME, type ProjectCategory } from "@/data/resume";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Power BI",
  "SQL",
  "Python",
  "Excel",
  "Business Analysis",
];

export function WorkCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESUME.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q)) ||
        project.deliverables.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Editorial Header */}
      <div className="border-b border-border/70 pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Portfolio Project Archive · {RESUME.projects.length} Imported Works
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-tight text-text">
          Selected <span className="italic">Work</span> &amp; Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Every project imported from my analytics repository—spanning Power BI
          semantic models, relational SQL queries, Python EDA notebooks, Excel
          P&amp;L workbooks, and B2B SaaS funnel diagnostics.
        </p>

        {/* Filter Controls & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by tool or discipline"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? RESUME.projects.length
                  : RESUME.projects.filter((p) => p.category === category)
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition duration-200 ease-settle ${
                    active
                      ? "border-white/40 bg-text text-bg"
                      : "border-border bg-surface text-muted hover:border-white/30 hover:text-text"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            />
            <label htmlFor="work-search" className="sr-only">
              Search projects
            </label>
            <input
              id="work-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Power BI, SQL, Python..."
              className="w-full rounded-full border border-border bg-surface py-2 pl-10 pr-4 text-xs text-text placeholder:text-muted/70 focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Imported Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 rounded-card border border-border bg-surface/85 p-10 text-center">
          <p className="font-display text-lg font-semibold text-text">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-muted">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ParallaxCard key={project.slug} tiltMax={4} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-card border border-border bg-surface/90 p-6 shadow-float transition duration-200 ease-settle hover:border-white/30 hover:shadow-float-hover">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      0{index + 1} · {project.organization}
                    </span>
                    <Badge>{project.category}</Badge>
                  </div>

                  {project.previewImage && (
                    <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-xl border border-border/80 bg-bg">
                      <Image
                        src={project.previewImage}
                        alt={`${project.title} dashboard preview`}
                        fill
                        sizes="(max-width: 768px) 92vw, 520px"
                        className="object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <h2 className="mt-5 font-display text-2xl font-bold text-text group-hover:text-white">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  {/* Metrics */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <Badge key={metric} variant="accent">
                        {metric}
                      </Badge>
                    ))}
                  </div>

                  {/* Key Findings */}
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

                  {/* Imported Project Files / Deliverables */}
                  <div className="mt-5 rounded-xl border border-border/70 bg-bg/70 p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      <FileSpreadsheet
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      Imported Deliverables
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.deliverables.map((file) => (
                        <span
                          key={file}
                          className="rounded-md border border-border/80 bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text"
                        >
                          {file}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium text-muted"
                      >
                        #{tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-text"
                      >
                        <FolderGit2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Source
                      </a>
                    )}
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-text hover:text-accent"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </ParallaxCard>
          ))}
        </div>
      )}
    </div>
  );
}

