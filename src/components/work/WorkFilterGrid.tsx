"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const CATEGORY_FILTERS = [
  { slug: "all", label: "All" },
  { slug: "branding", label: "Branding" },
  { slug: "marketing", label: "Marketing" },
  { slug: "digital-design", label: "Digital Design" },
  { slug: "other", label: "Other" },
] as const;

function getProjectCategory(serviceSlug: string) {
  switch (serviceSlug) {
    case "branding":
      return "branding";
    case "product-design":
      return "digital-design";
    case "ai-content":
      return "other";
    default:
      return "marketing";
  }
}

export function WorkFilterGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";
  const searchTerm = searchParams.get("q") ?? "";
  const activeService = searchParams.get("service");
  const activeIndustry = searchParams.get("industry");

  const [filterOpen, setFilterOpen] = useState(false);
  const filterWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        filterWrapRef.current &&
        !filterWrapRef.current.contains(e.target as Node)
      ) {
        setFilterOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [filterOpen]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    const query = params.toString();
    router.replace(query ? `/work/?${query}` : "/work/", { scroll: false });
  };

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "all" ||
        getProjectCategory(project.serviceSlug) === activeCategory;
      const matchesService =
        !activeService ||
        activeService === "all" ||
        project.serviceSlug === activeService;
      const matchesIndustry =
        !activeIndustry ||
        activeIndustry === "all" ||
        project.industrySlug === activeIndustry;
      const searchableText = [
        project.title,
        project.serviceName,
        project.industryLabel,
        ...project.tags,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return (
        matchesCategory &&
        matchesService &&
        matchesIndustry &&
        (!query || searchableText.includes(query))
      );
    });
  }, [activeCategory, activeIndustry, activeService, searchTerm]);

  const hasActiveFilters =
    Boolean(searchTerm || activeService || activeIndustry) ||
    activeCategory !== "all";

  const activeCategoryLabel =
    CATEGORY_FILTERS.find((c) => c.slug === activeCategory)?.label ?? "All";

  const clearFilters = () => {
    router.replace("/work/", { scroll: false });
  };

  return (
    <div className="space-y-8">
      {/* Top Bar: "All Projects" Heading (Left) + Hover/Click Filter Popover Button (Right) */}
      <ScrollReveal className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/10 dark:border-white/10 pb-5">
        <h2 className="type-h2 text-[#111111] dark:text-white">
          All <span className="font-editorial font-normal">Projects.</span>
        </h2>

        <div
          ref={filterWrapRef}
          className="relative"
          onMouseEnter={() => setFilterOpen(true)}
          onMouseLeave={() => setFilterOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            aria-expanded={filterOpen}
            aria-haspopup="true"
            className={cn(
              "group/trigger relative inline-flex h-[44px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#111111]/14 dark:border-white/16 bg-[#F7F4F1] dark:bg-[#181817] px-5 text-[14px] font-medium text-[#111111] dark:text-white transition-colors duration-200",
              filterOpen && "bg-white dark:bg-[#1F1E1C]"
            )}
          >
            {/* Neutral dark-gray blurred sweep on hover (no orange stroke, no dot) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[135%] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/trigger:translate-x-0 motion-reduce:transition-none dark:hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(17,17,17,0.09) 0%, rgba(17,17,17,0.06) 68%, rgba(17,17,17,0.13) 84%, rgba(17,17,17,0) 100%)",
                filter: "blur(5px)",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none hidden dark:block absolute inset-y-0 left-0 w-[135%] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/trigger:translate-x-0 motion-reduce:transition-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.09) 68%, rgba(255,255,255,0.18) 84%, rgba(255,255,255,0) 100%)",
                filter: "blur(5px)",
              }}
            />
            <SlidersHorizontal
              className="relative z-10 h-4 w-4 text-[#52504C] dark:text-[#A3A09A]"
              aria-hidden="true"
            />
            <span className="relative z-10">
              {hasActiveFilters && activeCategory !== "all"
                ? `Filter: ${activeCategoryLabel}`
                : "Filter"}
            </span>
          </button>

          {/* Dropdown Filter Panel (opens on hover or click) */}
          {filterOpen && (
            <div className="absolute right-0 top-full z-30 pt-2 w-[290px] sm:w-[320px]">
              <div className="rounded-[16px] border border-[#111111]/12 dark:border-white/12 bg-white dark:bg-[#181817] p-4 shadow-[0_20px_48px_-16px_rgba(17,17,17,0.18)] dark:shadow-[0_20px_48px_-16px_rgba(0,0,0,0.55)]">
                <div className="mb-3 flex items-center justify-between">
                  <label
                    htmlFor="project-search"
                    className="type-p3 text-[#52504C] dark:text-[#A3A09A]"
                  >
                    Find a project
                  </label>
                  <button
                    type="button"
                    onClick={() => setFilterOpen(false)}
                    aria-label="Close filter menu"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#7C756D] transition-colors hover:bg-[#111111]/[0.06] hover:text-[#111111] dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex h-11 items-center gap-2 rounded-[12px] border border-[#111111]/12 dark:border-white/12 bg-[#F7F4F1] dark:bg-[#1F1E1C] px-3.5 transition-colors focus-within:border-[#111111]/35 dark:focus-within:border-white/35">
                  <Search
                    className="h-4 w-4 shrink-0 text-[#7C756D]"
                    aria-hidden="true"
                  />
                  <input
                    id="project-search"
                    type="search"
                    value={searchTerm}
                    onChange={(event) => updateFilter("q", event.target.value)}
                    placeholder="Search projects..."
                    className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#111111] outline-none placeholder:text-[#7C756D] dark:text-white"
                  />
                </div>

                <div
                  className="mt-3.5 space-y-1.5"
                  role="group"
                  aria-label="Filter projects by category"
                >
                  {CATEGORY_FILTERS.map((category) => {
                    const isActive = activeCategory === category.slug;
                    return (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() =>
                          updateFilter(
                            "category",
                            category.slug === "all" ? "" : category.slug
                          )
                        }
                        aria-pressed={isActive}
                        className={cn(
                          "group/filter relative flex min-h-[40px] w-full cursor-pointer items-center justify-between overflow-hidden rounded-full border border-transparent px-4 text-left text-[13px] font-medium transition-[color,background-color] duration-300",
                          isActive
                            ? "bg-[#111111] text-white dark:bg-white dark:text-[#111111]"
                            : "bg-[#F7F4F1] text-[#52504C] hover:text-[#111111] dark:bg-[#1F1E1C] dark:text-[#A3A09A] dark:hover:text-white"
                        )}
                      >
                        {/* Left-to-right blurred dark-gray/black loading gradient fill on hover (zero border stroke, zero dot) */}
                        {!isActive && (
                          <>
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-[135%] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/filter:translate-x-0 motion-reduce:transition-none dark:hidden"
                              style={{
                                background:
                                  "linear-gradient(90deg, rgba(17,17,17,0.11) 0%, rgba(17,17,17,0.07) 68%, rgba(17,17,17,0.15) 84%, rgba(17,17,17,0) 100%)",
                                filter: "blur(5px)",
                              }}
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none hidden dark:block absolute inset-y-0 left-0 w-[135%] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/filter:translate-x-0 motion-reduce:transition-none"
                              style={{
                                background:
                                  "linear-gradient(90deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.10) 68%, rgba(255,255,255,0.20) 84%, rgba(255,255,255,0) 100%)",
                                filter: "blur(5px)",
                              }}
                            />
                          </>
                        )}
                        <span className="relative z-10">{category.label}</span>
                      </button>
                    );
                  })}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-3 inline-flex min-h-9 cursor-pointer items-center px-2 text-[13px] font-medium text-[#52504C] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#111111] dark:text-[#A3A09A] dark:decoration-white/30 dark:hover:text-white"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* 3-Column Project Showcase Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] px-6 py-16 text-center">
          <p className="type-h3 text-[#111111] dark:text-white">
            No projects found.
          </p>
          <p className="type-p2 mt-2 text-[#52504C] dark:text-[#A3A09A]">
            Try a different search or category.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#111111]/20 dark:border-white/20 px-5 text-[14px] font-semibold text-[#111111] dark:text-white transition-colors hover:bg-[#111111] hover:text-white dark:hover:bg-white dark:hover:text-[#111111]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}/`}
              className={cn(
                "group flex min-w-0 flex-col rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08]",
                "bg-[#F7F4F1] dark:bg-[#181817] p-3",
                "transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "hover:-translate-y-1 hover:border-[#111111]/18 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(17,17,17,0.14)]",
                "dark:hover:border-white/20 dark:hover:bg-[#1F1E1C] dark:hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.45)]",
                "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F24E1E]"
              )}
            >
              {/* Clean visual frame — zero text, zero monogram, zero index overlay */}
              <div className="relative overflow-hidden rounded-[12px] bg-[#181817]">
                <ProjectVisualFrame
                  project={project}
                  aspect="wide"
                  className="rounded-[12px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              {/* Card footer: Project Name + inline Service · Category + Secondary-style CTA pill */}
              <div className="flex flex-1 flex-col justify-between gap-4 px-3 pt-4 pb-2 sm:px-4 sm:pt-5 sm:pb-3">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="type-h3 text-[#111111] dark:text-white transition-colors duration-200 group-hover:text-[#F24E1E]">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1.5 h-4 w-4 shrink-0 text-[#7C756D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F24E1E]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="type-p3 mt-1.5 text-[#52504C] dark:text-[#A3A09A]">
                    <span>{project.serviceName}</span>
                    <span aria-hidden="true" className="mx-2 text-[#F24E1E]">
                      ·
                    </span>
                    <span>{project.industryLabel}</span>
                  </p>
                </div>

                {/* Secondary-style translucent glassmorphic pill button */}
                <div>
                  <span className="inline-flex h-[40px] items-center gap-2 rounded-full border border-[#111111]/18 bg-white/40 px-4 text-[13px] font-medium text-[#111111] backdrop-blur-md transition-[background-color,border-color,color] duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-[#111111]">
                    <span>View project</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
