"use client";

import { motion, useReducedMotion } from "motion/react";

type SynergyLoopProps = { steps: readonly string[]; ariaLabel: string; centerLabel: string };

const SIZE = 540;
const C = SIZE / 2;
const R = 160;

/** Boucle de synergie : 4 étapes réparties sur un cercle, reliées par des flèches dans le sens horaire. */
export function SynergyLoop({ steps, ariaLabel, centerLabel }: SynergyLoopProps) {
  const reduce = useReducedMotion();
  const n = steps.length;
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const point = (a: number, r = R) => ({ x: C + r * Math.cos(a), y: C + r * Math.sin(a) });

  // Arcs entre deux nœuds, raccourcis pour ne pas passer sous les pastilles.
  const gap = 0.5;
  const arcs = steps.map((_, i) => {
    const a1 = angle(i) + gap;
    const a2 = angle(i + 1) - gap;
    const p1 = point(a1);
    const p2 = point(a2);
    return `M ${p1.x} ${p1.y} A ${R} ${R} 0 0 1 ${p2.x} ${p2.y}`;
  });

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={ariaLabel} className="mx-auto w-full max-w-[540px]">
      <defs>
        <marker id="loop-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#D4A84B" />
        </marker>
      </defs>

      <circle cx={C} cy={C} r={R} fill="none" stroke="#243246" strokeWidth="1" strokeDasharray="2 6" />

      {arcs.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="#D4A84B"
          strokeWidth="2.5"
          strokeLinecap="round"
          markerEnd="url(#loop-arrow)"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.3 + i * 0.35, ease: "easeInOut" }}
        />
      ))}

      <text x={C} y={C - 4} textAnchor="middle" fill="#F3F1EC" fontSize="17" fontWeight="700" fontFamily="var(--font-satoshi), sans-serif">
        WELOOBE<tspan fill="#D4A84B">AI</tspan>
      </text>
      <text x={C} y={C + 20} textAnchor="middle" fill="#8A97A6" fontSize="13" fontFamily="var(--font-quattro), sans-serif">
        {centerLabel}
      </text>

      {steps.map((label, i) => {
        const p = point(angle(i));
        const w = Math.max(110, label.length * 8.6 + 28);
        return (
          <g key={label}>
            <rect x={p.x - w / 2} y={p.y - 20} width={w} height="40" rx="20" fill={i === 0 ? "#D4A84B" : "#1B5E3B"} />
            <text
              x={p.x}
              y={p.y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fontFamily="var(--font-satoshi), sans-serif"
              fill={i === 0 ? "#0E1822" : "#F3F1EC"}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
