import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getProjectGalleryPhotos, type LocalPhotoAsset } from "@/data/media";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
import { BeforeAfterLaptopSlider } from "@/components/work/BeforeAfterLaptopSlider";
import { ClosingBand } from "@/components/sections/ClosingBand";

/**
 * Clean photographic frame with ZERO caption or text overlay (design-taste-frontend House Rule #1).
 */
function CleanPhotoFrame({
  photo,
  sizes,
}: {
  photo: LocalPhotoAsset;
  sizes: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817]">
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: photo.objectPosition || "50% 50%" }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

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

  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) =>
      a.serviceSlug === project.serviceSlug && b.serviceSlug !== project.serviceSlug
        ? -1
        : 1
    )
    .slice(0, 3);

  const galleryPhotos = getProjectGalleryPhotos(project.slug, project.serviceSlug);
  const timeline = project.timeline.replace(/\s*\[[^\]]*placeholder[^\]]*\]/i, "");

  return (
    <>
      {/* 1. Unified Case Study Hero + Full-Width Clean Visual */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container space-y-10">
          <Link
            href="/work/"
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left (7 cols): Title, Outcome & Action */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[13px] font-medium leading-5 text-[#F24E1E]">
                {project.serviceName} · {project.industryLabel}
              </p>
              <h1 className="type-h1 text-[#111111] dark:text-white">
                {project.title}
              </h1>
              <p className="type-p1 max-w-2xl text-[#52504C] dark:text-[#A3A09A]">
                {project.outcomeTitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-[48px] items-center gap-2.5 rounded-full bg-[#F24E1E] px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#D94114]"
                  >
                    <span>Visit live project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
                <Button
                  href={SITE.primaryCta.href}
                  variant={project.liveUrl ? "secondary" : "primary"}
                  size="lg"
                  showArrow
                >
                  Start a similar project
                </Button>
              </div>
            </div>

            {/* Right (5 cols): Clean Metadata Card */}
            <div className="lg:col-span-5 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6">
              <dl className="divide-y divide-[#111111]/10 dark:divide-white/10 text-[14px]">
                <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
                  <dt className="text-[#7C756D] dark:text-[#A3A09A]">Client</dt>
                  <dd className="text-right font-medium text-[#111111] dark:text-white">
                    {project.title}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-[#7C756D] dark:text-[#A3A09A]">Service</dt>
                  <dd className="text-right font-medium text-[#111111] dark:text-white">
                    {project.serviceName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-[#7C756D] dark:text-[#A3A09A]">Industry</dt>
                  <dd className="text-right font-medium text-[#111111] dark:text-white">
                    {project.industryLabel}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3 last:pb-0">
                  <dt className="text-[#7C756D] dark:text-[#A3A09A]">Timeline</dt>
                  <dd className="text-right font-medium tabular-nums text-[#111111] dark:text-white">
                    {timeline}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Full-Width Hero Cover Frame (zero text overlay) */}
          <div className="relative overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817]">
            <ProjectVisualFrame
              project={project}
              aspect="wide"
              priority
              className="rounded-[16px]"
            />
          </div>
        </div>
      </section>

      {/* 1b. Interactive Before vs. After Laptop Screen Comparison Slider (for redesigned websites) */}
      {project.beforeAfter && (
        <BeforeAfterLaptopSlider
          config={project.beforeAfter}
          projectTitle={project.title}
        />
      )}

      {/* 2. The Situation & Key Decisions */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container space-y-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-3">
              <SectionEyebrow>The context</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                What needed to{" "}
                <span className="font-editorial font-normal">change.</span>
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="type-p1 text-[#111111] dark:text-white/90">
                {project.situation}
              </p>

              <ul className="space-y-3 border-t border-[#111111]/10 dark:border-white/10 pt-6">
                {project.decisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 type-p2 text-[#52504C] dark:text-[#A3A09A]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#F24E1E]"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clean 2-Up Visual Spread (zero captions under images) */}
          <div className="grid gap-6 sm:grid-cols-2">
            <CleanPhotoFrame
              photo={galleryPhotos[1] ?? galleryPhotos[0]}
              sizes="(max-width: 639px) 100vw, 50vw"
            />
            <CleanPhotoFrame
              photo={galleryPhotos[2] ?? galleryPhotos[0]}
              sizes="(max-width: 639px) 100vw, 50vw"
            />
          </div>

          {/* What We Made — Deliverable Cards */}
          <div className="space-y-8 pt-4">
            <div className="space-y-3 max-w-2xl">
              <SectionEyebrow>Deliverables</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                What we{" "}
                <span className="font-editorial font-normal">shipped.</span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {project.whatWeMade.map((item, idx) => (
                <div
                  key={item.label}
                  className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 space-y-2.5"
                >
                  <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                    0{idx + 1}
                  </span>
                  <h3 className="type-h3 text-[#111111] dark:text-white">
                    {item.label}
                  </h3>
                  <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Outcome & Technical Stack — Brand #111111 Charcoal Band */}
      <section className="border-t border-white/10 bg-[#111111] text-white py-16 sm:py-24">
        <div className="intent-container grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="type-p3 inline-flex items-center gap-2.5 text-[#FFD1C2]">
              <span className="h-[1px] w-6 bg-[#F24E1E]" aria-hidden="true" />
              The outcome
            </span>
            <h2 className="type-h2 text-white">
              Built for lasting{" "}
              <span className="font-editorial font-normal">clarity.</span>
            </h2>
            <p className="type-p1 text-white/80">{project.resultDetail}</p>
          </div>

          <div className="lg:col-span-5 rounded-[16px] border border-white/12 bg-[#181817] p-6 space-y-4">
            <span className="type-p3 text-[#FFD1C2]">Under the hood</span>
            <div className="flex flex-wrap gap-2">
              {project.underTheHood.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[8px] border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[12px] font-medium text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
            <ul className="space-y-2 border-t border-white/10 pt-4 text-[14px] text-[#A3A09A]">
              {project.underTheHood.architectureNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. More Projects (Matches redesigned 3-column /work cards) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <SectionEyebrow>More projects</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                Explore more{" "}
                <span className="font-editorial font-normal">work.</span>
              </h2>
            </div>
            <Button href="/work/" variant="secondary" size="md" showArrow>
              View all projects
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}/`}
                className="group flex flex-col rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#F7F4F1] dark:bg-[#181817] p-3 transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#111111]/18 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(17,17,17,0.14)] dark:hover:border-white/20 dark:hover:bg-[#1F1E1C]"
              >
                <div className="relative overflow-hidden rounded-[12px] bg-[#181817]">
                  <ProjectVisualFrame
                    project={item}
                    aspect="wide"
                    className="rounded-[12px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 pt-4 pb-2 sm:px-4 sm:pt-5 sm:pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="type-h3 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#111111]/12 dark:border-white/15 text-[#111111] dark:text-white opacity-0 -translate-x-1 transition-[opacity,transform,background-color,border-color,color] duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:border-[#F24E1E] group-hover:bg-[#F24E1E] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100">
                    <div className="overflow-hidden">
                      <p className="type-p3 pt-2 text-[#52504C] dark:text-[#A3A09A]">
                        <span>{item.serviceName}</span>
                        <span aria-hidden="true" className="mx-2 text-[#F24E1E]">
                          ·
                        </span>
                        <span>{item.industryLabel}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
