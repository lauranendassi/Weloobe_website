import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
};

/** En-tête sombre des pages secondaires (le header transparent s'y superpose comme sur l'accueil). */
export function PageHero({ eyebrow, title, text, cta }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-night text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-20 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(27,94,59,0.45),transparent_65%)]"
      />
      <div className="container-site relative pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="animate-rise">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 id="page-title" className="mt-6 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
            {title}
          </h1>
          <span aria-hidden="true" className="mt-6 block h-[3px] w-20 rounded-full bg-gold" />
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-mist">{text}</p>
          {cta && (
            <ButtonLink href={cta.href} className="mt-9">
              {cta.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
