import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CASE_STUDIES_DIR = path.join(process.cwd(), "content", "case-studies");

export interface CaseStudyMeta {
  slug: string;
  title: string;
  subtitle: string;
  organization: string;
  timeframe: string;
  stack: string[];
  metrics: string[];
  summary: string;
}

export interface CaseStudy extends CaseStudyMeta {
  content: string;
}

export function getAllCaseStudySlugs(): string[] {
  if (!fs.existsSync(CASE_STUDIES_DIR)) return [];
  return fs
    .readdirSync(CASE_STUDIES_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
  const fullPath = path.join(CASE_STUDIES_DIR, `${safeSlug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug: safeSlug,
    title: String(data.title ?? safeSlug),
    subtitle: String(data.subtitle ?? ""),
    organization: String(data.organization ?? ""),
    timeframe: String(data.timeframe ?? ""),
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    metrics: Array.isArray(data.metrics) ? data.metrics.map(String) : [],
    summary: String(data.summary ?? ""),
    content,
  };
}

export function getAllCaseStudies(): CaseStudyMeta[] {
  return getAllCaseStudySlugs()
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((study): study is CaseStudy => study !== null)
    .map((study) => ({
      slug: study.slug,
      title: study.title,
      subtitle: study.subtitle,
      organization: study.organization,
      timeframe: study.timeframe,
      stack: study.stack,
      metrics: study.metrics,
      summary: study.summary,
    }));
}

