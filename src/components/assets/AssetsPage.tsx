import Image from "next/image";
import { Closing } from "@/components/services/Closing";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { SplitHeading, SplitTitle } from "@/components/ui/SplitText";
import { images } from "@/config/images";
import { assetProducts } from "@/content/assets";
import "./assets-page.css";

const number = (i: number) => String(i + 1).padStart(2, "0");

/** /assets: every pack we make, shown together instead of one at a time. */
export function AssetsPage() {
  return (
    <main className="asp">
      {/* ---------- Hero ---------- */}
      <section className="asp-hero">
        <div className="in">
          <p className="asp-eyebrow">VOYDZ Assets</p>
          <SplitTitle text="Ready-made, not placeholder." className="asp-h1" />
          <p className="asp-intro">
            Icon packs, illustrations, logo kits, templates, 3D assets and mockups: the pieces we reach for
            ourselves, packaged for you to use today.
          </p>
          <div className="asp-cover bz">
            <div className="im">
              <Image src={images.assetIconPacks} alt="A wall of 3D icon tiles" sizes="(max-width: 1600px) 94vw, 1500px" preload />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Grid ---------- */}
      <section className="asp-grid-wrap">
        <div className="in">
          <div className="asp-head">
            <SplitHeading text="What's in the kit" />
            <p className="mut">Six packs, each built on one grid so nothing looks bolted on.</p>
          </div>
          <div className="asp-grid">
            {assetProducts.map((asset, i) => (
              <article key={asset.title} className="asp-card">
                <div className="im">
                  <Image src={asset.image} alt={asset.alt} sizes="(max-width: 820px) 94vw, 32vw" />
                </div>
                <span className="asp-card-n">{number(i)}</span>
                <div className="asp-card-tx">
                  <h3>{asset.title}</h3>
                  <p>{asset.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Closing />
      <HeadingReveal />
    </main>
  );
}
