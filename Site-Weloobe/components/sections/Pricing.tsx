"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TrainingVisual } from "@/components/visuals/TrainingVisual";
import { pricing } from "@/data/pricing";

type TabId = (typeof pricing.tabs)[number]["id"];

export function Pricing() {
  const [active, setActive] = useState<TabId>("abonnements");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  // Navigation clavier du tablist (flèches, Début, Fin), selon le modèle WAI-ARIA.
  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = pricing.tabs.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    setActive(pricing.tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="tarifs" aria-labelledby="tarifs-title" className="on-light bg-cream py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionTitle id="tarifs-title">{pricing.title}</SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-muted">{pricing.text}</p>
          </div>

          <div role="tablist" aria-label="Catégories de tarifs" className="inline-flex self-start rounded-full border border-line bg-paper p-1.5 lg:self-auto">
            {pricing.tabs.map((tab, i) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2.5 font-display text-[13px] font-bold transition-colors sm:px-5 sm:text-sm ${
                    selected ? "text-cream" : "text-muted hover:text-night"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="pricing-tab"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-green"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Abonnements */}
        <div role="tabpanel" id="panel-abonnements" aria-labelledby="tab-abonnements" hidden={active !== "abonnements"} className="mt-12">
          <ul className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
            {pricing.subscriptions.map((plan) => (
              <li
                key={plan.name}
                className={`relative flex flex-col rounded-2xl p-8 ${
                  plan.featured
                    ? "bg-green text-cream shadow-[0_30px_60px_-30px_rgba(27,94,59,0.7)] lg:-my-4 lg:py-12"
                    : "border border-line bg-paper text-night"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 font-display text-xs font-bold text-night">
                    {pricing.featuredBadge}
                  </span>
                )}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className={`mt-1 text-[15px] ${plan.featured ? "text-mist" : "text-muted"}`}>{plan.audience}</p>
                <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-4xl font-bold tracking-tight">{plan.price}</span>
                  {plan.unit && <span className={`text-[15px] ${plan.featured ? "text-mist" : "text-muted"}`}>{plan.unit}</span>}
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px]">
                      <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-gold" : "text-green"}`} strokeWidth={2.5} />
                      <span className={plan.featured ? "text-cream" : "text-ink"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={pricing.cta.href}
                  variant={plan.featured ? "gold" : "outline-dark"}
                  icon={false}
                  className="mt-10 w-full"
                >
                  {pricing.cta.label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Agents IA */}
        <div role="tabpanel" id="panel-agents" aria-labelledby="tab-agents" hidden={active !== "agents"} className="mt-12">
          <ul className="grid gap-5 md:grid-cols-3">
            {pricing.agents.map((offer, i) => (
              <li key={offer.name} className="flex flex-col rounded-2xl border border-line bg-paper p-8">
                <span aria-hidden="true" className="flex gap-1.5">
                  {Array.from({ length: 3 }, (_, n) => (
                    <span key={n} className={`h-1.5 w-6 rounded-full ${n <= i ? "bg-green" : "bg-line"}`} />
                  ))}
                </span>
                <h3 className="mt-6 text-2xl font-bold text-night">{offer.name}</h3>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-night">
                  <span className="text-[15px] text-muted">{offer.prefix}</span>
                  <span className="font-display text-4xl font-bold tracking-tight">{offer.price}</span>
                  <span className="text-[15px] text-muted">{offer.unit}</span>
                </p>
                <p className="mt-6 flex-1 text-[15px] leading-relaxed text-muted">{offer.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Formations */}
        <div role="tabpanel" id="panel-formations" aria-labelledby="tab-formations" hidden={active !== "formations"} className="mt-12">
          <div className="grid overflow-hidden rounded-2xl bg-night lg:grid-cols-[1fr_1.1fr]">
            <div className="min-h-[300px] p-8 md:p-12">
              {active === "formations" && <TrainingVisual />}
            </div>
            <div className="bg-paper p-8 md:p-12">
              <p className="max-w-[46ch] text-lg leading-relaxed text-muted">{pricing.trainingIntro}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {pricing.trainings.map((t) => (
                  <li key={t.name} className="rounded-2xl border border-line bg-cream p-5">
                    <p className="font-display text-lg font-bold text-night">{t.name}</p>
                    <p className="text-sm text-muted">{t.duration}</p>
                    <p className="mt-4 font-display text-2xl font-bold tracking-tight text-green">{t.price}</p>
                    {t.unit && <p className="text-sm text-muted">{t.unit}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">{pricing.note}</p>
      </div>
    </section>
  );
}
