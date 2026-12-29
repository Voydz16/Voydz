import type { Metadata } from "next";
import { AssetsPage } from "@/components/assets/AssetsPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Assets · ${siteConfig.name}`,
  description: "Icon packs, illustrations, logo kits, templates, 3D assets and mockups, ready to use today.",
};

export default function Assets() {
  return <AssetsPage />;
}
