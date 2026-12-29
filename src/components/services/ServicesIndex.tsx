import Image from "next/image";
import Link from "next/link";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { images, type SiteImage } from "@/config/images";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import { FallThroughMotion, type Circle } from "./FallThroughMotion";
import { Closing } from "./Closing";
import { Deliverables } from "./Deliverables";
import { ProcessCards } from "./parts";
import { StartingPoint } from "./StartingPoint";
import "./fall-through.css";
import "./more.css";

/** The circle in each picture that leads to the next one, in picture pixels. */
const introCircle: Circle = { x: 600, y: 440, rx: 190, ry: 190 };
const serviceCircles: Record<string, Circle> = {
  "brand-design": { x: 389, y: 409, rx: 37, ry: 24 },
  packaging: { x: 497, y: 183, rx: 123, ry: 123 },
  "interfaces-websites": { x: 99, y: 285, rx: 49, ry: 46 },
  "campaigns-social": { x: 585, y: 432, rx: 168, ry: 176 },
  "motion-3d": { x: 878, y: 288, rx: 93, ry: 93 },
};

const sentence = (tags: string[]) => tags.map((tag, i) => (i ? tag.toLowerCase() : tag)).join(", ");

/** Each quick-pick name, pointed at the service page that actually covers it. */
const serviceSlugFor: Record<string, string> = {
  "Brand identity": "brand-design",
  Packaging: "packaging",
  "Graphic design": "brand-design",
  "UI/UX": "interfaces-websites",
  Websites: "interfaces-websites",
  Campaigns: "campaigns-social",
  Social: "campaigns-social",
  Motion: "motion-3d",
  "3D": "motion-3d",
};

interface LayerProps {
  image: SiteImage;
  alt: string;
  circle: Circle;
  first?: boolean;
}

function Layer({ image, alt, circle, first }: LayerProps) {
  return (
    <div className={first ? "ft-layer first" : "ft-layer"} data-circle={JSON.stringify(circle)}>
      {/* Unoptimized: the zoom needs every pixel of the original. */}
      <Image src={image} alt={alt} unoptimized loading="eager" fetchPriority={first ? "high" : "auto"} />
    </div>
  );
}

/**
 * /services: full-screen pictures, one per service. Scrolling zooms into the
 * circle in each picture, and the next service is waiting inside it.
 * Pictures and words alternate so the reduced-motion layout reads in order.
 */
export function ServicesIndex() {
  const stops = ["Start", ...servicePages.map((service) => service.title), "Choose a service"];

  return (
    <main className="ft-page">
      <section className="ft" id="ft" aria-label="All services">
        <div className="ft-stage">
          <Layer
            image={images.processStep4}
            alt="A black sphere ringed with orange light over dark dunes"
            circle={introCircle}
            first
          />
          <div className="ft-tx first">
            <h1>Every service leads into the next</h1>
            <div>
              <p>Five kinds of work from one team, so your brand, your box and your website belong together.</p>
              <p className="ft-sub">Scroll to go in.</p>
            </div>
          </div>

          {servicePages.map((service) => (
            <div className="ft-pair" key={service.slug}>
              <Layer image={service.image} alt={service.alt} circle={serviceCircles[service.slug]} />
              <div className="ft-tx">
                <h2>{service.title}</h2>
                <div>
                  <p>{service.summary}</p>
                  <p className="ft-sub">{sentence(service.tags)}</p>
                  <ScrollLink className="pill l" href="#book" need={service.need}>
                    Start here <ArrowIcon />
                  </ScrollLink>
                </div>
              </div>
            </div>
          ))}

          <div className="ft-layer end" />
          <div className="ft-tx last">
            <h2>Which one do you need?</h2>
            <div>
              {services.map(({ name }) => (
                <Link key={name} href={`/services/${serviceSlugFor[name]}`}>
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div className="ft-dots">
            {stops.map((label) => (
              <button key={label} type="button" aria-label={label} />
            ))}
          </div>
        </div>
      </section>
      <FallThroughMotion />
      {/* <ProcessCards /> */}
      <Deliverables />
      <StartingPoint />
      <Closing />
      <HeadingReveal />
    </main>
  );
}
