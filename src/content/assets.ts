import icons from "@/assets/images/icons.jpg";
import shapes from "@/assets/images/shapes.jpg";
import svc3 from "@/assets/images/svc3.jpg";
import templates from "@/assets/images/templates.jpg";
import type { AssetProduct } from "@/types/content";

export const assetProducts: AssetProduct[] = [
  {
    title: "Icon packs",
    description: "Sets drawn on one grid, so every icon looks like it belongs next to the others.",
    image: icons,
    alt: "A wall of 3D icon tiles",
  },
  {
    title: "Templates",
    description: "Layouts for decks, posters and posts, ready to fill with your own content.",
    image: templates,
    alt: "Printed layouts fanned in a row",
  },
  {
    title: "3D assets",
    description: "Clean shapes and objects to drop straight into your own scenes.",
    image: shapes,
    alt: "A still life of simple 3D shapes",
  },
  {
    title: "Mockups",
    description: "Scenes that put your design on a real object.",
    image: svc3,
    alt: "Three phone mockups",
  },
];
