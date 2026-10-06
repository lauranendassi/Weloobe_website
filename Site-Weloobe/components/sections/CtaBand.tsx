import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CityPattern } from "@/components/visuals/CityPattern";
import { ctaBand } from "@/data/home";
import { primaryCta } from "@/data/navigation";

type CtaBandProps = { showInvestorLink?: boolean };

export function CtaBand({ showInvestorLink = true }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-green text-cream">
      <CityPattern className="opacity-70" />
      <div className="container-site relative py-20 text-center md:py-28">
        <Reveal>
          <h2 id="cta-title" className="mx-auto max-w-4xl text-[1.7rem] font-bold sm:text-3xl leading-[1.1] tracking-tight md:text-5xl">
            {ctaBand.title}
          </h2>
          <span aria-hidden="true" className="mx-auto mt-6 block h-[3px] w-20 rounded-full bg-gold" />
          <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-mist">{ctaBand.text}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            {showInvestorLink && <ButtonLink href={ctaBand.primary.href}>{ctaBand.primary.label}</ButtonLink>}
            <ButtonLink href={primaryCta.href} variant={showInvestorLink ? "outline-light" : "gold"} icon={!showInvestorLink}>
              {primaryCta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
