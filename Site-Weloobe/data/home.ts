import {
  Bot,
  Code2,
  Cpu,
  Languages,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const hero = {
  eyebrow: "Agence IA & transformation digitale",
  title: "L'IA accessible, concrète et rentable pour les PME camerounaises.",
  text: "Nous transformons les meilleurs outils d'IA du monde en agents, logiciels et services qui travaillent pour vous, 24 h/24 et en français.",
  primary: { label: "Découvrir nos services", href: "/#services" },
  secondary: { label: "Voir les tarifs", href: "/#tarifs" },
  projectPrompt: "Un projet ? Parlons-en !",
  projectWhatsappLabel: "Écrivez-nous sur WhatsApp",
  projectWhatsappMessage: "Bonjour WELOOBEAI, j'aimerais parler d'un projet pour mon entreprise.",
} as const;

export const market = {
  title: "Le marché en chiffres",
  stats: [
    { value: 443524, prefix: "", suffix: "", label: "PME au Cameroun (2024)" },
    { value: 254583, prefix: "", suffix: "", label: "PME à Douala et Yaoundé, soit 57,4 % du total" },
    { value: 50, prefix: "~", suffix: " %", label: "du PIB généré par le secteur tertiaire" },
  ],
  source: "Sources : MINPMEESA, Annuaire statistique 2024 · Banque mondiale",
} as const;

export const problem = {
  eyebrow: "Le constat",
  title: "443 524 PME laissées pour compte",
  intro:
    "La majorité des PME camerounaises n'ont accès ni à l'IA, ni à une transformation digitale structurée.",
  items: [
    {
      title: "Digitalisation incomplète",
      text: "Téléphone et WhatsApp oui, automatisation non.",
    },
    {
      title: "Usage superficiel des outils",
      text: "Pas de CRM, pas de reporting, pas de suivi client : des opportunités perdues chaque jour.",
    },
    {
      title: "Absence d'agents IA adaptés",
      text: "Aucune solution abordable, en français, pensée pour les PME locales.",
    },
    {
      title: "Manque de ressources internes",
      text: "Pas de CTO, pas de responsable digital, pas de budget cabinet de conseil.",
    },
  ],
} as const;

export const pillars = {
  eyebrow: "Ce que nous faisons",
  title: "Quatre piliers, une seule promesse",
  text: "Des outils d'IA de classe mondiale, adaptés au terrain camerounais, livrés en français et à un prix accessible aux PME.",
  statement:
    "WELOOBEAI n'est pas une agence de communication. C'est une agence technologique.",
  items: [
    {
      icon: Bot,
      title: "Services IA",
      text: "Abonnements mensuels : contenus réseaux sociaux et WhatsApp, scripts, réponses types, mini-automatisations, dashboards IA.",
    },
    {
      icon: Cpu,
      title: "Agents IA sur mesure",
      text: "Assistants conversationnels, bots support client, copilotes internes (leads, facturation, reporting), agents métiers.",
    },
    {
      icon: Code2,
      title: "Développement logiciel",
      text: "Applications web, portails clients, outils internes, mini-ERP adaptés aux PME locales.",
    },
    {
      icon: TrendingUp,
      title: "Transformation digitale",
      text: "Diagnostic, roadmap, déploiement d'outils, accompagnement au changement.",
    },
  ],
} as const;

export const agents = {
  eyebrow: "Agents IA",
  title: "Un agent IA comprend, décide et agit. 24 h/24.",
  text: "Un programme intelligent qui exécute vos tâches métiers de manière autonome, sans fatigue, et vous alerte quand un humain doit intervenir.",
  items: [
    {
      key: "support",
      title: "Agent Service client",
      text: "Répond aux messages 24/7, qualifie les demandes, crée des tickets, n'alerte un humain que si nécessaire.",
      tags: ["WhatsApp", "Support"],
    },
    {
      key: "sales",
      title: "Agent Commercial",
      text: "Collecte les leads, rappelle les relances, génère des rapports hebdomadaires.",
      tags: ["Ventes", "CRM"],
    },
    {
      key: "finance",
      title: "Agent Finance",
      text: "Classe les dépenses, rappelle les échéances, produit des tableaux de bord mensuels.",
      tags: ["Comptabilité", "Reporting"],
    },
  ],
  methodTitle: "Notre méthode en 5 étapes",
  method: [
    { title: "Diagnostic", text: "Audit digital complet" },
    { title: "Roadmap", text: "Plan de transformation" },
    { title: "Implémentation", text: "Outils et agents IA" },
    { title: "Formation", text: "Montée en compétences" },
    { title: "Suivi", text: "Optimisation continue" },
  ],
} as const;

export const team = {
  eyebrow: "L'équipe",
  title: "Une équipe qui se construit, rejoignez-la.",
  text: "Nous recherchons 2 à 4 co-fondateurs pour porter WELOOBEAI sur le terrain, au Cameroun.",
  cta: { label: "Devenir co-fondateur", href: "/contact/" },
  founder: {
    name: "Hervé Dzeudjouo",
    role: "Fondateur & CEO",
    location: "Basé au Canada",
    initials: "HD",
    highlights: [
      "Master Information Security & Digital Forensics (University of East London)",
      "10× Microsoft Certified",
    ],
    linkedinLabel: "Profil LinkedIn",
  },
  openRoleBadge: "Poste ouvert",
  openRoles: [
    { title: "COO", text: "Opérations terrain (Cameroun)" },
    { title: "Business Developer", text: "Prospection et partenariats PME" },
    { title: "Tech & Formation", text: "Agents IA, ateliers et bootcamps" },
  ],
} as const;

export const whyUs = {
  title: "Pourquoi WELOOBEAI",
  text: "Une agence née pour un marché que personne ne sert encore.",
  items: [
    {
      icon: Rocket,
      title: "Premier arrivant",
      text: "Premier acteur de l'agent engineering au Cameroun, sur un marché de plus de 250 000 PME urbaines.",
    },
    {
      icon: Languages,
      title: "Pensé pour le terrain",
      text: "Des solutions en français, conçues pour la réalité des PME locales : WhatsApp, Mobile Money, équipes réduites.",
    },
    {
      icon: Wallet,
      title: "Tarifs accessibles",
      text: "Des offres à partir de 49 900 XAF par mois, à la portée des micro-entreprises.",
    },
    {
      icon: ShieldCheck,
      title: "Expertise certifiée",
      text: "Cloud et sécurité certifiés Microsoft : vos données et vos outils sont entre de bonnes mains.",
    },
  ],
  techTitle: "Technologies que nous maîtrisons",
  tech: ["Claude", "ChatGPT", "Gemini", "Perplexity", "Microsoft Azure"],
} as const;

export const roadmap = {
  title: "Notre feuille de route sur 5 ans",
  milestones: [
    {
      period: "Année 1",
      title: "Exécution & validation",
      points: [
        "10 premiers clients",
        "Lancement des packs abonnement",
        "Premiers agents IA déployés",
        "Premier bootcamp livré",
        "Recrutement du COO et de 2 employés",
      ],
      target: "CA cible : 12-15 M XAF",
      investorPoints: ["Preuve de concept validée"],
    },
    {
      period: "Années 2-3",
      title: "Montée en puissance",
      points: [
        "50+ clients actifs",
        "Catalogue d'agents IA par secteur",
        "Formations corporate",
        "Rentabilité opérationnelle",
        "Équipe de 8 à 10 personnes",
        "Partenariats visés : GIZ, Orange Digital Center",
      ],
      target: "CA cible : 80-100 M XAF",
      investorPoints: [],
    },
    {
      period: "Années 4-5",
      title: "Consolidation & expansion",
      points: [
        "150+ clients",
        "Référence de l'agent engineering au Cameroun",
        "Expansion en zone CEMAC",
        "Équipe de 15 à 20 personnes",
      ],
      target: "CA cible : 200-500 M XAF",
      investorPoints: ["Série A envisageable"],
    },
  ],
} as const;

export const ctaBand = {
  title: "Investisseurs, co-fondateurs, PME : construisons l'IA africaine ensemble.",
  text: "Nous levons 5 000 000 XAF pour financer 12 mois d'opérations : équipe, outils et équipements.",
  primary: { label: "Dossier investisseur", href: "/investisseurs/" },
} as const;
