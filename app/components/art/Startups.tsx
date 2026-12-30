import { rich } from "@/utils/rich";
import { Band, Checklist, Head, Shell } from "../doc/blocks";
import type { Slots } from "../doc/DocPage";
import Drawing from "./Drawing";
import Duo from "./Duo";
import Puzzle from "./Puzzle";
import { OpenGrid } from "./parts";
import * as A from "./scenes";
import { sectionArt } from "./topics";

/* The Startups & Founders page has drawings made for its own text. */

const HIRING = [[A.h1a, A.h1b], [A.h2a, A.h2b], [A.h3a, A.h3b]];
const GROWTH = [A.g1, A.g2, A.g3, A.g4];

export const STARTUPS: Slots = {
  cards: ({ s, tone }) => <Shell tone={tone}><Head s={s} /><OpenGrid items={s.items!} arts={[A.quote(), A.cofounder(), A.nearly(), A.traction()]} /></Shell>,
  openList: ({ s, tone }) => <Shell tone={tone}><Head s={s} /><Duo items={s.items!} arts={[A.scope(), A.foundation(), A.build(), A.grow()]} /></Shell>,
  steps: ({ s, tone }) => <Shell tone={tone}><Head s={s} /><Puzzle art={A.puzzle()} items={s.items!.map((i) => ({ title: i.title, text: rich(i.text!) }))} /></Shell>,
  process: ({ s, tone }) => (
    <Shell tone={tone}>
      <Head s={s} gap={false} />
      <ol className="dw-grow">
        {s.items!.map((i, k) => (
          <li key={i.title}>
            <Drawing art={GROWTH[k]()} />
            <div className="dw-tx"><h3 className="card-title">{i.title}</h3><p className="card-description">{i.text}</p></div>
          </li>
        ))}
      </ol>
    </Shell>
  ),
  // The written promises stay open on this page
  checklist: (p) => <Checklist {...p} art={sectionArt(p.s.title, p.s.list!.join(" "))} s={{ ...p.s, tap: false }} />,
  text: ({ s, tone }) => (
    <Shell tone={tone}>
      <div className="dw-knowg">
        <div>
          <Head s={{ title: s.title }} align="left" gap={false} />
          {s.intro?.map((t) => <p key={t} className="intro mt-5!">{rich(t)}</p>)}
        </div>
        <Drawing art={A.know()} />
      </div>
    </Shell>
  ),
  table: ({ s, tone }) => {
    const [stage, yes, no] = s.head!;
    return (
      <Shell tone={tone}>
        <Head s={s} />
        <div className="mx-auto max-w-6xl">
          <table role="table" className="dw-hire">
            <caption className="sr-only">{s.title}</caption>
            <thead role="rowgroup">
              <tr role="row"><th role="columnheader" scope="col">{stage}</th><th role="columnheader" scope="col" className="dw-yes">{yes}</th><th role="columnheader" scope="col">{no}</th></tr>
            </thead>
            <tbody role="rowgroup">
              {s.rows!.map((r, k) => (
                <tr key={r[0]} role="row">
                  <th role="rowheader" scope="row">{r[0]}</th>
                  {[yes, no].map((label, j) => (
                    <td key={label} role="cell" className={j ? "dw-no-yet" : "dw-yes"}>
                      <div><Drawing art={HIRING[k][j]()} className="dw-ppl" /><span><span aria-hidden="true" className="dw-lab">{label}</span>{r[j + 1]}</span></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Shell>
    );
  },
  band: (p) => <Band {...p} drawing={<div className="dw-handart"><Drawing art={A.handover()} /></div>} />,
};

/** Homepage: how a project runs, on one long drawing. */
export function HomeProcess({ s, tone }: Parameters<Slots[string]>[0]) {
  return (
    <Shell tone={tone}>
      <Head s={s} />
      <div className="dw-apwide"><Drawing art={A.approachWide()} /></div>
      <ol className="dw-apx">
        {s.items!.map((i, k) => (
          <li key={i.title} style={{ "--z": k } as React.CSSProperties}>
            <Drawing art={A.approachPart(k)} />
            <div><h3 className="card-title">{i.title}</h3><p className="card-description">{i.text}</p></div>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
