"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ServiceGalleryItem } from "@/data/service-pages";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { INTENT_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ServiceVisualGalleryProps {
  serviceName: string;
  intro: string;
  items: ServiceGalleryItem[];
  layout: "website" | "product" | "brand" | "content";
}

/**
 * Expandable, filterable visual gallery for individual service pages.
 * - Supports any number of images added to src/data/service-pages.ts
 * - Scarlet-style 1.07x smooth hover zoom + vertical caption swap
 * - Click-to-open Fullscreen Lightbox with keyboard navigation (Esc, Left, Right)
 */
export function ServiceVisualGallery({
  serviceName,
  intro,
  items,
  layout,
}: ServiceVisualGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  // Keyboard controls for fullscreen Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  const activeItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  const gridClass =
    layout === "brand" || layout === "content"
      ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      : "grid gap-4 md:grid-cols-2";

  return (
    <section
      aria-labelledby="service-gallery-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-10">
        {/* Header + Category Filter Chips */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4 max-w-xl">
            <SectionEyebrow>Visual gallery</SectionEyebrow>
            <h2
              id="service-gallery-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              Inside our{" "}
              <span className="font-editorial font-normal">
                {serviceName.toLowerCase()}
              </span>{" "}
              craft.
            </h2>
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">{intro}</p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "h-[36px] cursor-pointer rounded-full border px-4 text-[13px] font-medium transition-all duration-150",
                    active
                      ? "border-[#F24E1E] bg-[#F24E1E] text-white"
                      : "border-[#111111]/12 dark:border-white/15 bg-white dark:bg-[#1F1E1C] text-[#52504C] dark:text-[#A3A09A] hover:border-[#111111]/30 dark:hover:border-white/30 hover:text-[#111111] dark:hover:text-white"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Grid — Scarlet-style smooth 1.07x hover zoom + vertical meta swap */}
        <div className={gridClass}>
          {filtered.map((item, idx) => {
            const aspectClass =
              layout === "brand" || layout === "content"
                ? item.aspect === "portrait"
                  ? "aspect-[4/5]"
                  : item.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[4/3]"
                : "aspect-[16/10]";

            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: INTENT_EASE }}
                onClick={() => setLightboxIndex(idx)}
                className={cn(
                  "group relative block w-full cursor-pointer overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817] text-left focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  aspectClass
                )}
              >
                <img
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes={
                    layout === "brand" || layout === "content"
                      ? "(max-width: 767px) 100vw, 33vw"
                      : "(max-width: 767px) 100vw, 48vw"
                  }
                  width={item.photo.width}
                  height={item.photo.height}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.objectPosition || "50% 50%" }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />

                {/* Bottom-up editorial scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(17,17,17,0.82) 0%, rgba(17,17,17,0.28) 36%, rgba(17,17,17,0) 64%)",
                  }}
                />

                {/* Top-left category pill */}
                <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11.5px] font-medium text-white/90 backdrop-blur-md">
                  {item.category}
                </span>

                {/* Bottom-left title + vertical swap -> Inspect visual ↗ */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                  <h3 className="text-[18px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <div className="mt-1 h-[20px] overflow-hidden text-[13px] leading-[20px]">
                    <span className="block truncate text-white/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                      {item.caption}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1 font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                    >
                      Inspect full-screen
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F24E1E]" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: INTENT_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[16px] border border-white/15 bg-[#111111]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="tabular-nums text-[12px] font-medium text-[#FFD1C2]">
                    {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                  <span className="truncate text-[14px] font-medium text-white">
                    {activeItem.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Canvas */}
              <div className="relative flex max-h-[70vh] items-center justify-center bg-[#0A0A0A] p-3 sm:p-5">
                <img
                  src={activeItem.photo.src}
                  srcSet={activeItem.photo.srcSet}
                  sizes="90vw"
                  width={activeItem.photo.width}
                  height={activeItem.photo.height}
                  alt={activeItem.title}
                  className="max-h-[64vh] w-auto rounded-[12px] object-contain"
                />
              </div>

              {/* Caption + Prev/Next Controls */}
              <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <span className="text-[12px] font-medium text-[#F24E1E]">
                    {activeItem.category}
                  </span>
                  <p className="text-[14px] text-[#A3A09A]">{activeItem.caption}</p>
                </div>

                {filtered.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Previous image"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F24E1E] hover:bg-[#F24E1E]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filtered.length)
                      }
                      aria-label="Next image"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F24E1E] hover:bg-[#F24E1E]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
