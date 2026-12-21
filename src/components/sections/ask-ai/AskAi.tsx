import { EntranceMotion } from "@/components/motion/EntranceMotion";
import { ArrowIcon } from "@/components/ui/icons";
import { aiAssistants, aiPrompt } from "@/config/navigation";
import "./ask-ai.css";

const query = encodeURIComponent(aiPrompt);

export function AskAi() {
  return (
    <aside id="ai" className="bz">
      <h3>Ask an AI if we’re a fit</h3>
      <p>Opens with a question about VOYDZ already written. You can change it before you send.</p>
      <div id="ais">
        {aiAssistants.map((ai) => (
          <a key={ai.name} className="pill l" target="_blank" rel="noopener" href={ai.url + query}>
            {ai.name} <ArrowIcon />
          </a>
        ))}
      </div>
      <EntranceMotion
        targets="#ais .pill"
        trigger="#ais"
        start="top 95%"
        vars={{ y: 40, opacity: 0, stagger: 0.06, duration: 0.6, ease: "back.out(1.8)", clearProps: "all" }}
      />
    </aside>
  );
}
