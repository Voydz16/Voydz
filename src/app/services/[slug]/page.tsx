import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { siteConfig } from "@/config/site";
import { getServicePage, servicePages } from "@/content/service-pages";

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getServicePage((await params).slug);
  if (!service) return {};
  return { title: `${service.title} · ${siteConfig.name}`, description: service.summary };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getServicePage((await params).slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
