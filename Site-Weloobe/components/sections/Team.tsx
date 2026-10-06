import { ArrowUpRight, MapPin } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FounderAvatar } from "@/components/visuals/FounderAvatar";
import { OpenRoleAvatar } from "@/components/visuals/OpenRoleAvatar";
import { team } from "@/data/home";
import { site } from "@/data/site";

export function Team() {
  const { founder } = team;
  return (
    <section id="equipe" aria-labelledby="equipe-title" className="on-light bg-paper py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>{team.eyebrow}</Eyebrow>
            <SectionTitle id="equipe-title" className="mt-5">
              {team.title}
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-muted">{team.text}</p>
          </div>
          <ButtonLink href={team.cta.href} variant="green" className="self-start lg:self-auto">
            {team.cta.label}
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Fondateur */}
          <Reveal as="li" className="group flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night sm:aspect-[4/5]">
              <div className="absolute inset-0 grid place-items-center">
                <FounderAvatar initials={founder.initials} className="w-[34%] sm:w-[44%]" />
              </div>
              {/* Détails au survol (grand écran) */}
              <div className="absolute inset-0 hidden flex-col justify-end bg-green/95 p-6 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 lg:flex">
                <ul className="space-y-3 text-[15px] leading-snug text-cream">
                  {founder.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <a
                  href={site.founderLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-gold hover:underline"
                >
                  {founder.linkedinLabel}
                  <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
                </a>
              </div>
            </div>
            <h3 className="mt-5 text-xl font-bold text-night">{founder.name}</h3>
            <p className="text-[15px] text-green">{founder.role}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <MapPin aria-hidden="true" className="size-3.5" strokeWidth={2} />
              {founder.location}
            </p>
            {/* Détails toujours visibles sur mobile et tablette */}
            <div className="mt-4 lg:hidden">
              <ul className="space-y-1.5 text-sm leading-snug text-muted">
                {founder.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <a
                href={site.founderLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-display text-sm font-bold text-green hover:underline"
              >
                {founder.linkedinLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
              </a>
            </div>
          </Reveal>

          {/* Postes ouverts */}
          {team.openRoles.map((role, i) => (
            <Reveal as="li" key={role.title} delay={(i + 1) * 0.08} className="group flex flex-col">
              <div className="relative grid aspect-[4/3] place-items-center rounded-2xl border border-line bg-cream transition-colors sm:aspect-[4/5] duration-500 group-hover:border-gold-ink/40">
                <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 font-display text-xs font-bold text-night">
                  {team.openRoleBadge}
                </span>
                <OpenRoleAvatar className="w-[30%] sm:w-[40%]" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-night">{role.title}</h3>
              <p className="text-[15px] text-muted">{role.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
