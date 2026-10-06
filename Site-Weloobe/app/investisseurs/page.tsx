import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Roadmap } from "@/components/sections/Roadmap";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FounderAvatar } from "@/components/visuals/FounderAvatar";
import { SynergyLoop } from "@/components/visuals/SynergyLoop";
import { investorsPage as page } from "@/data/investors";
import { team } from "@/data/home";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/investisseurs/" },
  openGraph: { title: `${page.meta.title} | ${site.name}`, description: page.meta.description, url: "/investisseurs/" },
};

// Bento de 7 cellules sur 3 colonnes : 1+2 / 1+1+1 / 2+1.
const summaryLayout: Record<string, string> = {
  probleme: "bg-paper",
  solution: "md:col-span-2 bg-night text-cream",
  marche: "bg-paper",
  levee: "bg-green text-cream",
  cible: "bg-paper",
  cofondateurs: "md:col-span-2 bg-paper",
  ambition: "bg-gold text-night",
};

const summaryText: Record<string, string> = {
  solution: "text-mist",
  levee: "text-mist",
  ambition: "text-night",
};

export default function InvestorsPage() {
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} cta={page.hero.primary} />

      {/* Résumé exécutif */}
      <section aria-labelledby="resume-title" className="on-light bg-cream py-20 md:py-28">
        <div className="container-site">
          <SectionTitle id="resume-title">{page.summaryTitle}</SectionTitle>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {page.summary.map((item, i) => (
              <Reveal
                as="li"
                key={item.key}
                delay={(i % 3) * 0.08}
                className={`rounded-2xl p-7 md:p-8 ${summaryLayout[item.key]} ${
                  summaryLayout[item.key].includes("bg-paper") ? "border border-line" : ""
                }`}
              >
                <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
                <p className={`mt-4 max-w-[52ch] text-base leading-relaxed ${summaryText[item.key] ?? "text-muted"}`}>
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Pourquoi maintenant */}
      <section aria-labelledby="timing-title" className="on-light bg-paper py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionTitle id="timing-title">{page.timingTitle}</SectionTitle>
          <ol className="grid gap-8 sm:grid-cols-2">
            {page.timing.map((reason, i) => (
              <Reveal as="li" key={reason} delay={(i % 2) * 0.08} className="border-t-2 border-night/80 pt-5">
                <span className="font-display text-sm font-bold text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-base leading-relaxed text-ink">{reason}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Modèle économique */}
      <section aria-labelledby="modele-title" className="bg-night py-20 text-cream md:py-28">
        <div className="container-site">
          <SectionTitle id="modele-title" tone="light">
            {page.modelTitle}
          </SectionTitle>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate">{page.modelText}</p>

          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {page.streams.map((stream, i) => (
              <Reveal as="li" key={stream.title} delay={i * 0.08} className="flex flex-col rounded-2xl border border-night-line bg-night-card p-7 md:p-8">
                <h3 className="text-xl font-bold text-cream">{stream.title}</h3>
                <p className="mt-2 text-[15px] leading-snug text-slate">{stream.detail}</p>
                <p className="mt-8 text-xs uppercase tracking-wider text-slate">{page.marginLabel}</p>
                <p className="font-display text-5xl font-bold tracking-tight text-gold">{stream.margin}</p>
                <ul className="mt-6 space-y-2 border-t border-night-line pt-5 text-[15px] text-mist">
                  {stream.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>

          <div className="mt-20 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl font-bold text-cream md:text-3xl">{page.loopTitle}</h3>
              <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-slate">{page.loopText}</p>
            </div>
            <SynergyLoop steps={page.loop} ariaLabel={page.loopAria} centerLabel={page.loopCenter} />
          </div>
        </div>
      </section>

      <Roadmap title={page.roadmapTitle} detailed />

      {/* Profil du fondateur */}
      <section aria-labelledby="fondateur-title" className="on-light bg-paper py-20 md:py-28">
        <div className="container-site">
          <SectionTitle id="fondateur-title">{page.founderTitle}</SectionTitle>
          <div className="mt-14 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <div className="relative grid aspect-[4/5] max-w-sm place-items-center overflow-hidden rounded-2xl bg-night">
                <FounderAvatar initials={team.founder.initials} className="w-[44%]" />
              </div>
              <p className="mt-6 text-2xl font-bold text-night">{page.founder.name}</p>
              <p className="text-green">{page.founder.role}</p>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{page.founder.location}</p>
              <a
                href={site.founderLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-display text-[15px] font-bold text-green hover:underline"
              >
                {page.founder.linkedinLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
              </a>
            </div>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {page.founder.groups.map((group) => (
                <div key={group.title} className="border-t-2 border-night/80 pt-5">
                  <dt className="font-display text-lg font-bold text-night">{group.title}</dt>
                  {group.items.map((item) => (
                    <dd key={item} className="mt-3 text-[15px] leading-relaxed text-muted">
                      {item}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-16 text-sm text-muted">{page.exchangeNote}</p>
        </div>
      </section>

      <CtaBand showInvestorLink={false} />
    </>
  );
}
