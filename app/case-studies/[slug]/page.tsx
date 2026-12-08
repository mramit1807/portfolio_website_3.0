import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { CaseStudyBody } from "@/components/case-studies/CaseStudyBody";
import { Badge } from "@/components/ui/Badge";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/lib/case-studies";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${study.title} — Amit Dwivedi`,
    description: study.summary,
  };
}

export default function CaseStudyPage({ params }: PageProps) {
  const { slug } = params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Selected Work
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {study.organization} · {study.timeframe}
        </p>
        <h1 className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text">
          {study.title}
        </h1>
        <p className="mt-3 text-lg text-muted">{study.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.metrics.map((metric) => (
            <Badge key={metric} variant="accent">
              {metric}
            </Badge>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </header>

      <div className="mt-8">
        <CaseStudyBody content={study.content} />
      </div>
    </article>
  );
}
