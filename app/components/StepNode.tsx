import type { ReactNode } from "react";

/* The one step marker on the site: a green diamond on desktop, a green square on phones. */

const FACE = "border border-white/70 bg-linear-to-br from-[#dff6d3] via-[#c7ebb4] to-[#9fe084] text-primary shadow-sm";

export function StepDiamond({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex items-center justify-center" aria-hidden="true">
      <div className="h-18 w-18 translate-y-2 rotate-45 transform rounded-2xl border border-[#8fd175]/50 bg-[#c8ebb4]/80 shadow-[0_10px_22px_-6px_rgba(98,201,90,0.45)] transition-transform duration-300 group-hover:translate-y-2.5" />
      <div className={`absolute inset-0 flex h-18 w-18 rotate-45 transform items-center justify-center rounded-2xl ${FACE}`}>
        <div className="flex h-12 w-12 -rotate-45 transform items-center justify-center">{children}</div>
      </div>
    </div>
  );
}

/** Phone marker with the line down to the next step. */
export function StepSquare({ children, last = false }: { children: ReactNode; last?: boolean }) {
  return (
    <div className="flex shrink-0 flex-col items-center self-stretch" aria-hidden="true">
      <div className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl ${FACE}`}>{children}</div>
      {!last && (
        <div className="relative my-1 flex min-h-[70px] flex-1 flex-col items-center py-3">
          <div className="absolute inset-y-0 w-[1.5px] bg-slate-200" />
          <div className="relative z-10 my-auto flex h-3.5 w-3.5 items-center justify-center rounded-full border border-primary/20 bg-hero">
            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
