import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { SITE } from "@/data/site";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
import { ClientQuoteCard } from "@/components/sections/ClientQuoteCard";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { ClosingBand } from "@/components/sections/ClosingBand";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ project: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project: slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.serviceName}`,
    description: project.outcomeTitle,
    alternates: {
      canonical: `${SITE.url}/work/${project.slug}/`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const linkedService = getServiceBySlug(project.serviceSlug);
  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) =>
      a.serviceSlug === project.serviceSlug && b.serviceSlug !== project.serviceSlug ? -1 : 1
    )
    .slice(0, 2);
  const projectNumber = String(PROJECTS.findIndex((item) => item.slug === project.slug) + 1).padStart(2, "0");
  const timeline = project.timeline.replace(/\s*\[[^\]]*placeholder[^\]]*\]/i, "");
  const projectMonogram = project.title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3);

  return (
    <>
      <section className="mt-[72px] grid min-h-[calc(100svh-72px)] bg-[#111111] text-white lg:grid-cols-[minmax(0,1fr)_minmax(340px,31vw)]">
        <div className="group relative min-h-[64svh] overflow-hidden bg-[#0c0c0b] lg:min-h-[calc(100svh-72px)]">
          <ProjectVisualFrame
            project={project}
            aspect="wide"
            priority
            className="absolute inset-0 !aspect-auto rounded-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/80 sm:p-8">
            <span>{project.serviceName}</span>
            <span>{projectNumber} / {String(PROJECTS.length).padStart(2, "0")}</span>
          </div>
          <h1 className="absolute bottom-7 left-5 right-5 text-[clamp(3.2rem,7vw,7.5rem)] font-semibold uppercase leading-[0.82] tracking-[-0.075em] text-white sm:bottom-10 sm:left-8 sm:right-8 lg:bottom-12 lg:left-12">
            {project.title}
          </h1>
        </div>

        <aside className="flex min-h-[480px] flex-col justify-between bg-[#181817] p-6 sm:p-8 lg:min-h-[calc(100svh-72px)] lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <Link
              href="/work/"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-white/65 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All projects
            </Link>
            <span
              aria-label={`${project.title} monogram`}
              className="text-sm font-bold tracking-[-0.08em] text-white"
            >
              {projectMonogram}
            </span>
          </div>

          <div className="my-12 space-y-8 lg:my-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/45">
              {project.industryLabel} / {project.serviceName}
            </p>
            <p className="text-base font-medium leading-[1.45] tracking-[-0.02em] text-white/90 sm:text-lg">
              {project.outcomeTitle}
            </p>
            <dl className="divide-y divide-white/10 border-y border-white/10 text-xs">
              <div className="flex items-start justify-between gap-5 py-3.5">
                <dt className="text-white/45">Client</dt>
                <dd className="text-right font-medium text-white/85">{project.title}</dd>
              </div>
              <div className="flex items-start justify-between gap-5 py-3.5">
                <dt className="text-white/45">Timeline</dt>
                <dd className="text-right font-medium text-white/85">{timeline}</dd>
              </div>
              <div className="flex items-start justify-between gap-5 py-3.5">
                <dt className="text-white/45">Service</dt>
                <dd className="text-right font-medium text-white/85">{project.serviceName}</dd>
              </div>
            </dl>
          </div>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] transition-colors hover:bg-[#FFD1C2]"
            >
              Visit live site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/work/"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] transition-colors hover:bg-[#FFD1C2]"
            >
              Explore all projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </aside>
      </section>

      {/* 4. The Situation + 5. The Decisions + 6. What We Made + 7. The Result */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24">
        <div className="intent-container max-w-4xl space-y-14">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
              The situation
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
              {project.situation}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
              The decisions
            </h2>
            <ul className="space-y-3">
              {project.decisions.map((decision, i) => (
                <li
                  key={decision}
                  className="flex items-start gap-4 rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817] p-5"
                >
                  <span className="tabular-nums text-xs font-semibold text-[#F24E1E] pt-1">
                    0{i + 1}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[#111111] dark:text-[#F5F5F5]/90">
                    {decision}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
              What we made
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.whatWeMade.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817] p-6 space-y-2"
                >
                  <h3 className="text-base font-semibold text-[#111111] dark:text-[#F5F5F5]">{item.label}</h3>
                  <p className="text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#F24E1E]/25 bg-[#FAF9F7] dark:bg-[#181817] p-7">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
              The result
            </h2>
            <p className="text-base leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
              {project.resultDetail}
            </p>
          </div>

          {/* 8. Client Quote */}
          <ClientQuoteCard {...project.clientQuote} />

          {/* 9. Under the Hood (Collapsible) */}
          <details className="group rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between px-6 py-4 text-base font-semibold text-[#111111] dark:text-[#F5F5F5]">
              <span>Under the hood — technical details</span>
              <ChevronDown
                className="h-4 w-4 text-[#52504C] dark:text-[#A0A0A0] transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-[#111111]/10 dark:border-white/10 px-6 py-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.underTheHood.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#F24E1E] dark:text-[#FFD1C2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-[#52504C] dark:text-[#A0A0A0] list-disc pl-5">
                {project.underTheHood.architectureNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </section>

      {/* 10. Related Work (2 projects + link to this project's service page) */}
      <RelatedWorkSection
        projects={relatedProjects}
        eyebrow="Keep Exploring"
        heading="More work from the studio."
        serviceLink={
          linkedService
            ? { label: `Explore ${linkedService.name}`, href: linkedService.href }
            : undefined
        }
      />

      {/* 11. Closing Band */}
      <ClosingBand />
    </>
  );
}
