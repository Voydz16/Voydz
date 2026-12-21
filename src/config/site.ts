export const siteConfig = {
  name: "VOYDZ",
  title: "VOYDZ Studio",
  description:
    "VOYDZ Studio is an independent creative and digital agency from Faisalabad. We design brands, websites and campaigns out of empty space.",
  tagline:
    "An independent creative and digital agency. We design brands, websites and campaigns out of empty space.",
  location: "Faisalabad, Pakistan",
  year: 2026,
  /** Shown in the footer contacts once filled in. */
  email: "",
  /** An icon becomes a link once it has an address. */
  social: {
    Behance: "",
    Dribbble: "",
    LinkedIn: "",
  },
} as const;

export type SocialNetwork = keyof typeof siteConfig.social;
