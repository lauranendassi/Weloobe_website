import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footer, navigation } from "@/data/navigation";
import { site, whatsappLink } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-night text-cream">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-10 md:py-20">
        <div className="max-w-sm">
          <Logo variant="light" className="h-9 w-auto" />
          <p className="mt-6 text-[15px] leading-relaxed text-slate">{site.vision}</p>
        </div>

        <nav aria-label={footer.navTitle}>
          <h2 className="font-display text-sm font-bold text-cream">{footer.navTitle}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] text-slate transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold text-cream">{footer.contactTitle}</h2>
          <dl className="mt-5 space-y-4 text-[15px]">
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate">{footer.emailLabel}</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="break-all text-cream hover:text-gold">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate">{footer.whatsappLabel}</dt>
              <dd>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-cream hover:text-gold">
                  {site.whatsapp}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate">{footer.locationLabel}</dt>
              <dd className="text-cream">{site.cities}</dd>
            </div>
          </dl>
          <ul aria-label={footer.socialTitle} className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[15px] text-mist underline-offset-4 hover:text-gold hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-night-line">
        <p className="container-site py-6 text-sm text-slate">{site.copyright}</p>
      </div>
    </footer>
  );
}
