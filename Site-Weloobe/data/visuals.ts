// Contenus des visuels codés. Exemples d'interface fictifs : noms génériques, aucune entreprise réelle.

export const heroChat = {
  label: "Exemple de conversation entre une cliente et l'agent IA d'une boutique de Douala",
  shopName: "Boutique Akwa Mode",
  shopStatus: "Agent IA · en ligne",
  inputPlaceholder: "Message",
  messages: [
    { from: "client", text: "Bonsoir, la robe en pagne bleue est encore dispo en taille M ?", time: "19:42" },
    { from: "agent", text: "Bonsoir ! Oui, il en reste 2 en taille M, à 18 500 FCFA. Je vous la réserve ?", time: "19:42" },
    { from: "client", text: "Oui. Vous livrez à Bonamoussadi ?", time: "19:43" },
    { from: "agent", text: "Livraison demain avant 14 h : 1 500 FCFA. Total 20 000 FCFA, je confirme ?", time: "19:43" },
    { from: "client", text: "Je confirme.", time: "19:44" },
    { from: "agent", text: "Commande n° A-2471 confirmée. Paiement Mobile Money à la livraison. Merci !", time: "19:44" },
  ],
  floating: [
    { key: "leads", text: "3 leads qualifiés aujourd'hui" },
    { key: "speed", text: "Réponse en 4 s" },
    { key: "ticket", text: "Ticket #128 créé" },
  ],
} as const;

export const supportVisual = {
  label: "Exemple : l'agent service client transfère une demande complexe à un humain",
  channel: "WhatsApp · Service client",
  messages: [
    { from: "client", text: "Bonjour, vous êtes ouverts dimanche ?" },
    { from: "agent", text: "Bonjour ! Oui, de 10 h à 16 h, à Akwa comme à Bonapriso." },
    { from: "client", text: "Ma commande d'hier est arrivée abîmée." },
    { from: "agent", text: "Désolé pour ce désagrément. J'ouvre un ticket et je préviens un conseiller." },
  ],
  ticket: "Ticket #131 · priorité haute",
  badge: "Transféré à un humain",
} as const;

export const salesVisual = {
  label: "Exemple : tableau de suivi des leads géré par l'agent commercial",
  title: "Leads de la semaine",
  columns: ["Contact", "Statut"],
  leads: [
    { name: "Quincaillerie Bépanda", status: "Nouveau", tone: "gold" },
    { name: "Pressing Bastos", status: "À relancer", tone: "night" },
    { name: "Clinique Makepe", status: "Devis envoyé", tone: "green" },
    { name: "Traiteur Essos", status: "Signé", tone: "green" },
  ],
  button: "Relancer",
} as const;

export const financeVisual = {
  label: "Exemple : tableau de bord mensuel des dépenses produit par l'agent finance",
  title: "Dépenses de septembre",
  total: "1 284 500 FCFA",
  bars: [
    { label: "Stock", value: 62 },
    { label: "Loyer", value: 34 },
    { label: "Salaires", value: 88 },
    { label: "Transport", value: 21 },
    { label: "Internet", value: 12 },
  ],
  reminder: "Échéance CNPS dans 3 jours",
} as const;

export const trainingVisual = {
  label: "Exemple de parcours de formation aux outils d'IA",
  modules: [
    { title: "Rédiger avec l'IA", meta: "Module 1 · 45 min", progress: 100 },
    { title: "Automatiser WhatsApp", meta: "Module 2 · 1 h 10", progress: 64 },
    { title: "Tableaux de bord IA", meta: "Module 3 · 50 min", progress: 18 },
  ],
} as const;

export const openRoleVisual = {
  label: "Poste ouvert",
} as const;
