import { MessageCircle } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { hero } from "@/data/home";
import { site, whatsappLink } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-night text-cream">
      {/* Halo discret aux couleurs de la marque */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(27,94,59,0.45),transparent_65%)]"
      />
      <div className="container-site relative grid min-h-[100dvh] items-center gap-10 pb-10 pt-28 lg:grid-cols-[1.08fr_1fr] lg:gap-6 lg:pt-24">
        <div className="max-w-2xl">
          <div className="animate-rise">
            <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
          </div>
          <div className="animate-rise [animation-delay:80ms]">
            <h1 id="hero-title" className="mt-6 text-[2.35rem] font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.3rem] xl:text-[3.5rem]">
              {hero.title}
            </h1>
          </div>
          <div className="animate-rise [animation-delay:160ms]">
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mist">{hero.text}</p>
          </div>
          <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline-light" icon={false}>
              {hero.secondary.label}
            </ButtonLink>
          </div>

          {/* Bloc « Un projet ? Parlons-en ! » inspiré de XTRA */}
          <div className="mt-12 animate-rise border-t border-night-line pt-6 [animation-delay:320ms] sm:mt-16">
            <a
              href={whatsappLink(hero.projectWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4"
            >
              <span className="grid size-12 place-items-center rounded-full bg-green text-cream transition-transform duration-300 group-hover:scale-105">
                <MessageCircle aria-hidden="true" className="size-5" strokeWidth={2} />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold text-cream">{hero.projectPrompt}</span>
                <span className="mt-1 block text-[15px] text-slate transition-colors group-hover:text-gold">
                  <span className="sr-only">{hero.projectWhatsappLabel} : </span>
                  {site.whatsapp}
                </span>
              </span>
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
