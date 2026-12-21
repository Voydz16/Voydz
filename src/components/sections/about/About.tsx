import { SplitWords } from "@/components/ui/SplitText";
import { AboutMotion } from "./AboutMotion";
import "./about.css";

const STATEMENT =
  "The name comes from void, the empty space before anything exists. Most people see nothing there. We see room for a brand nobody has seen before.";

export function About() {
  return (
    <section id="ab">
      <div className="in">
        <p id="say">
          <SplitWords text={STATEMENT} />
        </p>
      </div>
      <AboutMotion />
    </section>
  );
}
