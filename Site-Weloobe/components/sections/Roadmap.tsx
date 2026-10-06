import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { roadmap } from "@/data/home";

type RoadmapProps = {
  title?: string;
  /** Ajoute les jalons réservés au dossier investisseur (preuve de concept, série A). */
  detailed?: boolean;
  className?: string;
};

export function Roadmap({ title = roadmap.title, detailed = false, className = "bg-cream" }: RoadmapProps) {
  return (
    <section aria-labelledby="roadmap-title" className={`on-light py-20 md:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle id="roadmap-title">{title}</SectionTitle>

        <ol className="relative mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8">
          {/* Ligne or vers vert : verticale sur mobile, horizontale dès md */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-2 w-[3px] rounded-full bg-gradient-to-b from-gold to-green md:bottom-auto md:left-0 md:right-0 md:top-[10px] md:h-[3px] md:w-auto md:bg-gradient-to-r"
          />
          {roadmap.milestones.map((m, i) => {
            const points = detailed ? [...m.points, ...m.investorPoints] : m.points;
            return (
              <Reveal as="li" key={m.period} delay={i * 0.12} className="relative pl-12 md:pl-0">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 size-6 rounded-full border-[5px] border-cream md:relative md:block ${
                    i === 0 ? "bg-gold" : i === 1 ? "bg-[#7b8a44]" : "bg-green"
                  } shadow-[0_0_0_1px_rgba(14,24,34,0.12)]`}
                />
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-gold-ink md:mt-8">{m.period}</p>
                <h3 className="mt-2 text-2xl font-bold text-night">{m.title}</h3>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-snug text-muted">
                  {points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-night/40" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 inline-block rounded-full bg-green px-4 py-2 font-display text-sm font-bold text-cream">{m.target}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
