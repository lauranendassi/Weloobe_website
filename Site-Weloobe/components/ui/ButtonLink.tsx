import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "gold" | "outline-light" | "outline-dark" | "green" | "cream";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-night hover:bg-gold-soft",
  green: "bg-green text-cream hover:bg-green-deep",
  cream: "bg-cream text-night hover:bg-paper",
  "outline-light": "border border-cream/40 text-cream hover:border-cream hover:bg-cream/5",
  "outline-dark": "border border-night/25 text-night hover:border-night hover:bg-night/5",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean;
  external?: boolean;
  className?: string;
};

export const buttonBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-display text-[15px] font-bold transition-[background-color,border-color,transform] duration-300 ease-out-soft active:scale-[0.98]";

export function ButtonLink({
  href,
  children,
  variant = "gold",
  icon = true,
  external = false,
  className = "",
}: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={2}
          className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  const cls = `${buttonBase} ${styles[variant]} ${className}`;

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
