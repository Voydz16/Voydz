import type { Service } from "@/types/content";

/** Starting points offered in the hero and the booking form. */
export const services: Service[] = [
  { name: "Brand identity", description: "A name, a mark and rules that hold up everywhere." },
  { name: "Packaging", description: "Boxes and labels people pick up before they read." },
  { name: "Graphic design", description: "Posters, print and layouts with one clear thing to say." },
  { name: "UI/UX", description: "Apps and products where the next step is obvious." },
  { name: "Websites", description: "Designed and developed together, from layout to launch." },
  { name: "Campaigns", description: "One idea, shaped for every place it has to live." },
  { name: "Social", description: "Posts and reels that still look like your brand." },
  { name: "Motion", description: "Logos, interfaces and stories that know how to move." },
  { name: "3D", description: "Your product, seen before it’s made." },
];

export const DEFAULT_NEED = "Not sure yet";
