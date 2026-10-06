import { UserPlus } from "lucide-react";

export function OpenRoleAvatar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid aspect-square place-items-center rounded-full border-2 border-dashed border-gold-ink/60 text-gold-ink transition-colors duration-300 group-hover:border-gold-ink group-hover:bg-gold/10 ${className}`}
    >
      <UserPlus className="size-9" strokeWidth={1.5} />
    </div>
  );
}
