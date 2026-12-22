import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { About } from "@/components/sections/about/About";
import { AskAi } from "@/components/sections/ask-ai/AskAi";
import { AssetsCarousel } from "@/components/sections/assets/AssetsCarousel";
import { Booking } from "@/components/sections/booking/Booking";
import { Divisions } from "@/components/sections/divisions/Divisions";
import { Hero } from "@/components/sections/hero/Hero";
import { Pricing } from "@/components/sections/pricing/Pricing";
import { Process } from "@/components/sections/process/Process";
import { ServiceStack } from "@/components/sections/service-stack/ServiceStack";
import { Team } from "@/components/sections/team/Team";
import { Work } from "@/components/sections/work/Work";

export default function HomePage() {
  return (
    <main>
      <Hero />
      {/* <About /> */}
      {/* <Divisions />
      <ServiceStack /> */}
      <Work />
      <Process />
      <AssetsCarousel />
      <Pricing />
      <Team />
      <Booking />
      <AskAi />
      <HeadingReveal />
    </main>
  );
}
