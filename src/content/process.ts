import step1 from "@/assets/images/step1.jpg";
import step2 from "@/assets/images/step2.jpg";
import step3 from "@/assets/images/step3.jpg";
import step4 from "@/assets/images/step4.jpg";
import type { ProcessStep } from "@/types/content";

export const processSteps: ProcessStep[] = [
  {
    title: "Listen",
    text: "You tell us what you’re making, who it’s for and what isn’t working. We ask until the problem is clear.",
    image: step1,
    alt: "A black sphere over dunes, with an orange ring of light that grows with each step",
  },
  {
    title: "Find the idea",
    text: "We look for one direction worth building on, and show you why before anything gets polished.",
    image: step2,
    alt: "",
  },
  {
    title: "Design",
    text: "The idea becomes layouts, marks, screens and motion. You see work in progress, not a big reveal at the end.",
    image: step3,
    alt: "",
  },
  {
    title: "Build and launch",
    text: "We finish the files, build the site and help it go live.",
    image: step4,
    alt: "",
  },
];
