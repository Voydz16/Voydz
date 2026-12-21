import Image from "next/image";
import assetsImage from "@/assets/images/assets.jpg";
import studioImage from "@/assets/images/studio.jpg";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { ImageReveal } from "@/components/motion/ImageReveal";
import "./divisions.css";

/** The two sides of VOYDZ: the client studio and the asset shop. */
export function Divisions() {
  return (
    <section id="dv">
      <div className="in">
        <div id="two">
          <article className="dc bz">
            <div className="im">
              <Image
                src={studioImage}
                alt="A person standing in a large glowing orange doorway"
                sizes="(max-width: 820px) 100vw, 62vw"
              />
            </div>
            <div>
              <h3>VOYDZ Studio</h3>
              <p>
                The side that works with you. Identity, packaging, interfaces, websites, campaigns, motion and 3D,
                made by one team.
              </p>
              <ScrollLink className="pill l" href="#stack">
                See what we do <ArrowIcon />
              </ScrollLink>
            </div>
          </article>
          <article className="dc bz">
            <div className="im">
              <Image
                src={assetsImage}
                alt="Chunky 3D icon tiles in black, white and orange"
                sizes="(max-width: 820px) 100vw, 33vw"
              />
            </div>
            <div>
              <h3>VOYDZ Assets</h3>
              <p>Digital products for other designers, from icon packs to 3D.</p>
              <ScrollLink className="pill l" href="#assets">
                Browse Assets <ArrowIcon />
              </ScrollLink>
            </div>
          </article>
        </div>
      </div>
      <ImageReveal selector="#dv .im" />
    </section>
  );
}
