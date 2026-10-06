import Image from "next/image";
import { images } from "@/data/images";

type LogoProps = {
  /** "dark" = texte nuit pour fonds clairs, "light" = texte crème pour fonds sombres */
  variant?: "dark" | "light";
  iconOnly?: boolean;
  className?: string;
  title?: string;
};

const palette = {
  dark: { text: "#0E1822", node: "#1B5E3B" },
  light: { text: "#F3F1EC", node: "#F3F1EC" },
} as const;

/** Pictogramme : un nœud central relié à trois points, comme un agent IA qui connecte. */
export function LogoMark({ node, core = "#D4A84B" }: { node: string; core?: string }) {
  return (
    <g>
      <g stroke={node} strokeWidth="2.2" strokeLinecap="round">
        <line x1="16" y1="17" x2="6" y2="7" />
        <line x1="16" y1="17" x2="27" y2="9" />
        <line x1="16" y1="17" x2="13" y2="29" />
      </g>
      <circle cx="6" cy="7" r="3" fill={node} />
      <circle cx="27" cy="9" r="3" fill={node} />
      <circle cx="13" cy="29" r="3" fill={node} />
      <circle cx="16" cy="17" r="5.5" fill={core} />
    </g>
  );
}

/**
 * Logo provisoire de WELOOBEAI. Tout le site l'importe d'ici :
 * pour passer au logo définitif, renseignez `images.logo` dans data/images.ts.
 */
export function Logo({ variant = "dark", iconOnly = false, className, title = "WELOOBEAI" }: LogoProps) {
  if (images.logo && !iconOnly) {
    return (
      <Image
        src={images.logo.src}
        alt={images.logo.alt}
        width={images.logo.width}
        height={images.logo.height}
        className={className}
        priority
      />
    );
  }

  const colors = palette[variant];

  if (iconOnly) {
    return (
      <svg viewBox="0 0 32 36" role="img" aria-label={title} className={className}>
        <LogoMark node={colors.node} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 184 36" role="img" aria-label={title} className={className}>
      <LogoMark node={colors.node} />
      <text
        x="42"
        y="26"
        fontFamily="var(--font-satoshi), ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="0.3"
      >
        <tspan fill={colors.text}>WELOOBE</tspan>
        <tspan fill="#D4A84B" dx="1">
          AI
        </tspan>
      </text>
    </svg>
  );
}
