"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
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
 * Compact 2-row moving visual gallery (pauses cleanly on hover):
 * - Two tight horizontal rows showing dense visual content in limited vertical space
 * - Smaller card dimensions with ZERO text overlay and ZERO dark scrim on images
 * - Click any image to open the fullscreen Lightbox viewer (Esc / Left / Right keyboard support)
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

  // Split items cleanly across 2 compact rows (preserving exact original index for Lightbox)
  const indexedItems = items.map((item, idx) => ({ item, index: idx }));
  const midpoint = Math.ceil(indexedItems.length / 2);
  const rowOneBase = indexedItems.slice(0, midpoint);
  const rowTwoBase =
    indexedItems.length > 1 ? indexedItems.slice(midpoint) : indexedItems;

  // Repeat enough times for seamless infinite marquee without wide gaps
  const rowOneLoop = [...rowOneBase, ...rowOneBase, ...rowOneBase, ...rowOneBase];
  const rowTwoLoop = [...rowTwoBase, ...rowTwoBase, ...rowTwoBase, ...rowTwoBase];

  const cardSizeClass =
    layout === "brand" || layout === "content"
      ? "w-[190px] sm:w-[220px] lg:w-[248px] aspect-[4/3]"
      : "w-[210px] sm:w-[248px] lg:w-[280px] aspect-[16/10]";

  return (
    <section
      aria-labelledby="service-gallery-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container mb-8">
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

      {/* Compact 2-Row Moving Visual Strip (constrained nicely within viewport, zero text over images) */}
      <div className="mx-auto w-full max-w-[1440px] space-y-3">
        {/* Row 1: Left-to-Right */}
        <div
          className="group/row1 relative w-full overflow-x-clip"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          }}
        >
          <div
            className="flex w-max gap-3 py-1 will-change-transform animate-marquee-right group-hover/row1:[animation-play-state:paused]"
            style={{ animationDuration: "52s" }}
          >
            {rowOneLoop.map(({ item, index }, loopIdx) => (
              <button
                key={`r1-${item.id}-${loopIdx}`}
                data-button-shape="media"
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${item.title} full screen`}
                className={cn(
                  "group relative block shrink-0 cursor-pointer overflow-hidden rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#181817] focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  cardSizeClass
                )}
              >
                <img
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes="(max-width: 767px) 210px, 280px"
                  width={item.photo.width}
                  height={item.photo.height}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.objectPosition || "50% 50%" }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Right-to-Left (Counter-scrolling for dense visual variety) */}
        <div
          className="group/row2 relative w-full overflow-x-clip"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          }}
        >
          <div
            className="flex w-max gap-3 py-1 will-change-transform animate-marquee-left group-hover/row2:[animation-play-state:paused]"
            style={{ animationDuration: "56s" }}
          >
            {rowTwoLoop.map(({ item, index }, loopIdx) => (
              <button
                key={`r2-${item.id}-${loopIdx}`}
                data-button-shape="media"
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${item.title} full screen`}
                className={cn(
                  "group relative block shrink-0 cursor-pointer overflow-hidden rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#181817] focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  cardSizeClass
                )}
              >
                <img
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes="(max-width: 767px) 210px, 280px"
                  width={item.photo.width}
                  height={item.photo.height}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.objectPosition || "50% 50%" }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer Modal */}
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
                <span className="tabular-nums text-[12px] font-medium text-[#FFD1C2]">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  {items.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + items.length) % items.length
                          )
                        }
                        aria-label="Previous image"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F24E1E] hover:bg-[#F24E1E]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % items.length)
                        }
                        aria-label="Next image"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F24E1E] hover:bg-[#F24E1E]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close image preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex max-h-[78vh] items-center justify-center bg-[#0A0A0A] p-3 sm:p-5">
                <img
                  src={activeItem.photo.src}
                  srcSet={activeItem.photo.srcSet}
                  sizes="90vw"
                  width={activeItem.photo.width}
                  height={activeItem.photo.height}
                  alt={activeItem.title}
                  className="max-h-[72vh] w-auto rounded-[12px] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
