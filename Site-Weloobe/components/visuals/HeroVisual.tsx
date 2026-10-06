"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CheckCheck, Mic, Ticket, Users, Zap } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { images } from "@/data/images";
import { heroChat } from "@/data/visuals";

const floatingIcons = { leads: Users, speed: Zap, ticket: Ticket } as const;

// Les cartes flottantes se posent sur les zones calmes du téléphone (en-tête, marges, barre de saisie)
// et restent dans le cadre pour éviter tout scroll horizontal.
const floatingPosition = {
  speed: "right-0 -top-3 sm:top-[3%]",
  leads: "left-0 top-[56%] hidden sm:flex",
  ticket: "left-0 bottom-[5%]",
} as const;

export function HeroVisual() {
  const reduce = useReducedMotion();

  if (images.hero) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </div>
    );
  }

  const bubbleDelay = (i: number) => 0.4 + i * 0.6;

  return (
    <figure aria-label={heroChat.label} className="relative mx-auto w-full max-w-[600px] py-4">
      {/* Téléphone */}
      <div className="relative mx-auto w-full max-w-[300px] rounded-[2.6rem] border border-night-line bg-[#0a1119] p-2.5 shadow-[0_40px_80px_-30px_rgba(3,8,14,0.9)]">
        <div className="overflow-hidden rounded-[2.1rem] bg-[#ebe7df]">
          {/* En-tête de conversation */}
          <div className="relative z-[1] flex items-center gap-3 bg-green px-4 pb-3 pt-6 text-cream">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream/95">
              <svg viewBox="0 0 32 36" className="size-5" aria-hidden="true">
                <LogoMark node="#1B5E3B" />
              </svg>
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-sm font-bold">{heroChat.shopName}</p>
              <p className="text-[11px] text-cream/80">{heroChat.shopStatus}</p>
            </div>
          </div>

          {/* Fil de messages : hauteur fixe (pas de décalage de mise en page) et contenu rogné proprement */}
          <ol className="flex h-[440px] flex-col justify-end gap-2 overflow-hidden px-3 py-3 text-[12px] leading-snug">
            {heroChat.messages.map((m, i) => {
              const agent = m.from === "agent";
              return (
                <motion.li
                  key={i}
                  // Apparition par échelle uniquement : les couleurs restent pleines (contraste toujours conforme).
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: bubbleDelay(i), type: "spring", stiffness: 260, damping: 22 }}
                  style={{ transformOrigin: agent ? "bottom right" : "bottom left" }}
                  className={`max-w-[84%] shrink-0 rounded-2xl px-3 py-1.5 shadow-[0_1px_1px_rgba(14,24,34,0.08)] ${
                    agent
                      ? "self-end rounded-br-md bg-[#d7ecd9] text-ink"
                      : "self-start rounded-bl-md bg-white text-ink"
                  }`}
                >
                  <span>{m.text}</span>
                  <span className="flex items-center justify-end gap-1 text-[10px] text-muted">
                    {m.time}
                    {agent && <CheckCheck aria-hidden="true" className="size-3 text-green" strokeWidth={2} />}
                  </span>
                </motion.li>
              );
            })}
          </ol>

          {/* Barre de saisie */}
          <div aria-hidden="true" className="flex items-center gap-2 px-3 pb-5">
            <div className="h-9 flex-1 rounded-full bg-white px-4 text-[12px] leading-9 text-muted">
              {heroChat.inputPlaceholder}
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-green text-cream">
              <Mic className="size-4" strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>

      {/* Cartes flottantes */}
      {heroChat.floating.map((card, i) => {
        const Icon = floatingIcons[card.key];
        return (
          <motion.div
            key={card.key}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -6, 0] }}
            transition={
              reduce
                ? undefined
                : {
                    opacity: { delay: 1.2 + i * 0.9, duration: 0.5 },
                    y: { delay: 1.2 + i * 0.9, duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className={`absolute z-[2] ${floatingPosition[card.key]} flex max-w-[172px] items-center gap-2.5 rounded-2xl border border-night-line bg-night-card/95 px-3 py-2.5 text-cream shadow-[0_18px_40px_-18px_rgba(3,8,14,0.9)]`}
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
              <Icon aria-hidden="true" className="size-3.5" strokeWidth={2} />
            </span>
            <span className="font-display text-[12.5px] font-bold leading-tight">{card.text}</span>
          </motion.div>
        );
      })}
    </figure>
  );
}
