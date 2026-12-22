import type { Metadata } from "next";
import { ServicesIndex } from "@/components/services/ServicesIndex";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Services · ${siteConfig.name}`,
  description: "Brand and graphic design, packaging, interfaces and websites, campaigns and social, motion and 3D.",
};

export default function ServicesPage() {
  return <ServicesIndex />;
}
