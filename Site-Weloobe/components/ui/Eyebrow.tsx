type EyebrowProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/** Sur-titre en capitales espacées, précédé d'un trait (dessiné en CSS, pas de tiret typographique). */
export function Eyebrow({ children, tone = "dark", className = "" }: EyebrowProps) {
  const color = tone === "light" ? "text-gold" : "text-gold-ink";
  const line = tone === "light" ? "bg-gold" : "bg-gold-ink";
  return (
    <p
      className={`flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.2em] ${color} ${className}`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${line}`} />
      {children}
    </p>
  );
}
