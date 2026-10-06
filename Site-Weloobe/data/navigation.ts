export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Agents IA", href: "/#agents" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Équipe", href: "/#equipe" },
  { label: "Investisseurs", href: "/investisseurs/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const primaryCta = { label: "Parlons de votre projet", href: "/contact/" } as const;

export const header = {
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  homeLabel: "WELOOBEAI, retour à l'accueil",
  panelIntro:
    "Agence technologique camerounaise. Nous transformons les meilleurs outils d'IA en agents, logiciels et services pour les PME.",
  panelSocialTitle: "Suivez-nous",
  skipLink: "Aller au contenu",
} as const;

export const footer = {
  navTitle: "Navigation",
  contactTitle: "Contact",
  socialTitle: "Réseaux",
  emailLabel: "E-mail",
  whatsappLabel: "WhatsApp",
  locationLabel: "Présence",
} as const;
