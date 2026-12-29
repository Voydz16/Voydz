import { images } from "@/config/images";
import type { AssetProduct } from "@/types/content";

export const assetProducts: AssetProduct[] = [
  {
    title: "Icon packs",
    description: "Sets drawn on one grid, so every icon looks like it belongs next to the others.",
    image: images.assetIconPacks,
    alt: "A wall of 3D icon tiles",
  },
  {
    title: "Illustrations",
    description: "A consistent style of figures and scenes, built to mix and match across a product.",
    image: images.teamDesign,
    alt: "A person sketching layouts at a desk",
  },
  {
    title: "Logos",
    description: "Ready-made marks and logo kits for projects that need a start, not a blank page.",
    image: images.serviceBrand,
    alt: "Black, white and orange cards fanned out",
  },
  {
    title: "Templates",
    description: "Layouts for decks, posters and posts, ready to fill with your own content.",
    image: images.assetTemplates,
    alt: "Printed layouts fanned in a row",
  },
  {
    title: "3D assets",
    description: "Clean shapes and objects to drop straight into your own scenes.",
    image: images.asset3d,
    alt: "A still life of simple 3D shapes",
  },
  {
    title: "Mockups",
    description: "Scenes that put your design on a real object.",
    image: images.serviceInterfaces,
    alt: "Three phone mockups",
  },
];
