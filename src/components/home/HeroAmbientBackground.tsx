"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HeroAmbientBackgroundProps {
  /** Ref to the parent hero <section> so pointer movement tracks across all window panels */
  containerRef: React.RefObject<HTMLElement | null>;
}

const PANEL_COUNT = 16;

/**
 * Architectural Window-Panel Hero Background with Organic Orange Sunlight Glow:
 * - Zero geometric circles.
 * - Full-width vertical frosted glass window panels spanning the hero & flowing seamlessly
 *   into the transparent top navbar.
 * - Warm organic orange sunlight (#F24E1E -> #FF9366 -> #FFD1C2) shines softly from behind
 *   the window panels; hovering/moving across the hero shifts the sunlight angle and illuminates
 *   the active window panel + neighboring glass panes with realistic directional light refraction.
 */
export function HeroAmbientBackground({
  containerRef,
}: HeroAmbientBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);
  const [pointerYRatio, setPointerYRatio] = useState(0.28);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xRatio = Math.min(0.999, Math.max(0, (e.clientX - rect.left) / rect.width));
      const yRatio = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      setHoveredPanel(xRatio * PANEL_COUNT);
      setPointerYRatio(yRatio);
    };

    const handleLeave = () => {
      setHoveredPanel(null);
      setPointerYRatio(0.28);
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef, prefersReducedMotion]);

  // Ambient default sunlight center gently rests near top-left/upper-center when not hovering
  const sunCenterIndex = hoveredPanel !== null ? hoveredPanel : 4.2;
  const sunTopPercent = Math.round(14 + pointerYRatio * 34);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Back Layer: Soft Organic Ambient Sunlight Wash Behind the Window Panels */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                left: `${(sunCenterIndex / PANEL_COUNT) * 100}%`,
                top: `${sunTopPercent}%`,
              }
        }
        transition={{ type: "spring", stiffness: 65, damping: 24, mass: 0.8 }}
        className="absolute h-[560px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[96px] opacity-80 dark:opacity-35 will-change-transform"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(242, 78, 30, 0.24) 0%, rgba(255, 168, 126, 0.22) 42%, rgba(255, 209, 194, 0.14) 68%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      {/* Main Architectural Window-Panel Strips (16 vertical glass panes catching orange sunlight) */}
      <div
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${PANEL_COUNT}, minmax(0, 1fr))`,
          maskImage:
            "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.92) 52%, rgba(0,0,0,0.35) 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.92) 52%, rgba(0,0,0,0.35) 78%, transparent 100%)",
        }}
      >
        {Array.from({ length: PANEL_COUNT }).map((_, i) => {
          // Gaussian falloff from active sunlight center so neighboring panels catch warm refracted light
          const dist = Math.abs(i + 0.5 - sunCenterIndex);
          const intensity = Math.exp(-(dist * dist) / (hoveredPanel !== null ? 4.2 : 8.5));
          const isHoverActive = hoveredPanel !== null;
          const glowOpacity = isHoverActive
            ? 0.08 + intensity * 0.56
            : 0.04 + intensity * 0.24;

          return (
            <div
              key={i}
              className="relative h-full border-r border-[#111111]/[0.045] dark:border-white/[0.05] last:border-r-0"
            >
              {/* Frosted glass vertical louver shading (simulates real window pane depth) */}
              <div
                className="absolute inset-0 dark:hidden"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.65) 0%, rgba(247,244,241,0.18) 38%, rgba(17,17,17,0.025) 100%)",
                }}
              />
              <div
                className="absolute inset-0 hidden dark:block"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.01) 45%, rgba(0,0,0,0.22) 100%)",
                }}
              />

              {/* Warm Orange Sunlight Streaming Through This Window Panel */}
              <div
                className="absolute inset-0 transition-opacity duration-500 ease-out"
                style={{
                  opacity: glowOpacity,
                  background: `linear-gradient(180deg, rgba(242, 78, 30, 0.34) 0%, rgba(255, 138, 91, 0.28) ${Math.max(
                    18,
                    sunTopPercent
                  )}%, rgba(255, 209, 194, 0.16) 62%, rgba(255, 255, 255, 0) 92%)`,
                }}
              />

              {/* Crisp Sunlit Glass Edge Highlight on the Illuminated Panes */}
              <div
                className="absolute inset-y-0 left-0 w-[1.5px] transition-opacity duration-500 ease-out"
                style={{
                  opacity: isHoverActive ? intensity * 0.72 : intensity * 0.3,
                  background: `linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(242,78,30,0.55) ${Math.max(
                    20,
                    sunTopPercent
                  )}%, rgba(255,209,194,0) 85%)`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Bottom Seamless Dissolve into Clean Page Surface */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#111111] dark:via-[#111111]/80" />
    </div>
  );
}
