export const investorsPage = {
  meta: {
    title: "Dossier investisseur",
    description:
      "Levée de 5 000 000 XAF pour 12 mois d'opérations : résumé exécutif, modèle économique, feuille de route et profil du fondateur de WELOOBEAI.",
  },
  hero: {
    eyebrow: "Dossier investisseur",
    title: "Bâtir l'agence de référence de l'agent engineering en Afrique centrale.",
    text: "Une levée de 5 000 000 XAF pour 12 mois d'opérations, et 2 à 4 co-fondateurs recherchés.",
    primary: { label: "Parlons de votre projet", href: "/contact/" },
  },
  summaryTitle: "Résumé exécutif",
  summary: [
    {
      key: "probleme",
      title: "Problème",
      text: "443 524 PME camerounaises sous-digitalisées, sans accès à l'IA ni à une transformation digitale structurée.",
    },
    {
      key: "solution",
      title: "Solution",
      text: "Une agence technologique à 4 piliers : services IA, agents IA sur mesure, développement logiciel et transformation digitale.",
    },
    {
      key: "marche",
      title: "Marché",
      text: "57,4 % des PME concentrées à Douala et Yaoundé (environ 254 000 entreprises). Tertiaire dominant, ~50 % du PIB.",
    },
    {
      key: "levee",
      title: "Levée",
      text: "5 000 000 XAF pour 12 mois d'opérations : équipe, outils, équipements.",
    },
    {
      key: "cible",
      title: "Cible année 1",
      text: "10 clients (mix abonnements et projets), avec une approche réaliste et progressive.",
    },
    {
      key: "cofondateurs",
      title: "Co-fondateurs",
      text: "Recherche de 2 à 4 co-fondateurs (business development, opérations, tech et formation) et d'investisseurs.",
    },
    {
      key: "ambition",
      title: "Ambition 5 ans",
      text: "Devenir l'agence de référence en agent engineering et transformation digitale, puis s'étendre à la zone CEMAC.",
    },
  ],
  timingTitle: "Pourquoi maintenant",
  timing: [
    "Les outils d'IA (ChatGPT, Claude, Perplexity) n'ont jamais été aussi puissants, et leurs coûts baissent.",
    "Aucune agence locale ne propose des agents IA abordables avec une transformation digitale intégrée.",
    "Les PME camerounaises sont mûres pour le saut digital : la COVID a accéléré la prise de conscience.",
    "Être le premier arrivant donne un avantage structurel sur un marché de plus de 250 000 PME.",
  ],
  modelTitle: "Modèle économique",
  modelText: "Trois flux de revenus complémentaires, qui se nourrissent les uns les autres.",
  marginLabel: "Marge brute",
  streams: [
    {
      title: "Abonnements services IA",
      detail: "Starter, Standard, Pro",
      margin: "50-60 %",
      points: ["Objectif : 60 % du CA à terme", "Revenu prévisible et scalable"],
    },
    {
      title: "Projets",
      detail: "Agents IA sur mesure, développement logiciel, transformation digitale",
      margin: "40-50 %",
      points: ["Projets à forte valeur ajoutée", "Fidélisation vers l'abonnement"],
    },
    {
      title: "Formations",
      detail: "Ateliers, bootcamps, programmes corporate",
      margin: "60-70 %",
      points: ["Scalabilité par groupe", "Impact social et pipeline de clients"],
    },
  ],
  loopTitle: "La boucle de synergie",
  loopText: "Chaque flux alimente le suivant : un client abonné devient un client projet, puis forme ses équipes et monte en gamme.",
  loopCenter: "Cycle client",
  loop: ["Abonnement", "Projet premium", "Formation", "Upgrade abonnement"],
  loopAria:
    "Schéma circulaire : Abonnement, puis Projet premium, puis Formation, puis Upgrade abonnement, qui ramène à l'Abonnement.",
  roadmapTitle: "Feuille de route détaillée",
  founderTitle: "Le fondateur",
  founder: {
    name: "Hervé Dzeudjouo",
    role: "Fondateur & CEO",
    location: "Basé au Canada, recrutement d'un COO au Cameroun pour les opérations terrain.",
    groups: [
      {
        title: "Formation",
        items: [
          "Master in Information Security and Digital Forensics, University of East London (Royaume-Uni)",
          "Bachelor of Engineering in Software Engineering, University of Buea",
        ],
      },
      {
        title: "Certifications",
        items: ["10× Microsoft Certified (Azure, Modern Workplace, Sécurité…)"],
      },
      {
        title: "Expérience",
        items: [
          "IT Consultant & Technical Project Manager",
          "Senior Technical Support Specialist (cloud et modern workplace)",
        ],
      },
      {
        title: "Expertises clés",
        items: [
          "Cloud, sécurité, modern workplace",
          "Structuration de solutions IA (Perplexity, Claude, ChatGPT, Gemini, Kimi…)",
          "Accompagnement client et gestion de projets tech",
        ],
      },
    ],
    linkedinLabel: "Voir le profil LinkedIn",
  },
  exchangeNote: "Taux de change indicatifs : 1 CAD ≈ 405 XAF · 1 EUR ≈ 656 XAF",
} as const;
