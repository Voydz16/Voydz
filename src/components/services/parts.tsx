import { Fragment } from "react";
import { ServiceStack } from "@/components/sections/service-stack/ServiceStack";
import { SplitHeading } from "@/components/ui/SplitText";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { approachSteps } from "@/content/process";

/** Page heading whose words rise in one after another on load. */
export function PageTitle({ text }: { text: string }) {
  return (
    <h1 className="svp-h1">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="sp">
            <i style={{ animationDelay: `${0.08 + i * 0.06}s` }}>{word}</i>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

/** Our approach: the four steps as stacking cards. */
export function ProcessCards() {
  return (
    <ServiceStack title="Our approach" items={approachSteps.map(({ text, ...step }) => ({ ...step, description: text }))} />
  );
}

interface ServiceCtaProps {
  title: string;
  text: string;
  /** Service pre-selected in the booking form. */
  need?: string;
}

/** Closing call to action, leading to the booking form on the home page. */
export function ServiceCta({ title, text, need }: ServiceCtaProps) {
  return (
    <section className="svp-cta">
      <div className="in">
        <div className="svp-cta-box bz dk">
          <SplitHeading text={title} />
          <p>{text}</p>
          <div className="ab">
            <ScrollLink className="pill l" href="#book" need={need}>
              Book a call <ArrowIcon />
            </ScrollLink>
            <ScrollLink className="pill" href="#ai">
              Ask an AI about us
            </ScrollLink>
          </div>
        </div>
      </div>
    </section>
  );
}
