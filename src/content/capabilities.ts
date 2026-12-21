import { images } from "@/config/images";
import type { Capability } from "@/types/content";

export const capabilities: Capability[] = [
  {
    title: "Brand and graphic design",
    description: "The mark, the type, the colours and the rules that keep them together.",
    tags: ["Logos", "Guidelines", "Print", "Stationery"],
    image: images.serviceBrand,
    alt: "Black, white and orange cards fanned out",
  },
  {
    title: "Packaging",
    description: "Structure and surface designed together, so the box says something before it’s opened.",
    tags: ["Boxes", "Labels", "Mockups"],
    image: images.servicePackaging,
    alt: "An open black box with a white sphere inside",
  },
  {
    title: "Interfaces and websites",
    description: "From first wireframe to a site or app people can use without thinking.",
    tags: ["UI/UX", "Web design", "Development"],
    image: images.serviceInterfaces,
    alt: "Three floating phones on an orange wall",
  },
  {
    title: "Campaigns and social",
    description: "One loud idea, cut to fit every feed, screen and street.",
    tags: ["Ad campaigns", "Social posts", "Reels"],
    image: images.serviceCampaigns,
    alt: "A wall of speakers with one glowing orange",
  },
  {
    title: "Motion and 3D",
    description: "Movement and depth for products, logos and films.",
    tags: ["Motion graphics", "Product renders", "Animation"],
    image: images.serviceMotion,
    alt: "A bouncing ball shown at nine moments",
  },
];
