import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { CityPattern } from "@/components/visuals/CityPattern";
import { market } from "@/data/home";

export function MarketStats() {
  return (
    <section aria-labelledby="market-title" className="relative overflow-hidden bg-green text-cream">
      <CityPattern />
      <div className="container-site relative py-16 md:py-20">
        <h2 id="market-title" className="sr-only">
          {market.title}
        </h2>
        <dl className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-cream/15">
          {market.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="block font-display text-5xl font-bold tracking-tight tabular-nums text-cream lg:text-6xl"
                />
                <span aria-hidden="true" className="mt-4 block h-[3px] w-10 rounded-full bg-gold" />
                <span className="mt-4 block max-w-[18rem] text-base leading-snug text-mist">{stat.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-12 text-xs text-mist">{market.source}</p>
      </div>
    </section>
  );
}
