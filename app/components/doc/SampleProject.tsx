import type { ComponentType } from "react";
import { ClipboardList, KeyRound, Wrench } from "lucide-react";
import * as screens from "../ScreenArt";
import * as solutions from "../SolutionArt";
import { CARD, IconBox } from "../sections";
import { rich } from "@/utils/rich";
import { Head, Shell, type BlockProps } from "./blocks";

/*
 * Holds the place of a real project until the team adds one. It describes a typical case, with no client and no results.
 * To replace it: open the page's file in content/final, find the section with "type": "sample" and change it to
 * { "type": "work", "title": "...", "items": [{ "title": "Client name", "label": "Field", "text": "..." }] }.
 * The client's picture is set in works.ts.
 */

const ICONS = [ClipboardList, Wrench, KeyRound];
const ART = { ...screens, ...solutions } as unknown as Record<string, ComponentType<{ className?: string }>>;

export default function SampleProject({ s, tone }: BlockProps) {
  const Picture = ART[`${s.art}Art`];
  return (
    <Shell tone={tone}>
      <div className={`grid overflow-hidden rounded-3xl! lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${CARD}`}>
        <div className="relative flex min-h-[240px] items-end justify-center overflow-hidden bg-[#e4f0dc] px-6 pt-20 lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)] sm:min-h-[300px] lg:px-8">
          <div aria-hidden="true" className="absolute -right-16 top-10 h-64 w-52 -skew-x-[18deg] rounded-[36px] bg-lime-bg/45" />
          <p className="absolute left-6 top-6 inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white sm:left-8 sm:top-8">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime-bg" /> {s.label}
          </p>
          <Picture className="relative h-auto w-full max-w-[440px]" />
        </div>
        <div className="p-6 sm:p-9 lg:p-11">
          <Head s={s} align="left" gap={false} />
          <ol className="mt-7">
            {s.items!.map((i, k) => (
              <li key={i.title} className="relative flex gap-4 pb-6 last:pb-0 sm:gap-5">
                {k < s.items!.length - 1 && <span aria-hidden="true" className="absolute bottom-1.5 left-6 top-[54px] w-px bg-primary/25" />}
                <IconBox icon={ICONS[k]} />
                <div className="pt-0.5">
                  <h3 className="card-title">{i.title}</h3>
                  <p className="card-description">{rich(i.text!)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Shell>
  );
}
