import type { Metadata } from "next";
import { CertificateGallery } from "@/components/sections/CertificateGallery";
import { RESUME } from "@/data/resume";

export const metadata: Metadata = {
  title: `Certificates — ${RESUME.name}`,
  description:
    "Verified certifications in Business Analytics, Google AI, IBM Data Analytics, Tata Forage GenAI Simulation, Cisco Data Analytics, Google Analytics, and IIT Roorkee Python.",
};

export default function CertificatePage() {
  return <CertificateGallery />;
}

