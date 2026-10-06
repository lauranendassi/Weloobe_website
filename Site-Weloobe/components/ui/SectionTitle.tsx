type SectionTitleProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  className?: string;
  as?: "h1" | "h2";
};

/** Titre de section avec la signature graphique : trait or de 80 px dessous. */
export function SectionTitle({
  children,
  tone = "dark",
  align = "left",
  id,
  className = "",
  as: Tag = "h2",
}: SectionTitleProps) {
  const color = tone === "light" ? "text-cream" : "text-night";
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <Tag
        id={id}
        className={`text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl ${color}`}
      >
        {children}
      </Tag>
      <span
        aria-hidden="true"
        className={`mt-6 block h-[3px] w-20 rounded-full bg-gold ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}
