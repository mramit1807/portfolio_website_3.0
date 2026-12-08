import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition duration-200 ease-settle";

  const variants = {
    primary:
      "border border-white/25 bg-white/[0.05] text-text hover:border-white/50 hover:bg-white/10 shadow-float",
    secondary:
      "border border-border bg-surface text-text hover:border-white/35 hover:bg-surface-elevated",
    ghost:
      "rounded-none border-b border-white/25 px-1 py-1.5 text-muted hover:border-text hover:text-text",
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${variants[variant]} ${className}`.trim()}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
