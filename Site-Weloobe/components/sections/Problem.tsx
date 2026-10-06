import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { problem } from "@/data/home";

export function Problem() {
  return (
    <section aria-labelledby="probleme-title" className="on-light bg-cream py-20 md:py-28">
      <div className="container-site">
        <div className="max-w-3xl">
          <Eyebrow>{problem.eyebrow}</Eyebrow>
          <SectionTitle id="probleme-title" className="mt-5">
            {problem.title}
          </SectionTitle>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{problem.intro}</p>
        </div>

        <ul className="mt-14 grid gap-x-12 gap-y-10 md:mt-20 md:grid-cols-2 lg:gap-x-20">
          {problem.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 0.1} className="border-t-2 border-night/80 pt-6">
              <h3 className="text-xl font-bold text-night md:text-2xl">{item.title}</h3>
              <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
