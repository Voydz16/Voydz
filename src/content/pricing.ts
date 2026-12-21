import type { PricingPlan } from "@/types/content";

export const pricingPlans: PricingPlan[] = [
  {
    label: "One thing, done properly",
    title: { project: "Fixed quote", monthly: "Light monthly" },
    description: {
      project: "For a logo, a site, a pack or a film. We price it from your brief.",
      monthly: "For a steady flow of design, one request after another.",
    },
    features: ["One service", "One point of contact", "Final source files"],
    cta: "Get a quote",
  },
  {
    label: "The full set",
    title: { project: "Scoped quote", monthly: "Full monthly" },
    description: {
      project: "For a launch that needs brand, website and campaign to arrive together.",
      monthly: "For brands that need design, motion and web work all month.",
    },
    features: ["Any mix of services", "Strategy included", "Web build and motion", "Final source files"],
    cta: "Talk it through",
    dark: true,
  },
];
