export const contactPage = {
  meta: {
    title: "Contact",
    description:
      "Contactez WELOOBEAI par WhatsApp ou par e-mail : agents IA, abonnements, formations, investissement ou co-fondation.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Parlons de votre projet.",
    text: "Décrivez votre besoin en quelques lignes : nous vous répondons sur WhatsApp, en français.",
  },
  details: {
    title: "Nos coordonnées",
    text: "Une question sur nos offres, un projet d'agent IA, une envie d'investir ou de nous rejoindre : écrivez-nous.",
  },
  form: {
    title: "Votre message",
    fields: {
      name: { label: "Nom complet", placeholder: "Ex. Aïcha Mbarga" },
      company: { label: "Entreprise", placeholder: "Nom de votre entreprise", optional: "(facultatif)" },
      subject: { label: "Sujet" },
      message: { label: "Votre besoin", placeholder: "Parlez-nous de votre activité et de ce que vous aimeriez automatiser." },
    },
    subjects: [
      "Abonnement services IA",
      "Agent IA sur mesure",
      "Développement logiciel",
      "Formation",
      "Investissement",
      "Devenir co-fondateur",
      "Autre",
    ],
    submit: "Envoyer sur WhatsApp",
    emailAlt: "Préférer l'e-mail",
    helper: "Le bouton ouvre WhatsApp avec votre message pré-rempli. Rien n'est enregistré sur ce site.",
    errors: {
      name: "Indiquez votre nom.",
      message: "Décrivez votre besoin en quelques mots (10 caractères minimum).",
    },
    whatsappIntro: "Bonjour WELOOBEAI,",
    lines: { name: "Nom", company: "Entreprise", subject: "Sujet" },
    emailSubject: "Demande depuis le site WELOOBEAI",
  },
} as const;
