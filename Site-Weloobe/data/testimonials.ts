// Témoignages clients réels uniquement. Tant que le tableau est vide, la section ne s'affiche pas.

export type Testimonial = {
  quote: string; // 3 lignes maximum
  name: string;
  role: string;
  company?: string;
};

export const testimonialsSection = {
  title: "Ils nous font confiance",
} as const;

export const testimonials: Testimonial[] = [];
