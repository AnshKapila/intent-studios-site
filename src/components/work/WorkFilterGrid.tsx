"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
import { ProjectScrollReveal } from "@/components/work/ProjectScrollReveal";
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
        !activeService || activeService === "all" || project.serviceSlug === activeService;
      const matchesIndustry =
        !activeIndustry || activeIndustry === "all" || project.industrySlug === activeIndustry;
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
    Boolean(searchTerm || activeService || activeIndustry) || activeCategory !== "all";

  const clearFilters = () => {
    router.replace("/work/", { scroll: false });
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-10">
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#111111]/20 dark:border-white/20 pb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#52504C] dark:text-[#A0A0A0]">
          <span>Project index</span>
          <span aria-live="polite">
            {String(filteredProjects.length).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="border border-[#111111]/10 dark:border-white/10 bg-white/70 dark:bg-[#181817] px-6 py-16 text-center">
            <p className="text-lg font-medium text-[#111111] dark:text-[#F5F5F5]">
              No projects found.
            </p>
            <p className="mt-2 text-sm text-[#52504C] dark:text-[#A0A0A0]">
              Try a different search or category.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 min-h-11 cursor-pointer text-sm font-semibold text-[#F24E1E] hover:text-[#d94114]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-x-3 gap-y-7 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-9">
            {filteredProjects.map((project, index) => {
              const monogram = project.title
                .split(/\s+/)
                .map((word) => word[0])
                .join("")
                .slice(0, 3);

              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}/`}
                  className="group min-w-0"
                >
                  <div className="relative overflow-hidden bg-[#181817]">
                    <ProjectVisualFrame
                      project={project}
                      aspect="square"
                      className="rounded-none transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.035]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/35"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 text-white sm:p-5">
                      <span className="text-sm font-semibold uppercase tracking-[-0.02em] sm:text-base">
                        {project.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xs font-bold tracking-[-0.08em] sm:text-sm"
                      >
                        {monogram}
                      </span>
                    </div>
                    <span className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.14em] text-white/80 sm:bottom-5 sm:left-5">
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <ProjectScrollReveal>
                    <div className="flex items-center justify-between gap-3 border-b border-[#111111]/20 dark:border-white/20 py-3 text-[10px] font-medium uppercase tracking-[0.08em] text-[#52504C] dark:text-[#A0A0A0] sm:text-[11px]">
                      <span className="truncate">{project.serviceName}</span>
                      <span className="shrink-0">{project.industryLabel}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3 pt-3">
                      <p className="line-clamp-2 text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
                        {project.outcomeTitle}
                      </p>
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#111111]/20 dark:border-white/20 text-[#111111] dark:text-[#F5F5F5] transition-colors group-hover:border-[#F24E1E] group-hover:bg-[#F24E1E] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </ProjectScrollReveal>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <aside className="space-y-5 lg:sticky lg:top-24">
        <div className="border border-[#111111]/15 dark:border-white/15 bg-white/70 dark:bg-[#181817] p-4 sm:p-5">
          <label
            htmlFor="project-search"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#52504C] dark:text-[#A0A0A0]"
          >
            Find a project
          </label>
          <div className="flex h-11 items-center gap-2 border border-[#111111]/15 dark:border-white/15 bg-transparent px-3 focus-within:border-[#F24E1E]">
            <Search className="h-4 w-4 shrink-0 text-[#7C756D]" aria-hidden="true" />
            <input
              id="project-search"
              type="search"
              value={searchTerm}
              onChange={(event) => updateFilter("q", event.target.value)}
              placeholder="Search projects..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#111111] outline-none placeholder:text-[#7C756D] dark:text-[#F5F5F5]"
            />
          </div>

          <div
            className="mt-4 space-y-1"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORY_FILTERS.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  updateFilter("category", category.slug === "all" ? "" : category.slug)
                }
                aria-pressed={activeCategory === category.slug}
                className={cn(
                  "flex min-h-10 w-full cursor-pointer items-center justify-between px-3 text-left text-xs font-medium uppercase transition-colors",
                  activeCategory === category.slug
                    ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                    : "bg-[#111111]/[0.045] text-[#52504C] hover:bg-[#111111]/10 dark:bg-white/[0.06] dark:text-[#A0A0A0] dark:hover:bg-white/[0.12]"
                )}
              >
                <span>{category.label}</span>
                {category.slug === "all" && (
                  <span className="tabular-nums">{PROJECTS.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="min-h-11 cursor-pointer text-xs font-semibold uppercase tracking-[0.1em] text-[#52504C] underline decoration-[#F24E1E] decoration-1 underline-offset-4 hover:text-[#111111] dark:text-[#A0A0A0] dark:hover:text-[#F5F5F5]"
          >
            Clear all filters
          </button>
        )}
      </aside>
    </div>
  );
}
