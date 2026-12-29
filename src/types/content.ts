import type { SiteImage } from "@/config/images";

/** An in-page anchor such as `#book`. */
export type Hash = `#${string}`;

export interface Service {
  name: string;
  description: string;
}

export interface Capability {
  title: string;
  description: string;
  tags: string[];
  image: SiteImage;
  alt: string;
}

export interface Project {
  title: string;
  description: string;
  meta: { label: string; value: string }[];
  image: SiteImage;
  alt: string;
  /** Pre-selects this service in the booking form. */
  need: string;
}

export interface ProcessStep {
  title: string;
  text: string;
  image: SiteImage;
  alt: string;
}

export interface AssetProduct {
  title: string;
  description: string;
  image: SiteImage;
  alt: string;
}

export interface PricingPlan {
  label: string;
  title: { project: string; monthly: string };
  description: { project: string; monthly: string };
  features: string[];
  cta: string;
  dark?: boolean;
}

export interface TeamMember {
  discipline: string;
  skills: string[];
  image: SiteImage;
}

export interface GraveyardItem {
  type: string;
  name: string;
  year: string;
  /** Why it never shipped. */
  cause: string;
}
