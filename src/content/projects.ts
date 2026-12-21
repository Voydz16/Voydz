import cafe from "@/assets/images/cafe.jpg";
import smash from "@/assets/images/smash.jpg";
import solora from "@/assets/images/solora.jpg";
import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    title: "Cafe West",
    description: "Branding for a cafe, from the mark to the cup in your hand.",
    meta: [
      { label: "Type", value: "Brand identity" },
      { label: "Made by", value: "VOYDZ Studio" },
    ],
    image: cafe,
    alt: "Two paper coffee cups and scattered beans",
    need: "Brand identity",
  },
  {
    title: "SMASH",
    description: "A padel app for finding a teammate, booking a court and challenging another team.",
    meta: [
      { label: "Type", value: "Brand and app design" },
      { label: "Platform", value: "Mobile" },
    ],
    image: smash,
    alt: "Orange padel balls on a black court",
    need: "UI/UX",
  },
  {
    title: "Solora",
    description: "A solar brand with its own mark, and a dashboard that shows what the panels are doing.",
    meta: [
      { label: "Type", value: "Brand and dashboard" },
      { label: "Platform", value: "Web" },
    ],
    image: solora,
    alt: "Rows of solar panels under an orange sun",
    need: "UI/UX",
  },
];
