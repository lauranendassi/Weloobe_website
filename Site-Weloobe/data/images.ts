// Chemins des vraies images, relatifs au dossier /public (ex. "/images/hero.jpg").
// Tant qu'une entrée vaut null, le site affiche le visuel codé correspondant.

type ImageEntry = { src: string; alt: string; width: number; height: number } | null;

export const images: Record<"logo" | "hero" | "founderPortrait" | "training", ImageEntry> = {
  logo: null, // ex. { src: "/images/logo.svg", alt: "WELOOBEAI", width: 200, height: 40 }
  hero: null, // ex. { src: "/images/hero.jpg", alt: "…", width: 1600, height: 1200 }
  founderPortrait: null, // ex. { src: "/images/herve.jpg", alt: "…", width: 800, height: 1000 }
  training: null, // ex. { src: "/images/atelier.jpg", alt: "…", width: 1600, height: 900 }
};
