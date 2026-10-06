// Coordonnées et réglages globaux. Les valeurs {{...}} sont des placeholders à remplacer (voir README).

export const site = {
  name: "WELOOBEAI",
  // Domaine définitif à confirmer : utilisé pour le sitemap, les balises canoniques et Open Graph.
  url: "https://www.weloobeai.com",
  slogan: "L'IA accessible, concrète et rentable pour les PME camerounaises.",
  description:
    "WELOOBEAI, agence technologique camerounaise : services IA, agents IA sur mesure, développement logiciel et transformation digitale pour les PME, en français.",
  vision: "Transformer les outils IA mondiaux en services concrets pour les PME africaines.",
  email: "{{EMAIL}}",
  whatsapp: "{{NUMERO_WHATSAPP}}",
  cities: "Douala / Yaoundé",
  founderLinkedin: "{{LINKEDIN_HERVE}}",
  socials: [
    { label: "LinkedIn", href: "{{LINKEDIN_WELOOBEAI}}" },
    { label: "Facebook", href: "{{FACEBOOK_WELOOBEAI}}" },
    { label: "Instagram", href: "{{INSTAGRAM_WELOOBEAI}}" },
  ],
  copyright: "© 2026 WELOOBEAI. Tous droits réservés.",
} as const;

/** Lien WhatsApp (wa.me) avec message pré-rempli. Ignore tout caractère non numérique du numéro. */
export function whatsappLink(message?: string) {
  const digits = site.whatsapp.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function mailtoLink(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}
