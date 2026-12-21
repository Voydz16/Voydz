import Image from "next/image";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SplitHeading } from "@/components/ui/SplitText";
import { projects } from "@/content/projects";
import { WorkMotion } from "./WorkMotion";
import "./work.css";

export function Work() {
  return (
    <section id="work">
      <div className="in" id="wk">
        <SplitHeading text="Selected work" />
        <p className="nt">Cover images are studio renders until final project shots go in.</p>
        {projects.map((project) => (
          <article key={project.title} className="pj">
            <div className="tx">
              <span className="ic" />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <dl>
                {project.meta.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="bt">
                <ScrollLink className="pill" href="#book" need={project.need}>
                  Start something like this <ArrowIcon />
                </ScrollLink>
              </div>
            </div>
            <div className="im">
              <Image src={project.image} alt={project.alt} sizes="(max-width: 820px) 100vw, 58vw" />
            </div>
          </article>
        ))}
      </div>
      <ImageReveal selector=".pj .im" />
      <WorkMotion />
    </section>
  );
}
