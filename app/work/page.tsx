import type { Metadata } from "next";
import { WorkCatalog } from "@/components/sections/WorkCatalog";
import { RESUME } from "@/data/resume";

export const metadata: Metadata = {
  title: `Work — ${RESUME.name}`,
  description:
    "Full archive of Data & Business Analytics projects by Amit Dwivedi across Power BI, SQL, Python, Advanced Excel, and Business Analysis.",
};

export default function WorkPage() {
  return <WorkCatalog />;
}

