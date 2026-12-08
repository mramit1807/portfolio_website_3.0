"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

const DynamicHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function StaticFallbackBackdrop() {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      className="h-full w-full opacity-30"
      aria-hidden="true"
    >
      <circle
        cx="460"
        cy="170"
        r="115"
        stroke="#e07a47"
        strokeOpacity="0.22"
        strokeDasharray="6 8"
      />
      <circle cx="130" cy="260" r="46" stroke="#f2efe9" strokeOpacity="0.12" />
    </svg>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroSceneWrapper() {
  const reducedMotion = usePrefersReducedMotion();
  const [hydratedAfterPaint, setHydratedAfterPaint] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") || canvas.getContext("webgl");
        setWebglReady(Boolean(gl));
      } catch {
        setWebglReady(false);
      }
      setHydratedAfterPaint(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const fallback = <StaticFallbackBackdrop />;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {reducedMotion || !webglReady || !hydratedAfterPaint ? (
        fallback
      ) : (
        <SceneErrorBoundary fallback={fallback}>
          <div className="h-full w-full opacity-75">
            <DynamicHeroScene />
          </div>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
