"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LocalPhotoAsset } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { INTENT_EASE } from "@/lib/motion";

export interface ServiceOverviewItem {
  index: string;
  title: string;
  description: string;
  href: string;
  photo: LocalPhotoAsset;
  timeline: string;
  tag: string;
  ctaLabel?: string;
}

interface ServicesOverviewShowcaseProps {
  services: ServiceOverviewItem[];
}

export function ServicesOverviewShowcase({
  services,
}: ServicesOverviewShowcaseProps) {
  const [activeService, setActiveService] = useState(services[0]?.href ?? null);
  const prefersReducedMotion = useReducedMotion();
  const animationDuration = prefersReducedMotion ? 0 : 0.36;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-14 dark:bg-[#111111] sm:py-16"
    >
      <div className="intent-container">
        <ScrollReveal className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] sm:items-end sm:gap-10">
          <div>
            <p className="mb-3 text-[13px] font-medium leading-5 text-[#F24E1E]">
              What we offer
            </p>
            <h2
              id="services-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              Services
            </h2>
          </div>
          <p className="type-p2 max-w-xl text-[#52504C] dark:text-[#A3A09A]">
            Brand, web, product, and content work—shaped around what your team
            needs next.
          </p>
        </ScrollReveal>

        <div className="flex flex-col gap-3">
          {services.map((service) => {
            const isActive = activeService === service.href;
            const panelId = `service-panel-${service.index}`;
            const triggerId = `service-trigger-${service.index}`;

            return (
              <motion.article
                key={service.href}
                layout={!prefersReducedMotion}
                transition={{
                  layout: { duration: animationDuration, ease: INTENT_EASE },
                }}
                onMouseEnter={() => setActiveService(service.href)}
                className={`overflow-hidden rounded-[16px] border transition-colors duration-200 ${
                  isActive
                    ? "border-[#111111]/12 bg-[#111111] text-white dark:border-white/14"
                    : "border-[#111111]/12 bg-[#F7F4F1]/60 text-[#111111] hover:bg-[#F7F4F1] dark:border-white/12 dark:bg-[#191817] dark:text-white dark:hover:bg-[#1F1E1C]"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onFocus={() => setActiveService(service.href)}
                  onClick={() => setActiveService(service.href)}
                  className="flex min-h-[88px] w-full cursor-pointer items-center gap-4 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#F24E1E] sm:px-8"
                >
                  <span
                    className={`shrink-0 tabular-nums text-[13px] font-medium leading-5 ${
                      isActive ? "text-[#FFD1C2]" : "text-[#F24E1E]"
                    }`}
                  >
                    {service.index}
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
                    <span
                      className={`block text-[12px] font-medium leading-4 ${
                        isActive
                          ? "text-white/65"
                          : "text-[#7C756D] dark:text-[#A3A09A]"
                      }`}
                    >
                      {service.tag}
                    </span>
                    <span className="type-h3 block">{service.title}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[12px] font-medium leading-4 transition-transform duration-200 motion-reduce:transition-none ${
                      isActive
                        ? "rotate-0 text-[#FFD1C2]"
                        : "rotate-180 text-[#7C756D] dark:text-[#A3A09A]"
                    }`}
                  >
                    ▲
                  </span>
                </button>

                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  initial={false}
                  animate={
                    isActive
                      ? { height: "auto", opacity: 1, y: 0 }
                      : {
                          height: 0,
                          opacity: 0,
                          y: prefersReducedMotion ? 0 : 8,
                        }
                  }
                  transition={{
                    duration: animationDuration,
                    ease: INTENT_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-6 px-5 pt-1 pb-6 sm:px-8 sm:pb-8 md:grid-cols-[minmax(280px,440px)_minmax(0,1fr)] md:gap-8">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-white/12 bg-[#262523]">
                      <img
                        src={service.photo.src}
                        srcSet={service.photo.srcSet}
                        sizes="(max-width: 767px) 100vw, 440px"
                        width={service.photo.width}
                        height={service.photo.height}
                        alt={service.photo.alt}
                        loading="lazy"
                        decoding="async"
                        style={{
                          objectPosition:
                            service.photo.objectPosition ?? "50% 50%",
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col items-start justify-between gap-6 py-1 sm:py-2">
                      <div className="flex flex-col items-start gap-3">
                        <p className="max-w-[600px] text-[18px] font-normal leading-[28px] text-white/82 sm:text-[20px] sm:leading-[32px]">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <img
                            src="/icons/carbon-time.svg"
                            alt=""
                            width={16}
                            height={16}
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                          />
                          <span className="text-[13px] font-medium leading-5 text-[#FFD1C2]">
                            {service.timeline}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Button
                          href={service.href}
                          variant="primary"
                          size="lg"
                          showArrow
                          ariaLabel={`Explore ${service.title} details`}
                        >
                          {service.ctaLabel ?? `Explore ${service.title}`}
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
