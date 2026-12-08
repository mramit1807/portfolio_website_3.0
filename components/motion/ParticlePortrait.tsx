"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface Particle {
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

interface ParticlePortraitProps {
  src: string;
  alt: string;
}

/**
 * Renders the pixel-accurate cutout portrait in editorial monochrome with
 * natural edge-detected warm copper-amber rim lighting on a #050505 void.
 * Stays razor-sharp on initial load and blurs + disperses into particles on scroll.
 */
export function ParticlePortrait({ src, alt }: ParticlePortraitProps) {
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const [styledDataUrl, setStyledDataUrl] = useState<string>("");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const particleCanvas = particleCanvasRef.current;
    if (!particleCanvas) return;
    const pCtx = particleCanvas.getContext("2d");
    if (!pCtx) return;

    let animId = 0;
    let disposed = false;

    const width = 460;
    const height = 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = width * dpr;
    particleCanvas.height = height * dpr;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (disposed) return;

      const hiCanvas = document.createElement("canvas");
      hiCanvas.width = width * 2;
      hiCanvas.height = height * 2;
      const hiCtx = hiCanvas.getContext("2d");
      if (!hiCtx) return;

      const hw = hiCanvas.width;
      const hh = hiCanvas.height;

      // Preserve aspect ratio cleanly centered with head in upper half
      const scale = Math.min(hw / img.naturalWidth, hh / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dxOffset = (hw - dw) / 2;
      const dyOffset = hh * 0.04;
      hiCtx.drawImage(img, dxOffset, dyOffset, dw, dh);

      const hiFrame = hiCtx.getImageData(0, 0, hw, hh);
      const data = hiFrame.data;
      const origAlpha = new Uint8Array(hw * hh);
      for (let i = 0; i < hw * hh; i++) {
        origAlpha[i] = data[i * 4 + 3] ?? 0;
      }

      for (let py = 0; py < hh; py++) {
        const ny = py / hh;
        // Smooth vertical fade at the bottom so the blazer melts behind the serif title
        const bottomFade =
          ny > 0.68 ? Math.max(0, 1 - (ny - 0.68) / 0.25) : 1;

        for (let px = 0; px < hw; px++) {
          const idx = (py * hw + px) * 4;
          const aNorm = (origAlpha[py * hw + px] ?? 0) / 255;
          if (aNorm <= 0.01) {
            data[idx + 3] = 0;
            continue;
          }

          const r = data[idx] ?? 0;
          const g = data[idx + 1] ?? 0;
          const b = data[idx + 2] ?? 0;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Edge-aware warm copper-amber rim light along the right contour of hair/shoulder
          const sampleRight =
            px + 10 < hw ? (origAlpha[py * hw + (px + 10)] ?? 0) / 255 : 0;
          const rightEdge = Math.max(0, aNorm - sampleRight);
          const rimStrength =
            px > hw * 0.5 ? Math.min(1, rightEdge * 1.4) : 0;

          const lifted = Math.pow(Math.min(1, lum * 1.06), 0.94);
          const shirtDamp =
            ny > 0.54 && Math.abs(px / hw - 0.5) < 0.13 ? 0.85 : 1;
          const mono = Math.round(Math.min(255, lifted * shirtDamp * 255));

          data[idx] = Math.round(
            mono * (1 - rimStrength * 0.45) + 235 * rimStrength * 0.45
          );
          data[idx + 1] = Math.round(
            mono * (1 - rimStrength * 0.45) + 130 * rimStrength * 0.35
          );
          data[idx + 2] = Math.round(
            mono * (1 - rimStrength * 0.45) + 72 * rimStrength * 0.2
          );
          data[idx + 3] = Math.round(aNorm * bottomFade * 255);
        }
      }

      hiCtx.putImageData(hiFrame, 0, 0);
      setStyledDataUrl(hiCanvas.toDataURL("image/png"));

      // Sample particle cloud from the neural cutout for scroll dispersion
      const particles: Particle[] = [];
      const step = 4;
      const cx = width * 0.5;
      const cy = height * 0.44;

      for (let y = 10; y < height - 10; y += step) {
        for (let x = 16; x < width - 16; x += step) {
          const sxp = Math.min(hw - 1, x * 2);
          const syp = Math.min(hh - 1, y * 2);
          const idx = (syp * hw + sxp) * 4;
          const a = (data[idx + 3] ?? 0) / 255;
          if (a < 0.15) continue;

          const r = data[idx] ?? 0;
          const g = data[idx + 1] ?? 0;
          const b = data[idx + 2] ?? 0;
          const brightness = (r + g + b) / (3 * 255);
          if (brightness < 0.08) continue;

          const dx = x - cx;
          const dy = y - cy;
          const angle = Math.atan2(dy, dx) + Math.sin(x * 0.06 + y * 0.05) * 0.65;
          const speed = 75 + ((x * 41 + y * 23) % 185);

          particles.push({
            ox: x,
            oy: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 22,
            radius: Math.max(0.7, Math.min(1.65, 0.55 + brightness * 1.1)),
            color: `rgb(${r}, ${g}, ${b})`,
            alpha: Math.min(0.95, (0.25 + brightness * 0.72) * a),
          });
        }
      }

      let currentScatter = 0;

      const render = () => {
        if (disposed) return;

        const rawScroll = reducedMotion ? 0 : Math.max(0, window.scrollY);
        const targetScatter = reducedMotion
          ? 0
          : Math.min(1.25, rawScroll / 340);
        currentScatter += (targetScatter - currentScatter) * 0.16;

        const blurPx =
          currentScatter < 0.015 ? 0 : Math.min(12, currentScatter * 16);
        const sharpOpacity = Math.max(0, 1 - currentScatter * 2.1);
        const particleOpacity =
          currentScatter < 0.015
            ? 0
            : Math.min(1, currentScatter * 2.6) *
              Math.max(0.1, 1 - Math.max(0, currentScatter - 0.45) * 0.9);

        if (portraitImgRef.current) {
          portraitImgRef.current.style.opacity = String(sharpOpacity);
          portraitImgRef.current.style.filter =
            blurPx > 0 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        }

        pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pCtx.clearRect(0, 0, width, height);

        if (particleOpacity > 0.01) {
          const scatterEase = Math.pow(currentScatter, 1.12);
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i]!;
            const px = p.ox + p.vx * scatterEase;
            const py = p.oy + p.vy * scatterEase;

            pCtx.globalAlpha = p.alpha * particleOpacity;
            pCtx.fillStyle = p.color;
            pCtx.beginPath();
            pCtx.arc(px, py, p.radius, 0, Math.PI * 2);
            pCtx.fill();
          }
        }

        animId = window.requestAnimationFrame(render);
      };

      render();
    };

    return () => {
      disposed = true;
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [src, reducedMotion]);

  return (
    <div className="relative mx-auto flex h-[360px] w-[340px] items-center justify-center sm:h-[440px] sm:w-[420px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_58%_38%,rgba(224,122,71,0.13),transparent_58%)]"
      />

      {/* Crisp high-resolution portrait on load; blurs & dissolves only when scrolling */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={portraitImgRef}
        src={styledDataUrl || src}
        alt={alt}
        className={`relative z-10 h-full w-full object-contain ${
          styledDataUrl
            ? ""
            : "grayscale contrast-125 [mask-image:linear-gradient(to_bottom,black_68%,transparent_94%)]"
        }`}
      />

      <canvas
        ref={particleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />
    </div>
  );
}
