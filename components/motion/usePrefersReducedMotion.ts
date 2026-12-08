"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the user's OS/browser reduced-motion preference so interactive
 * spring physics and 3D scenes degrade cleanly to static layouts.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

