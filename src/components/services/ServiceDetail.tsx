import Image from "next/image";
import Link from "next/link";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SplitHeading } from "@/components/ui/SplitText";
import { projects } from "@/content/projects";
import { servicePages, type ServicePage } from "@/content/service-pages";
import { PageTitle, ProcessCards, ServiceCta } from "./parts";
import "./services.css";

const number = (i: number) => String(i + 1).padStart(2, "0");

/** One service: what it covers, related work, how we work, FAQ and the next service. */
export function ServiceDetail({ service }: { service: ServicePage }) {
  const index = servicePages.indexOf(service);
  const next = servicePages[(index + 1) % servicePages.length];
  const related = projects.filter((project) => service.workNeeds.includes(project.need));
  const work = related.length ? related : projects;

  return (
    <main className="svp">
      {/* ---------- Hero ---------- */}
      <section className="svp-hero">
        <div className="in">
          <nav className="svp-crumbs" aria-label="Breadcrumb">
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{number(index)}</span>
          </nav>
          <PageTitle text={service.title} />
          <div className="svp-hero-row">
            <p className="svp-intro">{service.intro}</p>
            <div className="svp-hero-side">
              <ul className="svp-chips" aria-label="Includes">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="ab">
                <ScrollLink className="pill" href="#book" need={service.need}>
                  Get in touch <ArrowIcon />
                </ScrollLink>
                <a className="pill l" href="#svp-make">
                  What’s included
                </a>
              </div>
            </div>
          </div>
          <div className="svp-cover bz">
            <div className="im">
              <Image src={service.image} alt={service.alt} sizes="(max-width: 1600px) 94vw, 1500px" preload />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we make ---------- */}
      <section className="svp-make" id="svp-make">
        <div className="in">
          <div className="svp-head">
            <SplitHeading text="What we make" />
            <p className="mut">{service.summary}</p>
          </div>
          <div className="svp-feats">
            {service.offerings.map((item, i) => (
              <article key={item.title} className={i % 2 ? "svp-feat rev" : "svp-feat"}>
                <div className="svp-feat-tx">
                  <span className="svp-feat-n">{number(i)}</span>
                  <h3>{item.title}</h3>
                  <p className="mut">{item.text}</p>
                </div>
                <div className="im">
                  <Image src={item.image} alt="" sizes="(max-width: 820px) 94vw, 46vw" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Selected work ---------- */}
      <section className="svp-work">
        <div className="in">
          <div className="svp-head">
            <SplitHeading text={related.length ? "Selected work" : "Recent work"} />
            <ScrollLink className="pill l" href="#work">
              All projects <ArrowIcon />
            </ScrollLink>
          </div>
          <div className="svp-work-grid">
            <article className="svp-proj-feat">
              <div className="im">
                <Image src={work[0].image} alt={work[0].alt} sizes="(max-width: 1000px) 94vw, 60vw" />
              </div>
              <dl className="svp-proj-feat-meta">
                {work[0].meta.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="svp-proj-feat-ov">
                <span className="svp-eyebrow">Featured project</span>
                <h3>{work[0].title}</h3>
                <p>{work[0].description}</p>
              </div>
            </article>
            {work.length > 1 && (
              <div className="svp-proj-mini-list">
                {work.slice(1, 3).map((project) => (
                  <article key={project.title} className="svp-proj-mini">
                    <div className="im">
                      <Image src={project.image} alt={project.alt} sizes="(max-width: 820px) 94vw, 480px" />
                    </div>
                    <div className="svp-proj-mini-ov">
                      <h4>{project.title}</h4>
                      <p>{project.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      <ProcessCards />

      {/* ---------- Built for ---------- */}
      <section className="svp-stages">
        <div className="in">
          <SplitHeading text="Built for every stage" />
          <div className="svp-stage-grid">
            {service.stages.map((stage, i) => (
              <div key={stage.title} className="svp-stage">
                <span className="svp-stage-n">{number(i)}</span>
                <h3>{stage.title}</h3>
                <p className="mut">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="svp-faq">
        <div className="in">
          <SplitHeading text="FAQ" />
          <div className="svp-faq-list">
            {service.faq.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                  <span className="svp-plus" aria-hidden="true" />
                </summary>
                <p className="mut">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta
        title="Have something to make?"
        text={`Tell us about it and we’ll come back with how we’d approach your ${service.title.toLowerCase()}.`}
        need={service.need}
      />

      {/* ---------- Next service ---------- */}
      <section className="svp-next">
        <div className="in">
          <Link href={`/services/${next.slug}`} className="svp-next-link">
            <span className="svp-next-label">Next service · {number(servicePages.indexOf(next))}</span>
            <span className="svp-next-main">
              <span className="svp-next-img im" aria-hidden="true">
                <Image src={next.image} alt="" sizes="(max-width: 820px) 72px, 110px" />
              </span>
              <span className="svp-next-title">{next.title}</span>
            </span>
            <span className="svp-next-go" aria-hidden="true">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <ImageReveal selector=".svp-feat .im" />
      <ImageReveal selector=".svp-proj-feat .im" />
      <HeadingReveal />
    </main>
  );
}
