"use client";

import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface FloatProps {
  children: ReactNode;
  className?: string;
  delayed?: boolean;
}

/**
 * Layer 1 Antigravity effect: lightweight CSS transform drift that respects
 * prefers-reduced-motion both in CSS and JS.
 */
export function Float({ children, className = "", delayed = false }: FloatProps) {
  const reduced = usePrefersReducedMotion();
  const driftClass = reduced ? "" : delayed ? "float-delayed" : "float";

  return <div className={`${driftClass} ${className}`.trim()}>{children}</div>;
}

