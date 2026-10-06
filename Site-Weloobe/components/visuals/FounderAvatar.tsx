import Image from "next/image";
import { images } from "@/data/images";

type FounderAvatarProps = { initials: string; className?: string };

/** Monogramme du fondateur. Remplacé automatiquement par le portrait dès que images.founderPortrait est renseigné. */
export function FounderAvatar({ initials, className = "" }: FounderAvatarProps) {
  if (images.founderPortrait) {
    return (
      <Image
        src={images.founderPortrait.src}
        alt={images.founderPortrait.alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
    );
  }
  return (
    <div className={`relative grid aspect-square place-items-center rounded-full bg-green ring-[6px] ring-gold ring-offset-[6px] ring-offset-night ${className}`}>
      <span aria-hidden="true" className="font-display text-[2.6rem] font-bold tracking-tight text-cream">
        {initials}
      </span>
    </div>
  );
}
