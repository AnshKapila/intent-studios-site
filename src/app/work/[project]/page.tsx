import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getProjectGalleryPhotos, type LocalPhotoAsset } from "@/data/media";
import { SITE } from "@/data/site";
import { ProjectVisualFrame } from "@/components/ui/ProjectVisualFrame";
import { ProjectScrollReveal } from "@/components/work/ProjectScrollReveal";

function ProjectStoryImage({
  photo,
  caption,
  sizes,
}: {
  photo: LocalPhotoAsset;
  caption?: string;
  sizes: string;
}) {
  return (
    <figure className="min-w-0">
      <div className="aspect-[16/10] overflow-hidden bg-[#181817]">
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          data-source={photo.source}
          data-subject={photo.subject}
          style={{ objectPosition: photo.objectPosition || "50% 50%" }}
          className="h-full w-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="border-b border-[#111111]/20 dark:border-white/20 py-3 text-[10px] font-medium uppercase tracking-[0.1em] text-[#52504C] dark:text-[#A0A0A0]">
          {caption}
        </figcaption>
      )}
    </figure>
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

  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) =>
      a.serviceSlug === project.serviceSlug && b.serviceSlug !== project.serviceSlug ? -1 : 1
    )
    .slice(0, 2);
  const projectNumber = String(projectIndex + 1).padStart(2, "0");
  const galleryPhotos = getProjectGalleryPhotos(project.slug, project.serviceSlug);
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

      <section className="bg-[#efeeeb] py-16 dark:bg-[#111111] sm:py-24">
        <div className="intent-container">
          <div className="mb-7 flex items-center justify-between border-t border-[#111111]/20 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504C] dark:border-white/20 dark:text-[#A0A0A0]">
            <span>The problem</span>
            <span>01</span>
          </div>
          <ProjectScrollReveal>
            <h2 className="max-w-[30ch] text-[clamp(2rem,4.7vw,4.5rem)] font-medium uppercase leading-[0.98] tracking-[-0.055em] text-[#111111] dark:text-[#F5F5F5]">
              {project.situation}
            </h2>
          </ProjectScrollReveal>
        </div>
      </section>

      <section className="bg-[#efeeeb] px-4 pb-8 dark:bg-[#111111] sm:px-8 sm:pb-12">
        <div className="mx-auto max-w-[1440px]">
          <ProjectStoryImage
            photo={galleryPhotos[0]}
            sizes="(max-width: 767px) 100vw, 90vw"
          />
        </div>
      </section>

      <section className="bg-[#efeeeb] py-16 dark:bg-[#111111] sm:py-24">
        <div className="intent-container">
          <div className="mb-7 flex items-center justify-between border-t border-[#111111]/20 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504C] dark:border-white/20 dark:text-[#A0A0A0]">
            <span>The solution</span>
            <span>02</span>
          </div>
          <ProjectScrollReveal className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.42fr)] lg:items-end">
            <h2 className="text-[clamp(2rem,4.7vw,4.5rem)] font-medium uppercase leading-[0.98] tracking-[-0.055em] text-[#111111] dark:text-[#F5F5F5]">
              {project.outcomeTitle}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0] sm:text-base">
              {project.decisions.join(" ")}
            </p>
          </ProjectScrollReveal>
        </div>
      </section>

      <section className="bg-[#efeeeb] px-4 pb-8 dark:bg-[#111111] sm:px-8 sm:pb-12">
        <div className="mx-auto grid max-w-[1440px] gap-3 sm:grid-cols-2 sm:gap-4">
          <ProjectStoryImage
            photo={galleryPhotos[1]}
            caption={project.whatWeMade[0]?.label}
            sizes="(max-width: 639px) 100vw, 50vw"
          />
          <ProjectStoryImage
            photo={galleryPhotos[2]}
            caption={project.whatWeMade[1]?.label}
            sizes="(max-width: 639px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-[#efeeeb] py-16 dark:bg-[#111111] sm:py-24">
        <div className="intent-container">
          <div className="mb-7 flex items-center justify-between border-t border-[#111111]/20 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504C] dark:border-white/20 dark:text-[#A0A0A0]">
            <span>Conclusion</span>
            <span>03</span>
          </div>
          <ProjectScrollReveal>
            <p className="max-w-2xl text-base leading-relaxed text-[#111111] dark:text-[#F5F5F5] sm:text-lg">
              {project.resultDetail}
            </p>
          </ProjectScrollReveal>
        </div>
      </section>

      <section className="border-t border-[#111111]/10 bg-[#f7f6f4] py-16 dark:border-white/10 dark:bg-[#0c0c0b] sm:py-20">
        <div className="intent-container space-y-8">
          <div className="flex flex-col gap-5 border-t border-[#111111]/20 pt-3 dark:border-white/20 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504C] dark:text-[#A0A0A0]">
                More projects
              </p>
              <h2 className="mt-2 text-[clamp(2.5rem,5vw,4.5rem)] font-medium uppercase leading-[0.9] tracking-[-0.06em] text-[#111111] dark:text-[#F5F5F5]">
                View more
              </h2>
            </div>
            <Link
              href="/work/"
              className="inline-flex min-h-11 items-center justify-between gap-8 rounded-full border border-[#111111]/20 px-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white dark:border-white/20 dark:text-[#F5F5F5] dark:hover:bg-white dark:hover:text-[#111111]"
            >
              All projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(15rem,0.8fr)]">
            {relatedProjects.map((relatedProject, index) => (
              <Link
                key={relatedProject.slug}
                href={`/work/${relatedProject.slug}/`}
                className="group min-w-0"
              >
                <div className="relative overflow-hidden bg-[#181817]">
                  <ProjectVisualFrame
                    project={relatedProject}
                    aspect="wide"
                    className="rounded-none transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 text-white">
                    <span className="text-sm font-semibold uppercase tracking-[-0.02em]">
                      {relatedProject.title}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.1em]">
                      {relatedProject.industryLabel}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#111111]/20 py-3 text-[10px] font-medium uppercase tracking-[0.08em] text-[#52504C] dark:border-white/20 dark:text-[#A0A0A0]">
                  <span>{relatedProject.serviceName}</span>
                  <span>0{index + 1}</span>
                </div>
              </Link>
            ))}

            <aside className="flex min-h-[300px] flex-col justify-between bg-white p-6 dark:bg-[#181817] sm:col-span-2 lg:col-span-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504C] dark:text-[#A0A0A0]">
                Intent Studios / Get in touch
              </p>
              <div className="my-8 space-y-3">
                <h3 className="text-2xl font-medium uppercase leading-[0.98] tracking-[-0.04em] text-[#111111] dark:text-[#F5F5F5]">
                  Have a project in mind?
                </h3>
                <p className="text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
                  Tell us what you are building. We will help you find a clear next step.
                </p>
              </div>
              <Link
                href={SITE.primaryCta.href}
                className="flex min-h-11 items-center justify-between gap-3 rounded-full bg-[#111111] px-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F24E1E] dark:bg-white dark:text-[#111111] dark:hover:bg-[#FFD1C2]"
              >
                {SITE.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
