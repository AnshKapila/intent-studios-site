"use client";

import { useEffect, useState } from "react";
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
 * Continuous left-to-right moving visual slideshow gallery (pauses cleanly on hover):
 * - Zero top-left category pills on images (clean, uninterrupted visual craft)
 * - Scarlet-style 1.07x smooth hover zoom + vertical caption swap
 * - Click any slide to inspect full-screen in the Lightbox (Esc / Left / Right keyboard support)
 */
export function ServiceVisualGallery({
  serviceName,
  intro,
  items,
  layout,
}: ServiceVisualGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;
  const loopItems = [...items, ...items];

  const cardSizeClass =
    layout === "brand" || layout === "content"
      ? "w-[300px] sm:w-[360px] lg:w-[400px] aspect-[4/3]"
      : "w-[320px] sm:w-[420px] lg:w-[480px] aspect-[16/10]";

  return (
    <section
      aria-labelledby="service-gallery-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container mb-10">
        <div className="space-y-4 max-w-2xl">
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
      </div>

      {/* Continuous Left-to-Right Moving Slideshow (pauses on hover) */}
      <div
        className="group/slideshow relative w-full overflow-x-clip"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
        }}
      >
        <div
          className="flex w-max gap-4 py-2 will-change-transform animate-marquee-right group-hover/slideshow:[animation-play-state:paused]"
          style={{ animationDuration: "46s" }}
        >
          {loopItems.map((item, loopIdx) => {
            const realIndex = loopIdx % items.length;
            return (
              <button
                key={`${item.id}-${loopIdx}`}
                type="button"
                onClick={() => setLightboxIndex(realIndex)}
                className={cn(
                  "group relative block shrink-0 cursor-pointer overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817] text-left focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  cardSizeClass
                )}
              >
                <img
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes="(max-width: 767px) 320px, 480px"
                  width={item.photo.width}
                  height={item.photo.height}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.objectPosition || "50% 50%" }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />

                {/* Restrained bottom-up scrim so image stays clean and visible */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(17,17,17,0.8) 0%, rgba(17,17,17,0.22) 34%, rgba(17,17,17,0) 60%)",
                  }}
                />

                {/* Bottom-left title + vertical caption -> Inspect swap (no top-left category pill) */}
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
              </button>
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
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="tabular-nums text-[12px] font-medium text-[#FFD1C2]">
                    {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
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

              <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] text-[#A3A09A]">{activeItem.caption}</p>

                {items.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + items.length) % items.length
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
                        setLightboxIndex((lightboxIndex + 1) % items.length)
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
