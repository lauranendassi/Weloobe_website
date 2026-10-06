import { Headset, MessageCircle, TicketCheck } from "lucide-react";
import { supportVisual } from "@/data/visuals";

export function AgentSupportVisual() {
  return (
    <figure aria-label={supportVisual.label} className="flex flex-1 flex-col justify-center p-6 sm:p-10">
      <div className="mx-auto w-full max-w-[520px]">
        <p className="flex items-center gap-2 text-xs text-slate">
          <MessageCircle aria-hidden="true" className="size-3.5 text-gold" strokeWidth={2} />
          {supportVisual.channel}
        </p>
        <ol className="mt-4 flex flex-col gap-2.5 text-[13px] leading-snug sm:text-sm">
          {supportVisual.messages.map((m, i) => (
            <li
              key={i}
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 ${
                m.from === "agent"
                  ? "self-end rounded-br-md bg-green text-cream"
                  : "self-start rounded-bl-md bg-cream text-ink"
              }`}
            >
              {m.text}
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-night-line bg-night px-3 py-1.5 text-xs text-mist">
            <TicketCheck aria-hidden="true" className="size-3.5 text-gold" strokeWidth={2} />
            {supportVisual.ticket}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 font-display text-xs font-bold text-night">
            <Headset aria-hidden="true" className="size-3.5" strokeWidth={2} />
            {supportVisual.badge}
          </span>
        </div>
      </div>
    </figure>
  );
}
