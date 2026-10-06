"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { header, navigation, primaryCta } from "@/data/navigation";
import { site } from "@/data/site";
import { useActiveNav } from "./useActiveNav";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeFor = useActiveNav(pathname);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Ne déclenche un rendu qu'au franchissement du seuil, pas à chaque pixel.
  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Fermeture à la navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Panneau mobile : Échap pour fermer, focus piégé dans le panneau, scroll de la page bloqué.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  const solid = scrolled;

  return (
    <>
      <a
        href="#contenu"
        className="fixed left-4 top-3 z-[60] -translate-y-24 rounded-full bg-gold px-4 py-2 font-display text-sm font-bold text-night transition-transform focus:translate-y-0"
      >
        {header.skipLink}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          solid ? "on-light bg-cream/95 shadow-[0_8px_30px_-12px_rgba(14,24,34,0.18)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label={header.homeLabel} className="shrink-0">
            <Logo variant={solid ? "dark" : "light"} className="h-8 w-auto" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navigation.map((item) => {
                const current = activeFor(item.href);
                const color = current
                  ? solid
                    ? "text-green after:w-full"
                    : "text-cream after:w-full"
                  : solid
                    ? "text-night hover:text-green"
                    : "text-cream/85 hover:text-cream";
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current}
                      className={`relative font-display text-[15px] font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-gold after:transition-[width] after:duration-300 hover:after:w-full ${color}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
            </div>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="panneau-mobile"
              className={`grid size-12 place-items-center rounded-full border transition-colors xl:hidden ${
                solid ? "border-night/20 text-night hover:bg-night/5" : "border-cream/30 text-cream hover:bg-cream/10"
              }`}
            >
              <Menu aria-hidden="true" className="size-5" strokeWidth={2} />
              <span className="sr-only">{header.openMenu}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              className="absolute inset-0 bg-night/70"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            />
            <motion.div
              ref={panelRef}
              id="panneau-mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="absolute inset-y-0 right-0 flex w-full max-w-[380px] flex-col overflow-y-auto bg-night px-7 pb-8 pt-5 text-cream"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo variant="light" className="h-8 w-auto" />
                <button
                  type="button"
                  onClick={close}
                  className="grid size-12 place-items-center rounded-full border border-cream/25 hover:bg-cream/10"
                >
                  <X aria-hidden="true" className="size-5" strokeWidth={2} />
                  <span className="sr-only">{header.closeMenu}</span>
                </button>
              </div>

              <p className="mt-8 text-[15px] leading-relaxed text-slate">{header.panelIntro}</p>

              <nav aria-label="Navigation mobile" className="mt-8">
                <ul className="flex flex-col">
                  {navigation.map((item) => {
                    const current = activeFor(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={current}
                          className={`flex items-center gap-3 border-b border-night-line py-3.5 font-display text-2xl font-bold transition-colors hover:text-gold ${
                            current ? "text-gold" : "text-cream"
                          }`}
                        >
                          {current && <span aria-hidden="true" className="h-[3px] w-5 rounded-full bg-gold" />}
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <ButtonLink href={primaryCta.href} className="mt-8 w-full">
                {primaryCta.label}
              </ButtonLink>

              <div className="mt-auto pt-10">
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-slate">{header.panelSocialTitle}</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[15px] text-mist underline-offset-4 hover:text-gold hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
