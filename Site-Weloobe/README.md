# Site vitrine WELOOBEAI

Site vitrine de WELOOBEAI : une page d'accueil, `/investisseurs` et `/contact`. Next.js 16 (App Router, TypeScript) en export statique, Tailwind CSS v4, Motion (ex-Framer Motion) et Lucide.

## Démarrer

Prérequis : Node.js 20 ou plus récent.

```bash
npm install
npm run dev      # développement : http://localhost:3000
npm run build    # export statique dans out/
npm start        # sert le dossier out/ en local
```

Le dossier `out/` se dépose tel quel sur n'importe quel hébergeur statique : Netlify, Vercel, Cloudflare Pages, GitHub Pages, un simple serveur Apache ou Nginx…

`npm run build` lance aussi `scripts/postbuild.mjs`. Ce script corrige un détail de l'export de Next 16 pour que la navigation entre les pages reste instantanée sur tous les hébergeurs.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| E-mail, WhatsApp, réseaux sociaux, domaine | `data/site.ts` |
| Menu, bouton principal | `data/navigation.ts` |
| Textes de la page d'accueil | `data/home.ts` |
| Tarifs | `data/pricing.ts` |
| Page investisseurs | `data/investors.ts` |
| Page contact et formulaire | `data/contact.ts` |
| Textes des maquettes (conversation WhatsApp, CRM, dashboard…) | `data/visuals.ts` |
| Témoignages clients | `data/testimonials.ts` |
| Vraies images | `data/images.ts` |
| Couleurs et polices | `app/globals.css` (bloc `@theme`) et `app/layout.tsx` |
| Logo | `components/brand/Logo.tsx`, `app/icon.svg`, `app/opengraph-image.tsx` |

Aucun texte n'est écrit en dur dans les composants : tout passe par `data/`.

## Placeholders à remplir

| Placeholder | Fichier | Rôle |
|---|---|---|
| `{{EMAIL}}` | `data/site.ts` | Adresse e-mail de contact (footer, page contact, bouton « Préférer l'e-mail ») |
| `{{NUMERO_WHATSAPP}}` | `data/site.ts` | Numéro WhatsApp au format international, ex. `+237 6XX XX XX XX`. Il sert à tous les liens wa.me et au formulaire. |
| `{{LINKEDIN_HERVE}}` | `data/site.ts` | URL du profil LinkedIn du fondateur |
| `{{LINKEDIN_WELOOBEAI}}` | `data/site.ts` | Page LinkedIn de l'entreprise |
| `{{FACEBOOK_WELOOBEAI}}` | `data/site.ts` | Page Facebook |
| `{{INSTAGRAM_WELOOBEAI}}` | `data/site.ts` | Compte Instagram |

À confirmer aussi : le domaine `url` dans `data/site.ts` (actuellement `https://www.weloobeai.com`). Il alimente le sitemap, les balises canoniques et Open Graph.

Un réseau social inutilisé se retire simplement du tableau `socials`.

## Images (optionnelles)

Le site est complet sans aucune photo : tous les visuels sont codés en HTML, CSS et SVG. Pour passer aux vraies images, déposez les fichiers dans `public/images/` et renseignez l'entrée correspondante dans `data/images.ts`. Le composant bascule automatiquement sur l'image.

| Entrée | Image conseillée | Remplace |
|---|---|---|
| `logo` | Logo définitif en SVG, versions claire et foncée | Le logo typographique provisoire. Pensez aussi à mettre à jour `app/icon.svg` et `app/opengraph-image.tsx`. |
| `founderPortrait` | Portrait professionnel d'Hervé, 800 × 1000 | Le monogramme « HD » |
| `hero` | Photo d'un·e entrepreneur·e camerounais·e au travail, 1600 × 1200 | La maquette de conversation WhatsApp |
| `training` | Photo d'un atelier de formation, 1600 × 900 | Les cartes de modules de cours (onglet Formations) |

Exemple :

```ts
founderPortrait: { src: "/images/herve.jpg", alt: "Hervé Dzeudjouo, fondateur de WELOOBEAI", width: 800, height: 1000 },
```

## Témoignages

La section témoignages reste invisible tant que `data/testimonials.ts` est vide. Ajoutez uniquement des témoignages réels, avec l'accord des clients : 3 lignes maximum, plus le nom, le rôle et l'entreprise.

## Structure

```
app/                 pages, layout, favicon, image Open Graph, sitemap, robots
components/brand/    logo
components/layout/   header (menu mobile) et footer
components/sections/ sections des pages
components/ui/       briques communes (titres, boutons, animations)
components/visuals/  visuels codés qui remplacent les photos
data/                tout le contenu du site
scripts/             post-traitement du build
```

## Polices

- Titres : Satoshi (Fontshare, licence gratuite y compris pour un usage commercial ; voir `app/fonts/Satoshi-LICENSE.txt`), hébergée localement.
- Texte : Quattrocento Sans (Google Fonts), chargée via `next/font`.
