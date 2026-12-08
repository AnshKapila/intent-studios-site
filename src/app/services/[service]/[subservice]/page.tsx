import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUB_SERVICES, getSubService } from "@/data/sub-services";
import { SITE } from "@/data/site";
import { SubServiceTemplate } from "@/components/services/SubServiceTemplate";

export function generateStaticParams() {
  return SUB_SERVICES.map((item) => ({
    service: item.parentSlug,
    subservice: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string; subservice: string }>;
}): Promise<Metadata> {
  const { service, subservice } = await params;
  const data = getSubService(service, subservice);
  if (!data) return { title: "Service Not Found" };

  return {
    title: data.seoTitle,
    description: data.intro,
    alternates: {
      canonical: `${SITE.url}${data.href}`,
    },
  };
}

export default async function SubServicePage({
  params,
}: {
  params: Promise<{ service: string; subservice: string }>;
}) {
  const { service, subservice } = await params;
  const data = getSubService(service, subservice);
  if (!data) notFound();

  return <SubServiceTemplate data={data} />;
}
