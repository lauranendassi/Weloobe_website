"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

// Ancres de la page d'accueil présentes dans le menu (ex. "/#services" -> "services").
const sectionIds = navigation.map((item) => item.href).filter((href) => href.startsWith("/#")).map((href) => href.slice(2));

/**
 * Indique quel lien du menu est actif :
 * - pages (/investisseurs, /contact) : d'après l'URL ;
 * - sections de l'accueil : d'après la section qui traverse le milieu de l'écran (IntersectionObserver) ;
 * - « Accueil » quand on est sur l'accueil hors de ces sections.
 */
export function useActiveNav(pathname: string) {
  const path = normalize(pathname);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (path !== "/") {
      setSection(null);
      return;
    }
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        setSection(sectionIds.find((id) => visible.get(id)) ?? null);
      },
      // Bande étroite au milieu du viewport : une seule section la traverse à la fois.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [path]);

  return (href: string): "page" | "location" | undefined => {
    if (href.startsWith("/#")) return path === "/" && section === href.slice(2) ? "location" : undefined;
    if (href === "/") return path === "/" && section === null ? "page" : undefined;
    return normalize(href) === path ? "page" : undefined;
  };
}
