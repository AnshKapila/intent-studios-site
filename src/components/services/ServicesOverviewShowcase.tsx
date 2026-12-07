"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { LocalPhotoAsset } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { INTENT_EASE } from "@/lib/motion";

export interface ServiceOverviewItem {
  index: string;
  title: string;
  description: string;
  href: string;
  photo: LocalPhotoAsset;
  timeline: string;
  tag: string;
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
          <div className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] sm:items-end sm:gap-10">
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
              Brand, web, product, and content work—shaped around what your
              team needs next.
            </p>
          </div>

          <div className="border-y border-[#111111]/12 dark:border-white/12">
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
                  className={`border-b border-[#111111]/12 last:border-b-0 dark:border-white/12 ${
                    isActive ? "bg-[#111111] text-white" : "bg-white dark:bg-[#111111]"
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onFocus={() => setActiveService(service.href)}
                    onClick={() => setActiveService(service.href)}
                    className="grid min-h-[84px] w-full cursor-pointer grid-cols-[36px_minmax(0,1fr)_40px] items-center gap-x-3 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#F24E1E] sm:grid-cols-[56px_minmax(0,1fr)_minmax(120px,0.5fr)_40px] sm:gap-x-5 sm:px-6 lg:grid-cols-[64px_minmax(0,1.2fr)_minmax(140px,0.6fr)_40px] lg:px-8"
                  >
                    <span
                      className={`tabular-nums text-[13px] font-medium leading-5 ${
                        isActive ? "text-[#FFD1C2]" : "text-[#F24E1E]"
                      }`}
                    >
                      {service.index}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`mb-1 block text-[12px] leading-4 ${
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
                      className={`hidden text-[14px] sm:block ${
                        isActive
                          ? "text-white/70"
                          : "text-[#52504C] dark:text-[#A3A09A]"
                      }`}
                    >
                      {service.timeline}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 justify-self-end transition-transform duration-200 motion-reduce:transition-none ${
                        isActive
                          ? "rotate-180 text-[#FFD1C2]"
                          : "text-[#52504C] dark:text-[#A3A09A]"
                      }`}
                    />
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
                    <div className="grid grid-cols-1 gap-5 px-4 pb-6 sm:px-6 md:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.2fr)] md:gap-8 md:px-8 md:pb-8">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#262523]">
                        <img
                          src={service.photo.src}
                          srcSet={service.photo.srcSet}
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 42vw, 32vw"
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

                      <div className="flex min-w-0 flex-col items-start justify-between gap-6 py-1 md:py-2">
                        <div>
                          <p className="mb-3 text-[13px] font-medium leading-5 text-[#FFD1C2]">
                            {service.timeline}
                          </p>
                          <p className="type-p1 max-w-2xl text-white/80">
                            {service.description}
                          </p>
                        </div>
                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                          <Button
                            href={service.href}
                            variant="secondary"
                            size="md"
                            showArrow
                            className="w-full sm:w-auto"
                            ariaLabel={`Explore ${service.title} details`}
                          >
                            Explore service
                          </Button>
                          <Button
                            href="#service-contact"
                            variant="primary"
                            size="md"
                            showArrow
                            className="w-full sm:w-auto"
                          >
                            Start a project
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
