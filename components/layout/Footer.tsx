import Link from "next/link";
import { RESUME } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-text">
            {RESUME.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {RESUME.headlineRole} · {RESUME.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-muted">
          <Link href="/" className="hover:text-text">
            Home
          </Link>
          <Link href="/work" className="hover:text-text">
            Work
          </Link>
          <Link href="/about" className="hover:text-text">
            About
          </Link>
          <Link href="/certificate" className="hover:text-text">
            Certificates
          </Link>
          <Link href="/#skills" className="hover:text-text">
            Skills
          </Link>
          <a
            href={RESUME.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={RESUME.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={`mailto:${RESUME.contact.email}`}
            className="hover:text-accent"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

