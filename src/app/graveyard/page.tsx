import type { Metadata } from "next";
import { GraveyardPage } from "@/components/graveyard/GraveyardPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Graveyard · ${siteConfig.name}`,
  description: "Ideas we built, didn't ship, and aren't precious about. Tap one to see why, and tell us if you'd bring it back.",
};

export default function Graveyard() {
  return <GraveyardPage />;
}
