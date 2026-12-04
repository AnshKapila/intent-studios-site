"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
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
    case "brand-identity":
      return "branding";
    case "product-design":
      return "digital-design";
    case "content-social":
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

  const clearFilters = () => {
    router.replace("/work/", { scroll: false });
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-10">
      {/* Main Project Grid (No Project index header, no 11/11 count, no monogram badges, no Project 01 numbers) */}
      <div>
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
              className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#F24E1E]/30 px-5 text-[14px] font-semibold text-[#F24E1E] transition-colors hover:bg-[#F24E1E] hover:text-white"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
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

                {/* Card footer: Project Name in H3 at rest; inline Service · Category revealed on hover */}
                <div className="px-3 pt-4 pb-2 sm:px-4 sm:pt-5 sm:pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="type-h3 text-[#111111] dark:text-white transition-colors duration-200 group-hover:text-[#F24E1E]">
                      {project.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#111111]/12 dark:border-white/15 text-[#111111] dark:text-white opacity-0 -translate-x-1 transition-[opacity,transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 group-hover:border-[#F24E1E] group-hover:bg-[#F24E1E] group-hover:text-white group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Smooth hover-reveal inline Service · Industry detail (hidden at rest, not separate pills) */}
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                    <div className="overflow-hidden">
                      <p className="type-p3 pt-2 text-[#52504C] dark:text-[#A3A09A]">
                        <span>{project.serviceName}</span>
                        <span
                          aria-hidden="true"
                          className="mx-2 text-[#F24E1E]"
                        >
                          ·
                        </span>
                        <span>{project.industryLabel}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Preserved "Find a project" Sticky Filter Sidebar with Left-to-Right Blurred Gradient Hover Fill */}
      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-5">
          <label
            htmlFor="project-search"
            className="type-p3 mb-2.5 block text-[#52504C] dark:text-[#A3A09A]"
          >
            Find a project
          </label>
          <div className="flex h-11 items-center gap-2 rounded-[12px] border border-[#111111]/12 dark:border-white/12 bg-white dark:bg-[#1F1E1C] px-3.5 transition-colors focus-within:border-[#F24E1E]">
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
            className="mt-4 space-y-2"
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
                    "group/filter relative flex min-h-[42px] w-full cursor-pointer items-center justify-between overflow-hidden rounded-full border px-4 text-left text-[13px] font-medium transition-[color,border-color,background-color] duration-300",
                    isActive
                      ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]"
                      : "border-[#111111]/10 bg-white text-[#52504C] hover:border-[#F24E1E]/45 hover:text-[#111111] dark:border-white/10 dark:bg-[#1F1E1C] dark:text-[#A3A09A] dark:hover:border-[#F24E1E]/55 dark:hover:text-white"
                  )}
                >
                  {/* Left-to-right loading gradient fill with blurred leading front on hover */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[135%] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/filter:translate-x-0 motion-reduce:transition-none"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(242,78,30,0.16) 0%, rgba(242,78,30,0.12) 68%, rgba(255,209,194,0.34) 84%, rgba(242,78,30,0) 100%)",
                        filter: "blur(5px)",
                      }}
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#F24E1E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex min-h-10 cursor-pointer items-center px-2 text-[13px] font-medium text-[#52504C] underline decoration-[#F24E1E] decoration-1 underline-offset-4 transition-colors hover:text-[#111111] dark:text-[#A3A09A] dark:hover:text-white"
          >
            Clear all filters
          </button>
        )}
      </aside>
    </div>
  );
}
