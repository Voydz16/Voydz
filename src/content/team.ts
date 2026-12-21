import { images } from "@/config/images";
import type { TeamMember } from "@/types/content";

export const team: TeamMember[] = [
  { discipline: "Strategy", skills: ["Research", "Positioning"], image: images.teamStrategy },
  { discipline: "Design", skills: ["Identity", "Interface"], image: images.teamDesign },
  { discipline: "Technology", skills: ["Web", "Product"], image: images.teamTechnology },
  { discipline: "Storytelling", skills: ["Motion", "Film"], image: images.teamStorytelling },
];
