import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Testimonials } from "@/components/sections/Testimonials";
import { whyUs } from "@/data/home";

export function WhyUs() {
  // Liste doublée pour une boucle continue ; la copie est masquée aux lecteurs d'écran.
  const loop = [...whyUs.tech, ...whyUs.tech];
  return (
    <section aria-labelledby="pourquoi-title" className="overflow-hidden bg-night py-20 text-cream md:py-28">
      <div className="container-site">
        <SectionTitle id="pourquoi-title" tone="light">
          {whyUs.title}
        </SectionTitle>
        <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-slate">{whyUs.text}</p>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal as="li" key={item.title} delay={i * 0.08} className="bg-night-card p-7 md:p-8">
                <Icon aria-hidden="true" className="size-7 text-gold" strokeWidth={1.5} />
                <h3 className="mt-10 text-xl font-bold text-cream">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>

        <Testimonials />
      </div>

      {/* Bandeau technologies */}
      <div className="mt-20 border-y border-night-line py-8">
        <h3 className="container-site font-display text-sm font-bold text-slate">{whyUs.techTitle}</h3>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
          <ul className="flex w-max animate-marquee gap-16 pr-16 motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4">
            {loop.map((name, i) => (
              <li
                key={`${name}-${i}`}
                aria-hidden={i >= whyUs.tech.length ? true : undefined}
                className={`whitespace-nowrap font-display text-3xl font-bold text-slate md:text-4xl ${
                  i >= whyUs.tech.length ? "motion-reduce:hidden" : ""
                }`}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
