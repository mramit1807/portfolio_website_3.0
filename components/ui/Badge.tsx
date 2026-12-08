import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const styles =
    variant === "accent"
      ? "border-accent/40 bg-accent-soft text-accent"
      : "border-border bg-surface-elevated/80 text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${styles} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
