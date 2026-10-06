import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { contactPage as page } from "@/data/contact";
import { footer } from "@/data/navigation";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/contact/" },
  openGraph: { title: `${page.meta.title} | ${site.name}`, description: page.meta.description, url: "/contact/" },
};

export default function ContactPage() {
  const channels = [
    { icon: MessageCircle, label: footer.whatsappLabel, value: site.whatsapp, href: whatsappLink() },
    { icon: Mail, label: footer.emailLabel, value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: footer.locationLabel, value: site.cities, href: undefined },
  ];

  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} />

      <section aria-labelledby="coordonnees-title" className="on-light bg-paper py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle id="coordonnees-title">{page.details.title}</SectionTitle>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted">{page.details.text}</p>

            <ul className="mt-10 space-y-6">
              {channels.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green text-cream">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted">{c.label}</span>
                      <span className="block break-all font-display text-lg font-bold text-night">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 [&_.font-display]:transition-colors hover:[&_.font-display]:text-green"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <ul aria-label={footer.socialTitle} className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-display text-[15px] font-bold text-green underline-offset-4 hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
