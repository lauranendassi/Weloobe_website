import { testimonials, testimonialsSection } from "@/data/testimonials";

/** N'affiche rien tant que data/testimonials.ts est vide : aucun faux témoignage. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <div className="mt-20">
      <h3 className="text-2xl font-bold text-cream md:text-3xl">{testimonialsSection.title}</h3>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name} className="rounded-2xl border border-night-line bg-night-card p-8">
            <blockquote className="text-lg leading-relaxed text-cream">“{t.quote}”</blockquote>
            <p className="mt-6 font-display font-bold text-cream">{t.name}</p>
            <p className="text-sm text-slate">
              {t.role}
              {t.company ? `, ${t.company}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
