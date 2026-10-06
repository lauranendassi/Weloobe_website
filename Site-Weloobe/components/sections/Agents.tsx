import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AgentFinanceVisual } from "@/components/visuals/AgentFinanceVisual";
import { AgentSalesVisual } from "@/components/visuals/AgentSalesVisual";
import { AgentSupportVisual } from "@/components/visuals/AgentSupportVisual";
import { agents } from "@/data/home";

const visuals = {
  support: AgentSupportVisual,
  sales: AgentSalesVisual,
  finance: AgentFinanceVisual,
} as const;

// La carte vedette (service client) occupe toute la largeur en format horizontal, les deux autres se partagent la rangée suivante.
const layout = {
  support: "md:col-span-2 lg:col-span-12 lg:flex-row",
  sales: "lg:col-span-6",
  finance: "lg:col-span-6",
} as const;

const visualBg = {
  support: "bg-[radial-gradient(120%_90%_at_0%_0%,rgba(27,94,59,0.55),transparent_60%)] lg:w-[58%] lg:flex-none lg:border-b-0 lg:border-r",
  sales: "bg-[radial-gradient(100%_100%_at_100%_0%,rgba(212,168,75,0.14),transparent_60%)]",
  finance: "bg-[radial-gradient(100%_100%_at_0%_100%,rgba(27,94,59,0.4),transparent_60%)]",
} as const;

export function Agents() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="bg-night py-20 text-cream md:py-28">
      <div className="container-site">
        <div className="max-w-3xl">
          <Eyebrow tone="light">{agents.eyebrow}</Eyebrow>
          <SectionTitle id="agents-title" tone="light" className="mt-5">
            {agents.title}
          </SectionTitle>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate">{agents.text}</p>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {agents.items.map((agent, i) => {
            const Visual = visuals[agent.key];
            return (
              <Reveal
                as="li"
                key={agent.key}
                delay={i * 0.08}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-night-line bg-night-card transition-colors duration-500 hover:border-gold/50 ${layout[agent.key]}`}
              >
                <div className={`flex flex-1 flex-col border-b border-night-line ${visualBg[agent.key]}`}>
                  <Visual />
                </div>
                <div className={`p-6 sm:p-8 ${agent.key === "support" ? "lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:p-12" : ""}`}>
                  <h3 className="text-xl font-bold text-cream md:text-2xl">{agent.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-slate">{agent.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Domaines">
                    {agent.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-night-line px-3 py-1 text-xs text-mist">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>

        {/* Méthode en 5 étapes */}
        <div className="mt-20 md:mt-28">
          <h3 className="text-2xl font-bold text-cream md:text-3xl">{agents.methodTitle}</h3>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[23px] top-6 w-px bg-gradient-to-b from-gold to-green md:bottom-auto md:left-6 md:right-[calc(20%-1.2rem-24px)] md:top-[23px] md:h-px md:w-auto md:bg-gradient-to-r"
            />
            {agents.method.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="relative flex gap-5 md:flex-col md:gap-0">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-gold bg-night font-display text-lg font-bold text-gold">
                  {i + 1}
                </span>
                <div className="md:mt-6">
                  <p className="font-display text-lg font-bold text-cream">{step.title}</p>
                  <p className="mt-1 text-[15px] text-slate">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
