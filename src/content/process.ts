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

/** The services pages' own wording of the process, with the same four pictures. */
export const approachSteps: ProcessStep[] = [
  {
    title: "Discovery",
    text: "As a first step we will meet with you to map out your exact needs, functionalities and goals for the project. We will customize the most suitable plan for you and give the best service for your business case.",
  },
  {
    title: "Concept",
    text: "Your new digital solution will be designed in-house based on data and with the best aesthetics. Our experienced partners take care of developing websites, apps, platforms and more integrated solutions.",
  },
  {
    title: "Design / Development",
    text: "Once you approve our design, we will hold a bi-weekly meeting with you to keep you updated with all the important aspects of your digital project. You will receive the best relationships and support from senior team members.",
  },
  {
    title: "Launch and support",
    text: "At the end of the project cycle, our priority is to meet all your expectations. We double down on responsive communication and effort to ensure a fast and on-point project turnover. Your idea is now reality with VOYDZ.",
  },
].map((step, i) => ({ ...step, image: processSteps[i].image, alt: processSteps[i].alt }));
