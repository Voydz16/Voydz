import { images, type SiteImage } from "@/config/images";

export interface ServiceOffering {
  title: string;
  text: string;
  image: SiteImage;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  title: string;
  /** One line for lists and the navbar dropdown. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  tags: string[];
  image: SiteImage;
  alt: string;
  /** Service pre-selected in the booking form. */
  need: string;
  /** Booking-form services whose projects count as related work. */
  workNeeds: string[];
  offerings: ServiceOffering[];
  /** Who it suits, by stage. */
  stages: { title: string; text: string }[];
  faq: ServiceFaq[];
}

/** Questions every service shares, appended after the service's own. */
const sharedFaq: ServiceFaq[] = [
  {
    question: "What do you need from me to start?",
    answer:
      "A short call and whatever already exists: old files, examples you like, examples you don’t. If you’re starting from nothing, that’s fine too.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. We work remotely across time zones, and the booking form shows our times next to yours so calls are easy to plan.",
  },
];

export const servicePages: ServicePage[] = [
  {
    slug: "brand-design",
    title: "Brand and graphic design",
    summary: "The mark, the type, the colours and the rules that keep them together.",
    intro:
      "A brand is the set of choices people recognise before they read your name. We design the mark, the type and the colour, then write the rules so everyone who touches the brand keeps it consistent.",
    tags: ["Logos", "Guidelines", "Print", "Stationery"],
    image: images.serviceBrand,
    alt: "Black, white and orange cards fanned out",
    need: "Brand identity",
    workNeeds: ["Brand identity"],
    offerings: [
      { title: "Logos and marks", text: "A mark that works at favicon size and on a billboard.", image: images.serviceBrand },
      { title: "Brand guidelines", text: "Type, colour and layout rules your team can actually follow.", image: images.assetTemplates },
      { title: "Print and stationery", text: "Cards, letterheads and posters that feel like one family.", image: images.workCafeWest },
      { title: "Rebrands", text: "Keep what people already know, fix what holds you back.", image: images.teamStrategy },
    ],
    stages: [
      { title: "New businesses", text: "A name and a look ready before launch day." },
      { title: "Growing brands", text: "A system that holds up as more people make things." },
      { title: "Established companies", text: "A careful refresh without losing recognition." },
    ],
    faq: [
      {
        question: "Can you work with a logo I already have?",
        answer: "Yes. We often keep a recognisable mark and rebuild the system around it: type, colour and how it’s used.",
      },
      {
        question: "What files do I get at the end?",
        answer: "Every logo version in vector and web formats, the colour and type specs, and a guideline document.",
      },
    ],
  },
  {
    slug: "packaging",
    title: "Packaging",
    summary: "Structure and surface designed together, so the box says something before it’s opened.",
    intro:
      "Packaging is the part of the brand people hold. We design the structure and the surface together, test them as real mockups, and prepare files your printer can run without guessing.",
    tags: ["Boxes", "Labels", "Mockups"],
    image: images.servicePackaging,
    alt: "An open black box with a white sphere inside",
    need: "Packaging",
    workNeeds: ["Packaging", "Brand identity"],
    offerings: [
      { title: "Boxes and cartons", text: "Structure, unboxing and print finish planned as one.", image: images.servicePackaging },
      { title: "Labels", text: "Bottles, jars and pouches that read clearly on a shelf.", image: images.asset3d },
      { title: "Product mockups", text: "See the pack in 3D before anything goes to print.", image: images.serviceMotion },
      { title: "Range systems", text: "One layout that stretches across flavours and sizes.", image: images.assetIconPacks },
    ],
    stages: [
      { title: "First product", text: "A pack that earns a place next to bigger names." },
      { title: "Growing ranges", text: "New products added without the shelf looking messy." },
      { title: "Established brands", text: "A redesign that loyal customers still recognise." },
    ],
    faq: [
      {
        question: "Do you handle printing?",
        answer: "We prepare print-ready files and can talk to your printer, but printing itself is done by the printer you choose.",
      },
      {
        question: "Can I see the packaging before it’s printed?",
        answer: "Yes. We make realistic 3D mockups so you can check every side before committing to a print run.",
      },
    ],
  },
  {
    slug: "interfaces-websites",
    title: "Interfaces and websites",
    summary: "From first wireframe to a site or app people can use without thinking.",
    intro:
      "Good interfaces make the next step obvious. We design and build websites and apps together, so the layout you approve is the one that ships, fast and accessible on every screen.",
    tags: ["UI/UX", "Web design", "Development"],
    image: images.serviceInterfaces,
    alt: "Three floating phones on an orange wall",
    need: "Websites",
    workNeeds: ["UI/UX", "Websites"],
    offerings: [
      { title: "Websites", text: "Designed and developed together, from layout to launch.", image: images.serviceInterfaces },
      { title: "Mobile apps", text: "Screens and flows where the next tap is obvious.", image: images.workSmash },
      { title: "Product redesigns", text: "Fix what confuses people without starting over.", image: images.workSolora },
      { title: "Design systems", text: "Components that keep a growing product consistent.", image: images.teamTechnology },
    ],
    stages: [
      { title: "Startups", text: "A clear first version that’s ready to learn from." },
      { title: "Growing products", text: "Better flows as features and users pile up." },
      { title: "Established businesses", text: "A modern site that brings in real enquiries." },
    ],
    faq: [
      {
        question: "Do you build the website as well as design it?",
        answer: "Yes. Design and development happen in the same team, so nothing gets lost between the mockup and the live site.",
      },
      {
        question: "Can I update the site myself afterwards?",
        answer: "Yes. We set up editing for the content you change often and show you how to use it.",
      },
    ],
  },
  {
    slug: "campaigns-social",
    title: "Campaigns and social",
    summary: "One loud idea, cut to fit every feed, screen and street.",
    intro:
      "A campaign works when one idea shows up everywhere people look. We find that idea, then shape it for every format: posts, reels, screens and print, without it losing its edge.",
    tags: ["Ad campaigns", "Social posts", "Reels"],
    image: images.serviceCampaigns,
    alt: "A wall of speakers with one glowing orange",
    need: "Campaigns",
    workNeeds: ["Campaigns", "Social"],
    offerings: [
      { title: "Campaign ideas", text: "One clear thought that can carry the whole launch.", image: images.serviceCampaigns },
      { title: "Social posts", text: "Templates and posts that still look like your brand.", image: images.assetTemplates },
      { title: "Reels and short video", text: "Motion cut for the first two seconds of a scroll.", image: images.teamStorytelling },
      { title: "Out of home", text: "Posters and screens that read from across the street.", image: images.processStep4 },
    ],
    stages: [
      { title: "Launches", text: "A first campaign that introduces you properly." },
      { title: "Seasonal pushes", text: "Fresh work for the moments that matter in your year." },
      { title: "Always-on social", text: "A steady system so posting doesn’t feel like a scramble." },
    ],
    faq: [
      {
        question: "Do you run the ads or manage our accounts?",
        answer: "We create the campaign and the content. Media buying and account management stay with you or your marketing partner.",
      },
      {
        question: "Can you make templates our team can reuse?",
        answer: "Yes. We build editable templates so your team can keep posting in the same style after we hand over.",
      },
    ],
  },
  {
    slug: "motion-3d",
    title: "Motion and 3D",
    summary: "Movement and depth for products, logos and films.",
    intro:
      "Motion shows how something works and 3D shows it before it exists. We animate logos and interfaces, and render products so they look real long before the first one is made.",
    tags: ["Motion graphics", "Product renders", "Animation"],
    image: images.serviceMotion,
    alt: "A bouncing ball shown at nine moments",
    need: "Motion",
    workNeeds: ["Motion", "3D"],
    offerings: [
      { title: "Logo animation", text: "A mark that knows how to arrive and how to leave.", image: images.serviceMotion },
      { title: "Product renders", text: "Your product seen from every side before it’s made.", image: images.asset3d },
      { title: "Interface motion", text: "Transitions that explain the app as people use it.", image: images.processStep2 },
      { title: "Short films", text: "Explainers and launch films with a clear story.", image: images.hero },
    ],
    stages: [
      { title: "Before launch", text: "Renders and films ready while the product is still in production." },
      { title: "Product teams", text: "Motion rules that make an app feel finished." },
      { title: "Brands", text: "Logo and campaign motion that ties everything together." },
    ],
    faq: [
      {
        question: "Do you need the physical product for 3D renders?",
        answer: "No. Drawings, measurements and photos are enough. We model the product and render it from any angle.",
      },
      {
        question: "What formats do you deliver motion in?",
        answer: "Whatever the destination needs: video files for social and web, or lightweight animation files for apps and sites.",
      },
    ],
  },
].map((page) => ({ ...page, faq: [...page.faq, ...sharedFaq] }));

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}
