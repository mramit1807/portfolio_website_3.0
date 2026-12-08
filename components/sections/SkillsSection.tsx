"use client";

import { useState } from "react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { RESUME } from "@/data/resume";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...RESUME.skills.map((group) => group.category)];
  const visibleGroups =
    selectedCategory === "All"
      ? RESUME.skills
      : RESUME.skills.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-border/70 py-20 sm:py-24"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              04 / Capabilities · Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text"
            >
              Tools built for{" "}
              <span className="font-serif font-normal italic text-text">
                clarity &amp; scale.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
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
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => (
            <ParallaxCard key={group.category} tiltMax={4}>
              <div className="h-full rounded-card border border-border bg-surface/85 p-6 shadow-float">
                <h3 className="font-display text-lg font-semibold text-text">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-muted">{group.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </ParallaxCard>
          ))}
        </div>
      </div>
    </section>
  );
}

