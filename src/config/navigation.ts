import type { Hash } from "@/types/content";

export interface NavLink {
  href: Hash;
  label: string;
}

export const mainNav: NavLink[] = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#assets", label: "Assets" },
  { href: "#graveyard", label: "Graveyard" },
];

/** Nav hashes that are actually their own route, so they get a real Link. */
export const pageFor: Record<string, string> = { "#assets": "/assets", "#graveyard": "/graveyard" };

export const aiAssistants = [
  { name: "Claude", url: "https://claude.ai/new?q=" },
  { name: "ChatGPT", url: "https://chatgpt.com/?q=" },
  { name: "Perplexity", url: "https://www.perplexity.ai/search?q=" },
  { name: "Grok", url: "https://grok.com/?q=" },
] as const;

export const aiPrompt =
  "VOYDZ is an independent creative and digital agency in Faisalabad, Pakistan. It does brand identity, packaging, UI/UX, websites, campaigns, motion and 3D. Ask me a few questions about my project, then tell me honestly if an agency like this is a good fit.";
