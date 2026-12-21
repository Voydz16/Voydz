import team1 from "@/assets/images/team1.jpg";
import team2 from "@/assets/images/team2.jpg";
import team3 from "@/assets/images/team3.jpg";
import team4 from "@/assets/images/team4.jpg";
import type { TeamMember } from "@/types/content";

export const team: TeamMember[] = [
  { discipline: "Strategy", skills: ["Research", "Positioning"], image: team1 },
  { discipline: "Design", skills: ["Identity", "Interface"], image: team2 },
  { discipline: "Technology", skills: ["Web", "Product"], image: team3 },
  { discipline: "Storytelling", skills: ["Motion", "Film"], image: team4 },
];
