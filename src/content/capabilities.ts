import svc1 from "@/assets/images/svc1.jpg";
import svc2 from "@/assets/images/svc2.jpg";
import svc3 from "@/assets/images/svc3.jpg";
import svc4 from "@/assets/images/svc4.jpg";
import svc5 from "@/assets/images/svc5.jpg";
import type { Capability } from "@/types/content";

export const capabilities: Capability[] = [
  {
    title: "Brand and graphic design",
    description: "The mark, the type, the colours and the rules that keep them together.",
    tags: ["Logos", "Guidelines", "Print", "Stationery"],
    image: svc1,
    alt: "Black, white and orange cards fanned out",
  },
  {
    title: "Packaging",
    description: "Structure and surface designed together, so the box says something before it’s opened.",
    tags: ["Boxes", "Labels", "Mockups"],
    image: svc2,
    alt: "An open black box with a white sphere inside",
  },
  {
    title: "Interfaces and websites",
    description: "From first wireframe to a site or app people can use without thinking.",
    tags: ["UI/UX", "Web design", "Development"],
    image: svc3,
    alt: "Three floating phones on an orange wall",
  },
  {
    title: "Campaigns and social",
    description: "One loud idea, cut to fit every feed, screen and street.",
    tags: ["Ad campaigns", "Social posts", "Reels"],
    image: svc4,
    alt: "A wall of speakers with one glowing orange",
  },
  {
    title: "Motion and 3D",
    description: "Movement and depth for products, logos and films.",
    tags: ["Motion graphics", "Product renders", "Animation"],
    image: svc5,
    alt: "A bouncing ball shown at nine moments",
  },
];
