/**
 * Images served from `/public/images`. Intrinsic sizes are recorded so
 * next/image can reserve space before an image loads (no layout shift).
 * When adding or replacing an image, update its width and height here.
 */

export interface SiteImage {
  src: string;
  width: number;
  height: number;
}

const image = (path: string, width: number, height: number): SiteImage => ({
  src: `/images/${path}`,
  width,
  height,
});

export const images = {
  hero: image("hero/hero.jpg", 1600, 1307),
  studio: image("divisions/studio.jpg", 1400, 800),
  assetsDivision: image("divisions/assets.jpg", 900, 900),
  serviceBrand: image("services/brand.jpg", 1200, 900),
  servicePackaging: image("services/packaging.jpg", 1200, 900),
  serviceInterfaces: image("services/interfaces.jpg", 1200, 900),
  serviceCampaigns: image("services/campaigns.jpg", 1200, 900),
  serviceMotion: image("services/motion.jpg", 1200, 900),
  workCafeWest: image("work/cafe-west.jpg", 1200, 900),
  workSmash: image("work/smash.jpg", 1200, 900),
  workSolora: image("work/solora.jpg", 1200, 900),
  processStep1: image("process/step-1.jpg", 1200, 1080),
  processStep2: image("process/step-2.jpg", 1200, 1080),
  processStep3: image("process/step-3.jpg", 1200, 1080),
  processStep4: image("process/step-4.jpg", 1200, 1080),
  assetIconPacks: image("assets/icon-packs.jpg", 1600, 800),
  assetTemplates: image("assets/templates.jpg", 1600, 800),
  asset3d: image("assets/3d-assets.jpg", 1600, 800),
  teamStrategy: image("team/strategy.jpg", 720, 900),
  teamDesign: image("team/design.jpg", 720, 900),
  teamTechnology: image("team/technology.jpg", 720, 900),
  teamStorytelling: image("team/storytelling.jpg", 720, 900),
  pillarSprite: image("footer/pillar-sprite.webp", 6600, 1080),
} as const satisfies Record<string, SiteImage>;
