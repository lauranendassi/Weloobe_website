"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CircleCheck, PlayCircle } from "lucide-react";
import { images } from "@/data/images";
import { trainingVisual } from "@/data/visuals";

export function TrainingVisual() {
  const reduce = useReducedMotion();

  if (images.training) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
        <Image src={images.training.src} alt={images.training.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      </div>
    );
  }

  return (
    <figure aria-label={trainingVisual.label} className="relative grid gap-3 py-2">
      {trainingVisual.modules.map((mod, i) => {
        const done = mod.progress === 100;
        return (
          <motion.div
            key={mod.title}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginLeft: `${i * 8}%` }}
            className="rounded-2xl border border-night-line bg-night-card p-4 shadow-[0_20px_40px_-24px_rgba(3,8,14,0.9)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-[15px] font-bold text-cream">{mod.title}</p>
                <p className="mt-0.5 text-xs text-slate">{mod.meta}</p>
              </div>
              {done ? (
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-gold" strokeWidth={2} />
              ) : (
                <PlayCircle aria-hidden="true" className="size-5 shrink-0 text-slate" strokeWidth={2} />
              )}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-night-line">
                <motion.div
                  className="h-full origin-left rounded-full bg-gold"
                  style={{ width: `${mod.progress}%` }}
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <span className="w-9 text-right text-xs tabular-nums text-mist">{mod.progress} %</span>
            </div>
          </motion.div>
        );
      })}
    </figure>
  );
}
