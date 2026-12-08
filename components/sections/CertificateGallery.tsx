"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, ArrowUpRight, Expand, X } from "lucide-react";
import { ParallaxCard } from "@/components/motion/ParallaxCard";
import { Badge } from "@/components/ui/Badge";
import { RESUME, type CertificationItem } from "@/data/resume";

const CERT_CATEGORIES: Array<"All" | CertificationItem["category"]> = [
  "All",
  "Analytics & BI",
  "AI & GenAI",
  "Python & SQL",
];

export function CertificateGallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificationItem["category"]
  >("All");
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const visible =
    selectedCategory === "All"
      ? RESUME.certifications
      : RESUME.certifications.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="border-b border-border/70 pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Verified Credentials · {RESUME.certifications.length} Certificates
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-tight text-text">
          Professional <span className="italic text-accent">Certificates</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Industry-recognized certifications across Business Analytics, AI &amp;
          GenAI, Python, SQL, and Google Analytics—with direct credential
          verification links and full-resolution previews.
        </p>

        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CERT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "All"
                ? RESUME.certifications.length
                : RESUME.certifications.filter((c) => c.category === category)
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
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert, index) => (
          <ParallaxCard key={cert.id} tiltMax={4} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-card border border-border bg-surface/90 p-5 shadow-float transition duration-200 ease-settle hover:border-white/30 hover:shadow-float-hover">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    0{index + 1} · {cert.issuedDate}
                  </span>
                  <Badge>{cert.category}</Badge>
                </div>

                {/* Clickable Certificate Preview */}
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`View full certificate for ${cert.title}`}
                  className="relative mt-4 block aspect-[16/11] w-full overflow-hidden rounded-xl border border-border/80 bg-white/95 p-2 text-left transition hover:border-accent/60"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} issued by ${cert.issuer}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className={
                      cert.isBadge
                        ? "object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                        : "object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
                    }
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-bg/85 px-2.5 py-1 text-[10px] font-medium text-text backdrop-blur-sm">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    Preview
                  </span>
                </button>

                <h2 className="mt-4 font-display text-lg font-bold leading-snug text-text group-hover:text-white">
                  {cert.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-accent">
                  {cert.issuer}
                </p>

                {cert.credentialId && (
                  <p className="mt-2 font-mono text-[11px] text-muted">
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="text-xs font-medium text-muted hover:text-text"
                >
                  Enlarge
                </button>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-text hover:text-accent"
                  >
                    Verify Credential
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-muted">
                    Verified PDF / Scan
                  </span>
                )}
              </div>
            </article>
          </ParallaxCard>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-card border border-border bg-surface p-5 shadow-float sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-text sm:text-xl">
                  {activeCert.title}
                </h2>
                <p className="mt-0.5 text-xs text-accent">
                  {activeCert.issuer} · {activeCert.issuedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-text hover:border-white/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
              <Image
                src={activeCert.image}
                alt={`${activeCert.title} full preview`}
                fill
                sizes="(max-width: 1024px) 95vw, 896px"
                className="object-contain p-3"
              />
            </div>

            {activeCert.verifyUrl && (
              <div className="mt-4 flex justify-end">
                <a
                  href={activeCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-text px-5 py-2 text-xs font-semibold text-bg hover:opacity-90"
                >
                  Open Official Verification
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

