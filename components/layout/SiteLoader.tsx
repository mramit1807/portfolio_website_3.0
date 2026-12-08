"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { RESUME } from "@/data/resume";

/**
 * Full-screen obsidian preloader matching the site's #050505 / #f2efe9 / #e07a47
 * editorial palette. Reveals the site smoothly once initial assets are ready.
 */
export function SiteLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(() => setHidden(true), 180);
      return () => window.clearTimeout(t);
    }

    let frame = 0;
    const start = performance.now();
    const minDuration = 750;
    let docReady = document.readyState === "complete";

    const onLoad = () => {
      docReady = true;
    };
    window.addEventListener("load", onLoad, { once: true });

    const tick = (now: number) => {
      const elapsed = now - start;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const target = docReady ? Math.round(timeRatio * 100) : Math.min(88, Math.round(timeRatio * 88));

      setProgress((prev) => (target > prev ? target : prev));

      if (docReady && elapsed >= minDuration) {
        setProgress(100);
        setExiting(true);
        window.setTimeout(() => setHidden(true), 450);
        return;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    // Safety ceiling so the loader never blocks content longer than 1.8s
    const ceiling = window.setTimeout(() => {
      docReady = true;
    }, 1500);

    return () => {
      window.removeEventListener("load", onLoad);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(ceiling);
    };
  }, [reducedMotion]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] px-6 py-8 transition-all duration-500 ease-settle sm:px-10 ${
        exiting ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_10px_#e07a47]"
          />
          <span>Initializing Portfolio</span>
        </div>
        <span>{String(progress).padStart(2, "0")}%</span>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-accent">
          Data · Analytics · Strategy
        </p>
        <p className="mt-3 font-serif text-5xl tracking-tight text-text sm:text-6xl">
          {RESUME.name.split(" ")[0]}{" "}
          <span className="italic">{RESUME.name.split(" ")[1]}</span>
        </p>

        {/* Hairline progress rail */}
        <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent via-text to-text transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        <span>{RESUME.headlineRole}</span>
        <span>India</span>
      </div>
    </div>
  );
}

