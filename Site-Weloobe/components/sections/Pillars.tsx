import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { pillars } from "@/data/home";

export function Pillars() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-light bg-paper py-20 md:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{pillars.eyebrow}</Eyebrow>
          <SectionTitle id="services-title" className="mt-5">
            {pillars.title}
          </SectionTitle>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">{pillars.text}</p>
          <p className="mt-8 max-w-[34ch] border-l-[3px] border-gold pl-5 font-display text-xl font-bold leading-snug text-gold-ink">
            {pillars.statement}
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {pillars.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={(i % 2) * 0.1}
                className={`group rounded-2xl border border-line bg-cream p-7 transition-[background-color,border-color,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:border-green hover:bg-green md:p-8 ${
                  i % 2 === 1 ? "sm:translate-y-10 sm:hover:translate-y-9" : ""
                }`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-green text-cream transition-colors duration-500 group-hover:bg-gold group-hover:text-night">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-8 text-xl font-bold text-night transition-colors duration-500 group-hover:text-cream">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-mist">
                  {item.text}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
