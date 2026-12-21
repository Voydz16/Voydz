import Image from "next/image";
import { EntranceMotion } from "@/components/motion/EntranceMotion";
import { SplitHeading } from "@/components/ui/SplitText";
import { team } from "@/content/team";
import "./team.css";

export function Team() {
  return (
    <section id="team">
      <div className="in">
        <SplitHeading text="The team behind the void" />
        <p>We’re a group of creatives in Faisalabad, and each of us pulls the work in a different direction.</p>
        <div id="tm">
          {team.map((member) => (
            <article key={member.discipline} className="tc bz">
              <div className="im">
                <Image
                  src={member.image}
                  alt={`Faceless figure standing in for the ${member.discipline.toLowerCase()} team`}
                  sizes="(max-width: 980px) 50vw, 25vw"
                />
              </div>
              <h3>{member.discipline}</h3>
              <ul>
                {member.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <EntranceMotion
        targets=".tc"
        trigger="#tm"
        start="top 86%"
        vars={{ y: 150, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power4.out", clearProps: "all" }}
      />
    </section>
  );
}
