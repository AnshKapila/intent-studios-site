"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface HeroAmbientBackgroundProps {
  /** Ref to the parent hero <section> so pointer tracking spans the entire hero seamlessly */
  containerRef: React.RefObject<HTMLElement | null>;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  warm: boolean;
}

/**
 * ClipCut-inspired 4-layer Hero Background adapted strictly to Intent Studios' bright theme
 * (with full dark-mode parity) + cursor-reactive hover microanimation:
 *
 * 1. Vertical fluted / ribbed architectural glass columns (masked softly at outer edges & bottom)
 * 2. Top-left stepped concentric-ring warm orange lens orb (#F24E1E -> #FFD1C2)
 * 3. Center diffuse peach/amber ambient wash illuminating the fluted columns
 * 4. Upper-band (420px) drifting micro-motes canvas
 * + Hover Microanimation: smooth spring cursor parallax on the concentric rings, fluted-rib
 *   specular spotlight tracking the pointer, and subtle particle proximity response.
 */
export function HeroAmbientBackground({
  containerRef,
}: HeroAmbientBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerPxRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  // Normalized cursor coordinates (-0.5 -> +0.5) for silky spring parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 85, damping: 22, mass: 0.5 });
  const smoothNormY = useSpring(normY, { stiffness: 85, damping: 22, mass: 0.5 });

  // Pixel cursor coordinates for the fluted-rib specular spotlight
  const spotX = useMotionValue(-400);
  const spotY = useMotionValue(-400);
  const smoothSpotX = useSpring(spotX, { stiffness: 160, damping: 28, mass: 0.35 });
  const smoothSpotY = useSpring(spotY, { stiffness: 160, damping: 28, mass: 0.35 });
  const spotOpacity = useMotionValue(0);
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 120, damping: 24 });

  // Concentric orb parallax & subtle scale breathing on hover
  const orbX = useTransform(smoothNormX, [-0.5, 0.5], [-22, 22]);
  const orbY = useTransform(smoothNormY, [-0.5, 0.5], [-16, 16]);
  const innerRingX = useTransform(smoothNormX, [-0.5, 0.5], [-34, 34]);
  const innerRingY = useTransform(smoothNormY, [-0.5, 0.5], [-24, 24]);

  // Center wash parallax
  const washX = useTransform(smoothNormX, [-0.5, 0.5], [-28, 28]);
  const washY = useTransform(smoothNormY, [-0.5, 0.5], [-18, 18]);

  // Listen to pointer movement on the parent hero <section>
  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      normX.set(localX / rect.width - 0.5);
      normY.set(localY / rect.height - 0.5);
      spotX.set(localX);
      spotY.set(localY);
      spotOpacity.set(1);

      pointerPxRef.current = { x: localX, y: localY, active: true };
    };

    const handleLeave = () => {
      normX.set(0);
      normY.set(0);
      spotOpacity.set(0);
      pointerPxRef.current.active = false;
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef, normX, normY, spotX, spotY, spotOpacity, prefersReducedMotion]);

  // Layer 4: Lightweight upper-band (420px) drifting micro-motes canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    const height = 420;
    let motes: Mote[] = [];

    const seedMotes = (w: number) => {
      const count = Math.min(44, Math.max(20, Math.floor(w / 32)));
      motes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 97.3) % 100) * 0.01 * w,
        y: ((i * 53.7) % 100) * 0.01 * height,
        vx: (Math.sin(i * 1.7) * 0.14),
        vy: -0.08 - (i % 4) * 0.035,
        r: i % 5 === 0 ? 1.9 : 1.25,
        alpha: 0.16 + (i % 5) * 0.055,
        warm: i % 2 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedMotes(width);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const ptr = pointerPxRef.current;

      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;

          // Subtle cursor hover proximity deflection
          if (ptr.active && ptr.y <= height + 60) {
            const dx = m.x - ptr.x;
            const dy = m.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 15000) {
              const force = (1 - distSq / 15000) * 0.45;
              const dist = Math.sqrt(distSq);
              m.x += (dx / dist) * force;
              m.y += (dy / dist) * force;
            }
          }

          if (m.y < -6) m.y = height + 6;
          if (m.x < -6) m.x = width + 6;
          if (m.x > width + 6) m.x = -6;
        }

        // Boost opacity subtly near pointer
        let alpha = m.alpha;
        if (ptr.active) {
          const dx = m.x - ptr.x;
          const dy = m.y - ptr.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            alpha = Math.min(0.75, alpha + (1 - dist / 180) * 0.35);
          }
        }

        // Fade smoothly near bottom edge of the 420px band
        const edgeFade = Math.min(1, Math.max(0, (height - m.y) / 90));
        const finalAlpha = alpha * edgeFade;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = m.warm
            ? `rgba(255, 209, 194, ${finalAlpha})`
            : `rgba(255, 255, 255, ${finalAlpha * 0.9})`;
        } else {
          ctx.fillStyle = m.warm
            ? `rgba(242, 78, 30, ${finalAlpha * 1.15})`
            : `rgba(17, 17, 17, ${finalAlpha * 0.65})`;
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* LAYER 1: Vertical Fluted / Ribbed Architectural Glass Columns (Bright Theme + Dark Parity) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(17,17,17,0.036) 0px, rgba(17,17,17,0.006) 18px, rgba(255,255,255,0.65) 36px, rgba(242,78,30,0.018) 54px, rgba(17,17,17,0.036) 72px)",
          maskImage:
            "radial-gradient(92% 78% at 50% 24%, #000 0%, rgba(0,0,0,0.58) 54%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(92% 78% at 50% 24%, #000 0%, rgba(0,0,0,0.58) 54%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.008) 18px, rgba(0,0,0,0.28) 36px, rgba(242,78,30,0.028) 54px, rgba(255,255,255,0.04) 72px)",
          maskImage:
            "radial-gradient(92% 78% at 50% 24%, #000 0%, rgba(0,0,0,0.55) 54%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(92% 78% at 50% 24%, #000 0%, rgba(0,0,0,0.55) 54%, transparent 100%)",
        }}
      />

      {/* LAYER 2: Top-Left Stepped Concentric-Ring Warm Orange Lens Orb (Cursor Parallax) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: orbX, y: orbY }}
        className="absolute -top-[210px] -left-[220px] h-[680px] w-[680px] sm:-top-[240px] sm:-left-[200px] sm:h-[820px] sm:w-[820px] will-change-transform"
      >
        {/* Outer stepped concentric halo */}
        <div
          className="absolute inset-0 rounded-full opacity-90 dark:opacity-55"
          style={{
            background:
              "radial-gradient(circle at 46% 46%, rgba(242, 78, 30, 0.34) 0%, rgba(242, 78, 30, 0.22) 26%, rgba(255, 138, 91, 0.16) 44%, rgba(255, 209, 194, 0.18) 62%, rgba(255, 255, 255, 0) 76%)",
          }}
        />
        {/* Crisp stepped architectural lens rings (ClipCut signature arcs adapted to bright theme) */}
        <svg
          viewBox="0 0 820 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="intentOrbRingFill" cx="42%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#F24E1E" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#FF8A5B" stopOpacity="0.16" />
              <stop offset="78%" stopColor="#FFD1C2" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="380" cy="380" r="365" fill="url(#intentOrbRingFill)" />
          <circle
            cx="380"
            cy="380"
            r="340"
            stroke="#F24E1E"
            strokeOpacity="0.11"
            strokeWidth="1.5"
          />
          <circle
            cx="380"
            cy="380"
            r="275"
            fill="#F24E1E"
            fillOpacity="0.065"
            stroke="#F24E1E"
            strokeOpacity="0.14"
            strokeWidth="1.25"
          />
          <circle
            cx="380"
            cy="380"
            r="210"
            fill="#F24E1E"
            fillOpacity="0.075"
            stroke="#F24E1E"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <circle
            cx="380"
            cy="380"
            r="142"
            fill="#F24E1E"
            fillOpacity="0.09"
          />
        </svg>

        {/* Inner offset parallax ring for subtle 3D lens depth on hover */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: innerRingX, y: innerRingY }
          }
          className="absolute top-[18%] left-[18%] h-[54%] w-[54%] rounded-full border border-[#F24E1E]/18 bg-[#F24E1E]/[0.06] blur-[2px] will-change-transform"
        />
      </motion.div>

      {/* LAYER 3: Center Diffuse Peach / Warm Amber Ambient Wash (Double-Softened + Parallax) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: washX, y: washY }}
        className="absolute top-[12%] left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full blur-[72px] opacity-85 dark:opacity-35 will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(55% 50% at 50% 45%, rgba(255, 209, 194, 0.65) 0%, rgba(242, 78, 30, 0.14) 48%, rgba(255, 255, 255, 0) 100%)",
          }}
        />
      </motion.div>

      {/* HOVER MICROANIMATION: Cursor-Tracked Specular Spotlight Illuminating the Fluted Glass Ribs */}
      {!prefersReducedMotion && (
        <motion.div
          style={{
            x: smoothSpotX,
            y: smoothSpotY,
            opacity: smoothSpotOpacity,
          }}
          className="absolute top-0 left-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        >
          <div
            className="h-full w-full rounded-full dark:hidden"
            style={{
              background:
                "radial-gradient(circle, rgba(242, 78, 30, 0.14) 0%, rgba(255, 209, 194, 0.22) 34%, rgba(255, 255, 255, 0) 70%)",
            }}
          />
          <div
            className="hidden h-full w-full rounded-full dark:block"
            style={{
              background:
                "radial-gradient(circle, rgba(242, 78, 30, 0.22) 0%, rgba(255, 209, 194, 0.1) 36%, rgba(17, 17, 17, 0) 70%)",
            }}
          />
        </motion.div>
      )}

      {/* LAYER 4: Upper-Band (420px) Drifting Micro-Motes Canvas */}
      <div className="absolute inset-x-0 top-0 h-[420px]">
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
        />
      </div>

      {/* Bottom Seamless Fade to Clean Page Canvas */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/75 to-transparent dark:from-[#111111] dark:via-[#111111]/75"
      />
    </div>
  );
}
