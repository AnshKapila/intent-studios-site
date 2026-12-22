"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import {
  RESOURCES,
  RESOURCE_CATEGORIES,
  type ResourceCategory,
} from "@/data/resources";
import { cn } from "@/lib/utils";

const CARD_THEMES = [
  {
    lightBg: "linear-gradient(170deg, #E5EFE9 0%, #F7FBF8 100%)",
    darkBg: "linear-gradient(170deg, #16221C 0%, #121A16 100%)",
    badgeClass: "bg-[#B5D49A] text-[#1E2A14]",
  },
  {
    lightBg: "linear-gradient(170deg, #FCE6D4 0%, #FFF8F2 100%)",
    darkBg: "linear-gradient(170deg, #281C14 0%, #1B1511 100%)",
    badgeClass: "bg-[#F4B98A] text-[#3A1E0A]",
  },
  {
    lightBg: "linear-gradient(170deg, #E4EDF4 0%, #F7FAFD 100%)",
    darkBg: "linear-gradient(170deg, #151F28 0%, #12181E 100%)",
    badgeClass: "bg-[#9EC7E3] text-[#102636]",
  },
  {
    lightBg: "linear-gradient(170deg, #EAE6F5 0%, #F9F8FD 100%)",
    darkBg: "linear-gradient(170deg, #1E1A2A 0%, #16141F 100%)",
    badgeClass: "bg-[#111111] text-white dark:bg-[#F24E1E] dark:text-white",
  },
] as const;

export function ResourcesDirectory() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>("all");

  const filtered =
    activeCategory === "all"
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter resources by category"
        className="flex flex-wrap items-center gap-2 border-b border-[#111111]/10 dark:border-white/10 pb-6"
      >
        {RESOURCE_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              aria-pressed={isActive}
              className={cn(
                "h-[40px] cursor-pointer rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-200",
                isActive
                  ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]"
                  : "border-[#111111]/14 bg-[#F7F4F1] text-[#52504C] hover:border-[#111111]/30 hover:text-[#111111] dark:border-white/15 dark:bg-[#181817] dark:text-[#A3A09A] dark:hover:border-white/30 dark:hover:text-white"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3-Column Taffy-Tinted Resource Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const theme = CARD_THEMES[idx % CARD_THEMES.length];
          const isLive = item.status === "available" && Boolean(item.href);

          const cardInner = (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dark:opacity-0"
                style={{ background: theme.lightBg }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
                style={{ background: theme.darkBg }}
              />

              <div className="relative z-10 flex flex-1 flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-[8px] border border-[#111111]/10 dark:border-white/12 bg-white/75 dark:bg-white/[0.08] px-2.5 py-1 text-[11.5px] font-medium text-[#111111] dark:text-white backdrop-blur-sm">
                      {item.format}
                    </span>
                    <span className="tabular-nums text-[12px] font-semibold text-[#F24E1E]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="type-h3 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                      {item.title}
                    </h2>
                    <p className="type-p2 text-[14px] leading-[22px] text-[#52504C] dark:text-[#A3A09A]">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="space-y-1.5 border-t border-[#111111]/10 dark:border-white/10 pt-3.5">
                    {item.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] leading-[19px] text-[#52504C] dark:text-[#A3A09A]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F24E1E]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1">
                  <span className="inline-flex items-center gap-2 rounded-full border border-transparent bg-white dark:bg-[#1C1C1C] py-[6px] pl-[7px] pr-[14px] text-[12.5px] font-medium leading-none text-[#1E1E1E] dark:text-[#F5F5F5] shadow-[0_1px_2px_rgba(0,0,0,0.05),0_10px_24px_rgba(0,0,0,0.07)] dark:shadow-none">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                        theme.badgeClass,
                        isLive && "group-hover:bg-[#F24E1E] group-hover:text-white"
                      )}
                    >
                      {isLive ? (
                        <ArrowUpRight className="h-3 w-3 stroke-[2.4]" />
                      ) : (
                        <Clock className="h-3 w-3 stroke-[2.4]" />
                      )}
                    </span>
                    <span>{isLive ? "Open resource" : "Adding soon"}</span>
                  </span>
                </div>
              </div>
            </>
          );

          const sharedClass =
            "group relative flex flex-col overflow-hidden rounded-[16px] border border-[#111111]/[0.08] dark:border-white/10 p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#111111]/20 dark:hover:border-white/25 hover:shadow-[0_20px_40px_-18px_rgba(17,17,17,0.16)]";

          if (isLive && item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={sharedClass}
              >
                {cardInner}
              </a>
            );
          }

          return (
            <article key={item.id} className={sharedClass}>
              {cardInner}
            </article>
          );
        })}
      </div>
    </div>
  );
}
