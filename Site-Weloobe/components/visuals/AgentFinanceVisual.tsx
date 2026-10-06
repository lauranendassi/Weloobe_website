"use client";

import { motion, useReducedMotion } from "motion/react";
import { CalendarClock } from "lucide-react";
import { financeVisual } from "@/data/visuals";

const CHART_H = 96;

export function AgentFinanceVisual() {
  const reduce = useReducedMotion();
  return (
    <figure aria-label={financeVisual.label} className="flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="rounded-xl border border-night-line bg-night/70 p-4">
        <p className="text-[11px] uppercase tracking-wider text-slate">{financeVisual.title}</p>
        <p className="mt-1 font-display text-2xl font-bold text-cream">{financeVisual.total}</p>

        <svg viewBox={`0 0 200 ${CHART_H + 18}`} className="mt-4 w-full max-w-[320px]" aria-hidden="true">
          {financeVisual.bars.map((bar, i) => {
            const h = (bar.value / 100) * CHART_H;
            const x = i * 40 + 8;
            return (
              <g key={bar.label}>
                <motion.rect
                  x={x}
                  width="24"
                  rx="4"
                  y={CHART_H - h}
                  height={h}
                  fill={i === 2 ? "#D4A84B" : "#2f8a5a"}
                  style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
                  initial={reduce ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
                <text x={x + 12} y={CHART_H + 14} textAnchor="middle" fontSize="8.5" fill="#8A97A6">
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="mt-3 flex items-center gap-2 rounded-lg bg-gold/10 px-3 py-2 text-[12px] text-gold">
          <CalendarClock aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2} />
          {financeVisual.reminder}
        </p>
      </div>
    </figure>
  );
}
