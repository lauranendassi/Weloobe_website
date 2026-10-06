import { BellRing } from "lucide-react";
import { salesVisual } from "@/data/visuals";

const tones = {
  gold: "bg-gold/15 text-gold",
  green: "bg-[#2f8a5a]/20 text-[#8fd3ac]",
  night: "bg-slate/15 text-mist",
} as const;

export function AgentSalesVisual() {
  return (
    <figure aria-label={salesVisual.label} className="flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="rounded-xl border border-night-line bg-night/70 p-4">
        <p className="mb-3 font-display text-sm font-bold text-cream">{salesVisual.title}</p>
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-slate">
              <th scope="col" className="pb-2 font-normal">{salesVisual.columns[0]}</th>
              <th scope="col" className="pb-2 text-right font-normal">{salesVisual.columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {salesVisual.leads.map((lead) => (
              <tr key={lead.name}>
                <td className="py-1.5 pr-2 text-mist">{lead.name}</td>
                <td className="py-1.5 text-right">
                  <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[lead.tone]}`}>
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <span
          aria-hidden="true"
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 font-display text-xs font-bold text-night"
        >
          <BellRing className="size-3.5" strokeWidth={2} />
          {salesVisual.button}
        </span>
      </div>
    </figure>
  );
}
