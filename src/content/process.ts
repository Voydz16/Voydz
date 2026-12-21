import { images } from "@/config/images";
import type { ProcessStep } from "@/types/content";

export const processSteps: ProcessStep[] = [
  {
    title: "Listen",
    text: "You tell us what you’re making, who it’s for and what isn’t working. We ask until the problem is clear.",
    image: images.processStep1,
    alt: "A black sphere over dunes, with an orange ring of light that grows with each step",
  },
  {
    title: "Find the idea",
    text: "We look for one direction worth building on, and show you why before anything gets polished.",
    image: images.processStep2,
    alt: "",
  },
  {
    title: "Design",
    text: "The idea becomes layouts, marks, screens and motion. You see work in progress, not a big reveal at the end.",
    image: images.processStep3,
    alt: "",
  },
  {
    title: "Build and launch",
    text: "We finish the files, build the site and help it go live.",
    image: images.processStep4,
    alt: "",
  },
];
