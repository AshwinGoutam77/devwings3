import Image from "next/image";
import type { ReactNode } from "react";
import type { DocItem, DocSection } from "@/utils/doc";
import { pickIcons } from "../doc/icons";
import { work } from "../doc/works";
import type { Arts } from "./art";
import { again, ask as askPortal } from "./drawings";
import type { Look } from "./plan";
import { A, Art, Btn, Go, Head, PlusSign, Raw, Tick, no, rich, slugify, vars } from "./ui";

/* One component for each kind of section. The words come from content/final, the look from plan.ts and site.css. */

export interface Props {
  s: DocSection;
  look: Look;
  arts: Arts;
  /** Makes ids unique on the page */
  id: string;
  /** Drawings made for this very section. Without them the drawings are chosen by the words. */
  own?: { drawings?: string[]; one?: string; /** File name of a drawing */ pic?: string; fit?: string[] };
}

type ShellProps = { look: Look; name: string; id?: string; lift?: boolean; children: ReactNode };

export function Shell({ look, name, id, lift, children }: ShellProps) {
  const dark = look.ground === "ink" || look.ground === "deep";
  return (
    <section id={id || undefined} data-lift={lift || undefined} className={`${name} g-${look.ground} ${dark ? "dark dk" : ""} pad ${look.over ? "crv" : ""} ${look.under ? "pdb" : ""}`}>
      <div className="w">{children}</div>
    </section>
  );
}

const words = (items: DocItem[]) => items.map((i) => ({ title: i.title, text: i.text ?? i.points?.join(" ") }));
/** A drawing made for the page, or one from the library */
const Pic = ({ own, name, className }: { own?: string; name?: string; className?: string }) => (own ? <Raw html={own} /> : <Art name={name!} className={className} />);
const Linked = ({ i, children }: { i: DocItem; children?: ReactNode }) => (i.href ? <A href={i.href}>{children ?? i.title}</A> : <>{children ?? i.title}</>);

const MINT = "#e3efd9", SAGE = "#cbe89a", LIME = "#c2f440", FOG = "#f1f6eb", INK = "#0b1d16", MAIN = "#0e6b4b";
/** Colours from pale to strong, as many as there are steps or rows */
const ramp = (n: number, from = 0): [string, string][] => {
  const all: [string, string][] = [[FOG, INK], [MINT, INK], ["#d7ecba", INK], [SAGE, INK], [LIME, INK], [MAIN, "#fff"]];
  const use = n === 5 && !from ? [0, 1, 3, 4, 5] : Array.from({ length: n }, (_, i) => Math.round(from + (i * (all.length - 1 - from)) / Math.max(1, n - 1)));
  return use.map((k) => all[k]);
};

/* ---------- Cards ---------- */

/** Rows beside one large drawing. The drawing follows the row the visitor points at. */
function List({ s, look, arts, own, id }: Props) {
  const items = s.items!, dark = look.ground === "ink", tones = [MINT, SAGE, dark ? FOG : "#d7ecba", MINT, SAGE, LIME];
  const pics = own?.drawings ? [] : arts.scenes(words(items));
  const inside = (i: DocItem, k: number) => (
    <>
      <span className="mini" style={vars({ "--b": tones[k % 6] })}><Pic own={own?.drawings && again(own.drawings[k])} name={pics[k]} /></span>
      <h3>{i.title}</h3>
      {i.text && <p>{rich(i.text)}</p>}
      {i.href && <span className="go" aria-hidden="true"><Go /></span>}
    </>
  );
  return (
    <Shell look={look} name={`xsv ${look.flip ? "flip" : ""}`} id={id}>
      <Head {...s} />
      <div className="xsg">
        <ul className="xls">
          {items.map((i, k) => <li key={i.title} id={i.id} className={k ? undefined : "on"} data-b={tones[k % 6]}>{i.href ? <A href={i.href}>{inside(i, k)}</A> : <div className="rwi">{inside(i, k)}</div>}</li>)}
        </ul>
        <div className="xst xr" aria-hidden="true">{items.map((i, k) => <div key={i.title} className={k ? undefined : "on"}><Pic own={own?.drawings?.[k]} name={pics[k]} /></div>)}</div>
      </div>
    </Shell>
  );
}

const DOORS: Record<number, [string, string][]> = {
  3: [[MINT, INK], [LIME, INK], ["#fff", INK]],
  4: [["#0f5a43", "#fff"], [MINT, INK], [SAGE, INK], [LIME, INK]],
  5: [["#0f5a43", "#fff"], [MINT, INK], [SAGE, INK], [LIME, INK], ["#fff", INK]],
  6: [["#0f5a43", "#fff"], [MINT, INK], ["#d7ecba", INK], [SAGE, INK], [LIME, INK], ["#fff", INK]],
};

/** Panels that slide over each other; one is open. */
export function Doors({ s, look, arts, own, id, explore }: Props & { /** Names the page on the button */ explore?: boolean }) {
  const items = s.items!, n = items.length, tones = DOORS[Math.min(6, Math.max(3, n))];
  const pics = own?.drawings ? [] : arts.scenes(words(items), tones.map(([, k]) => (k === "#fff" ? "c" : "")));
  return (
    <Shell look={look} name="xqu" id={id}>
      <Head {...s} />
      <div className="svc xdr">
        <div className="one">
          <ol className={`dr n${n}`} style={vars({ "--n": n })}>
            {items.map((i, k) => (
              <li key={i.title} id={i.id} className={k ? undefined : "on"} style={vars({ "--i": k, "--b": tones[k][0], "--k": tones[k][1] })}>
                <h3><button type="button" aria-expanded={!k} aria-controls={`${slugify(s.title)}-${k}`}><span>{i.title}</span><PlusSign /></button></h3>
                <div className="sc" aria-hidden="true"><Pic own={own?.drawings?.[k]} name={pics[k]} className="vg" /></div>
                <div className="cb" id={`${slugify(s.title)}-${k}`}>
                  <div>
                    {i.text && <p>{rich(i.text)}</p>}
                    {i.points && <ul className="pts">{i.points.map((p) => <li key={p}><Tick /><span>{rich(p)}</span></li>)}</ul>}
                    {i.href && (explore ? <Btn href={i.href}>{`Explore ${i.title}`}</Btn> : <A className="rd" href={i.href} aria-label={i.title}><Go /></A>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Shell>
  );
}

const DEAL = [["#fff", INK, ""], [LIME, INK, ""], [INK, "#fff", "b"], [MINT, INK, ""], [SAGE, INK, ""]] as const;

/** Cards dealt out like a hand. */
export function Deal({ s, look, arts, own, id }: Props) {
  const items = s.items!, pics = own?.drawings ? [] : arts.scenes(words(items), DEAL.map((d) => d[2]));
  return (
    <Shell look={look} name="xap" id={id}>
      <Head {...s} />
      <ul className={`deal n${items.length} xr`} style={vars({ "--m": (items.length - 1) / 2 })}>
        {items.map((i, k) => (
          <li key={i.title} id={i.id} style={vars({ "--b": DEAL[k][0], "--k": DEAL[k][1], "--i": k })}>
            <div>
              <Pic own={own?.drawings?.[k]} name={pics[k]} className="pq" />
              <h3><Linked i={i} /></h3>
              {i.text && <p>{rich(i.text)}</p>}
              {i.href && <span className="go" aria-hidden="true"><Go /></span>}
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export const SHEETS: [string, string][] = [[LIME, INK], [MINT, INK], ["#123c2e", "#fff"], [MAIN, "#fff"], [INK, "#fff"], ["#edf4e4", INK]];

/** Six cards. The one the visitor picks changes places with the large one. */
export function Stage({ s, look, arts, own, id }: Props) {
  const items = s.items!, pics = own?.drawings ? [] : arts.scenes(words(items), SHEETS.map(([, k]) => (k === "#fff" ? "c" : "")));
  return (
    <Shell look={look} name="stg" id={id}>
      <Head {...s} />
      <div className="stage">
        {items.map((i, k) => (
          <article key={i.title} id={i.id} className={`sheet ${k ? "" : "on"}`} data-s={k} style={vars({ "--b": SHEETS[k][0], "--k": SHEETS[k][1] })}>
            <u className="bk" aria-hidden="true" />
            <div>
              <h3 tabIndex={-1}><Linked i={i} /></h3>
              {i.text && <p>{rich(i.text)}</p>}
              {i.href && <A className="rd" href={i.href} tabIndex={-1} aria-hidden="true"><Go /></A>}
            </div>
            <Pic own={own?.drawings?.[k]} name={pics[k]} className="sp" />
            <button type="button" className={`pl ${SHEETS[k][1] === "#fff" ? "li" : ""}`} aria-label={`Show the answer: ${i.title}`}><i aria-hidden="true"><PlusSign /></i></button>
          </article>
        ))}
      </div>
    </Shell>
  );
}

/** Two or three panels that overlap a little. */
export function Panels({ s, look, arts, own, id, numbers = false }: Props & { numbers?: boolean }) {
  const items = s.items!, tones = items.length === 2 ? [[MINT, INK, ""], [INK, "#fff", "b"]] : [[MINT, INK, ""], [SAGE, INK, ""], [INK, "#fff", "b"]];
  const pics = own?.drawings ? [] : arts.scenes(words(items), tones.map((t) => t[2]) as ("" | "b")[]);
  return (
    <Shell look={look} name="xsg3" id={id}>
      <Head {...s} />
      <PanelRow items={items} tones={tones} pics={pics} own={own} numbers={numbers} />
    </Shell>
  );
}

function PanelRow({ items, tones, pics, own, numbers }: { items: DocItem[]; tones: string[][]; pics: string[]; own?: Props["own"]; numbers?: boolean }) {
  return (
    <ol className="xss xr" style={vars({ "--n": items.length })}>
      {items.map((i, k) => (
        <li key={i.title} id={i.id} style={vars({ "--i": k, "--b": tones[k][0], "--k": tones[k][1] })}>
          <Pic own={own?.drawings?.[k]} name={pics[k]} />
          <h3>{numbers && <span className="no">{no(k)}</span>} <Linked i={i} /></h3>
          {i.text && <p>{rich(i.text)}</p>}
          {i.href && <span className="go" aria-hidden="true"><Go /></span>}
        </li>
      ))}
    </ol>
  );
}

export function Cards(p: Props) {
  switch (p.look.form) {
    case "doors": return <Doors {...p} />;
    case "deal": return <Deal {...p} />;
    case "stage": return <Stage {...p} />;
    case "panels": return <Panels {...p} />;
    default: return <List {...p} />;
  }
}

/** Three signs of trouble, what they look like in daily work and the turning point. */
export function Challenge({ s, look, arts, own, id }: Props) {
  const items = s.items!, tones = [[MINT, INK, ""], [SAGE, INK, ""], [INK, "#fff", "b"]];
  const icons = pickIcons(s.list!.map((title) => ({ title })));
  return (
    <Shell look={look} name="xsg3" id={id}>
      <Head {...s} />
      <PanelRow items={items} tones={tones} pics={own?.drawings ? [] : arts.scenes(words(items), ["", "", "b"])} own={own} numbers />
      <div className="xfa">
        <div className="xfq">
          <p>{s.label}</p>
          <ul>{s.list!.map((t, k) => { const I = icons[k]; return <li key={t}><I strokeWidth={1.9} aria-hidden="true" /><span>{t}</span></li>; })}</ul>
        </div>
        <p className="xba"><b>{s.banner!.title}</b> <span>{s.banner!.text}</span></p>
      </div>
    </Shell>
  );
}

/* ---------- Photo sections ---------- */

const PHOTO = { width: 1100, height: 820 };

/** What the page is about: text, photo and the four main points in one strip. */
export function Overview({ s, look, id }: Props) {
  const icons = pickIcons(s.list!.map((title) => ({ title })));
  return (
    <Shell look={look} name="bov" id={id}>
      <div className={`bog ${look.flip ? "flip" : ""}`}>
        <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}</div>
        <Image src={s.photo!} alt="" {...PHOTO} sizes="(min-width:1000px) 50vw, 100vw" />
      </div>
      <ul className="boi" style={vars({ "--n": s.list!.length })}>
        {s.list!.map((t, k) => { const I = icons[k]; return <li key={t}><I strokeWidth={1.9} aria-hidden="true" /><span>{rich(t)}</span></li>; })}
      </ul>
    </Shell>
  );
}

/** Photo on top of the page's main promises, each with its own drawing. */
export function PhotoCards({ s, look, arts, id, photo }: Props & { photo?: string }) {
  const pics = arts.minis(words(s.items!));
  return (
    <Shell look={look} name="bov" id={id}>
      <div className={`bog ${look.flip ? "flip" : ""}`}>
        <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}</div>
        <Image src={photo ?? s.photo!} alt="" {...PHOTO} sizes="(min-width:1000px) 50vw, 100vw" />
      </div>
      <ul className="boi full" style={vars({ "--n": s.items!.length })}>
        {s.items!.map((i, k) => <li key={i.title}><Art name={pics[k]} /><h3>{i.title}</h3><p>{rich(i.text!)}</p></li>)}
      </ul>
    </Shell>
  );
}

/** A tall photo with the points on a panel that lies over its edge. */
export function PhotoList({ s, look, id, photo, alt = "" }: Props & { photo?: string; alt?: string }) {
  const icons = pickIcons(words(s.items!));
  return (
    <Shell look={look} name="phl" id={id}>
      <Head {...s} />
      <div className={`plg ${look.flip ? "flip" : ""}`}>
        <Image src={photo ?? s.photo!} alt={alt} {...PHOTO} sizes="(min-width:1000px) 45vw, 100vw" />
        <ul>{s.items!.map((i, k) => { const I = icons[k]; return <li key={i.title}><I strokeWidth={1.8} aria-hidden="true" /><div><h3>{i.title}</h3><p>{rich(i.text!)}</p></div></li>; })}</ul>
      </div>
    </Shell>
  );
}

/* ---------- Text, lists, tables ---------- */

export function Text({ s, look, arts, own, id }: Props) {
  if (look.form === "tap") return <Tap s={s} look={look} arts={arts} id={id}>{s.intro?.map((t) => <p key={t}>{rich(t)}</p>)}</Tap>;
  const dark = look.form === "dark";
  const pic = own?.one ? <Raw html={own.one} /> : <Art name={arts.pair({ title: s.title, text: s.intro?.join(" ") }, dark ? "c" : "")} />;
  return dark
    ? <Shell look={look} name={`bwn ${look.flip ? "flip" : ""}`} id={id}><div className="xr">{pic}</div><div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t}>{rich(t)}</p>)}</div></Shell>
    : <Shell look={look} name={`xfd ${look.flip ? "flip" : ""}`} id={id}><div className="xfv">{pic}</div><div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t}>{rich(t)}</p>)}</div></Shell>;
}

/** Second-layer content: one line that opens with a tap. The closed text stays in the page, so search engines can read it. */
function Tap({ s, look, arts, children }: { s: DocSection; look: Look; arts: Arts; id: string; children: ReactNode }) {
  return (
    <section id={slugify(s.title)} className={`tap g-${look.ground} pad ${look.over ? "crv" : ""} ${look.under ? "pdb" : ""}`}>
      <div className="w">
        <details className={s.type === "questions" ? "dk" : undefined}>
          <summary><Art name={arts.minis([{ title: s.title, text: s.list?.join(" ") }])[0]} /><h2>{s.title}</h2><i className="pm1" aria-hidden="true"><PlusSign /></i></summary>
          <div className="tpb">
            {s.type !== "text" && s.intro?.map((t) => <p key={t}>{rich(t)}</p>)}
            {children}
          </div>
        </details>
      </div>
    </section>
  );
}

/** Boxes the visitor can tick. Nothing is saved or sent. */
const TickRow = ({ t, k }: { t: string; k: number }) => (
  <li data-i={k}><label><input type="checkbox" autoComplete="off" /><Tick /><span>{t}</span></label></li>
);

export function Checklist({ s, look, arts, own, id }: Props) {
  if (look.form === "tap") return <Tap s={s} look={look} arts={arts} id={id}><ul className="tpl">{s.list!.map((t) => <li key={t}><Tick cross={s.negative} /><span>{rich(t)}</span></li>)}</ul></Tap>;
  const light = look.form === "light", n = s.list!.length;
  return (
    <Shell look={look} name={`bse ${light ? "lit" : ""} ${look.flip ? "flip" : ""} ${s.tick ? "tck" : ""} ${n > 6 ? "long" : ""}`} id={id || slugify(s.title)} lift={!s.tick}>
      <div className="bsv xr">{own?.one ? <Raw html={own.one} /> : <Art name={arts.pair({ title: s.title, text: s.list!.join(" ") }, light ? "" : "b")} />}</div>
      <div>
        <h2>{s.title}</h2>
        {s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}
        <ul className="bsq">{s.list!.map((t, k) => (s.tick ? <TickRow key={t} t={t} k={k} /> : <li key={t} data-i={k}><Tick cross={s.negative} /><span>{rich(t)}</span></li>))}</ul>
      </div>
    </Shell>
  );
}

/** Each row is a coloured bar. On phones it becomes a small stack, so nothing is hidden. */
export function Table({ s, look, arts, own, id }: Props) {
  const head = s.head!, rows = s.rows!, wide = head.length > 4, pics = wide || own?.drawings ? [] : arts.minis(rows.map(([title, ...rest]) => ({ title, text: rest.join(" ") })));
  const tones = rows.length === 3 ? [MINT, SAGE, LIME] : rows.map((_, i) => [MINT, "#ecf4e3", "#dcedc4", "#ecf4e3"][i % 4]);
  return (
    <Shell look={look} name="btb" id={id}>
      <Head {...s} />
      <table className={`btt xr c${head.length} ${rows.length === 3 && head.length < 4 ? "big" : ""} ${wide ? "wide" : ""}`} role="table" style={vars({ "--c": head.length })}>
        <thead role="rowgroup"><tr role="row">{head.map((h, k) => <th key={k} role="columnheader" scope="col">{h || <span className="bsr">Compare</span>}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.map((r, k) => (
            <tr key={r[0]} role="row" style={vars({ "--b": tones[k], "--i": k })}>
              {r.map((c, i) => (i === 0
                ? <th key={i} role="rowheader" scope="row">{!wide && <Pic own={own?.drawings?.[k]} name={pics[k]} />}<span>{rich(c)}</span></th>
                : <td key={i} role="cell"><small aria-hidden="true">{head[i]}</small>{rich(c)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

/** Steps as panels that grow, or as pictures that climb. */
export function Steps({ s, look, arts, own, id }: Props) {
  const items = s.items!, n = items.length;
  if (look.form === "climb" || s.type === "process") {
    const pics = own?.drawings ? [] : arts.scenes(words(items));
    return (
      <Shell look={look} name="clm" id={id}>
        <Head {...s} />
        <ol className="climb">{items.map((i, k) => <li key={i.title}><Pic own={own?.drawings?.[k]} name={pics[k]} className="iso" /><h3><span className="no">{no(k)}.</span> {i.title}</h3><p>{rich(i.text!)}</p></li>)}</ol>
      </Shell>
    );
  }
  const tones = ramp(n, look.ground === "mist" ? 1 : 0), pics = own?.drawings ? [] : arts.scenes(words(items), tones.map(([, k]) => (k === "#fff" ? "c" : "")));
  return (
    <Shell look={look} name="bst" id={id}>
      <Head {...s} />
      <ol className={`bsl n${n} xr`} style={vars({ "--n": n > 5 ? Math.ceil(n / 2) : n })}>
        {items.map((i, k) => (
          <li key={i.title} style={vars({ "--i": n > 5 ? k % Math.ceil(n / 2) : k, "--b": tones[k][0], "--k": tones[k][1] })}>
            <Pic own={own?.drawings?.[k]} name={pics[k]} />
            <h3><span className="no">{no(k)}</span> {i.title}</h3>
            {i.text && <p>{rich(i.text)}</p>}
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export function Fit({ s, look, own, id }: Props) {
  const sides = [[s.labels![0], s.good!, "#0f4a37", "#fff", "#ffffff33", "mini-target-1.svg"], [s.labels![1], s.other!, look.ground === "white" ? MINT : "#fff", INK, "#0b1d1629", "mini-compare-1.svg"]] as const;
  return (
    <Shell look={look} name="xrc" id={id}>
      <Head {...s} />
      <div className="xft xr">
        {sides.map(([title, list, b, k, l, pic], i) => (
          <div key={title} className={i ? undefined : "dk"} style={vars({ "--b": b, "--k": k, "--l": l })}>
            <header><h3>{title}</h3><Pic own={own?.fit?.[i]} name={pic} /></header>
            <ul>{list.map((t) => <li key={t}><Tick cross={i === 1} /><span>{rich(t)}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function Band({ s, look, arts, own, id, children }: Props & { children?: ReactNode }) {
  return (
    <Shell look={look} name="xye" id={id}>
      <div className={`xyb ${look.flip ? "" : "bad"} xr`}>
        <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t}>{rich(t)}</p>)}{children}</div>
        {own?.one ? <Raw html={own.one} /> : <Art name={arts.pair({ title: s.title, text: s.intro?.join(" ") })} className="xyears" />}
      </div>
    </Shell>
  );
}

/** Questions that must be answered before the work starts. */
export function Questions({ s, look, arts, own, id }: Props) {
  if (look.form === "tap") return <Tap s={s} look={look} arts={arts} id={id}><ol className="tpl num">{s.list!.map((t, k) => <li key={t}><span className="no">{no(k)}</span><span>{rich(t)}</span></li>)}</ol></Tap>;
  return (
    <Shell look={look} name={`qst ${s.list!.length > 5 ? "long" : ""}`} id={id}>
      <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}{own?.pic ? <Art name={own.pic} /> : own?.one ? <Raw html={own.one} /> : <Art name={arts.pair({ title: s.title, text: "question " + s.list!.join(" ") }, "b")} />}</div>
      <ol>{s.list!.map((t, k) => <li key={t}><span className="no">{no(k)}</span><span>{rich(t)}</span></li>)}</ol>
    </Shell>
  );
}

/* ---------- Work ---------- */

/** A typical case, until the team adds a real project: what comes in, what we do and what stays. */
export function Sample({ s, look, arts, id }: Props) {
  const icons = pickIcons(words(s.items!));
  return (
    <Shell look={look} name="bwo smp" id={id}>
      <Head {...s} />
      <div className="spg">
        <div className="spv xr"><small>{s.label}</small><Art name={arts.pair({ title: s.title, text: s.items!.map((i) => i.text).join(" ") })} /></div>
        <ol>{s.items!.map((i, k) => { const I = icons[k]; return <li key={i.title}><I strokeWidth={1.9} aria-hidden="true" /><div><h3>{i.title}</h3><p>{rich(i.text!)}</p></div></li>; })}</ol>
      </div>
    </Shell>
  );
}

/** Client projects, one wide picture each. */
export function Work({ s, look, arts, id }: Props) {
  return (
    <Shell look={look} name={`bwo ${s.items!.length > 1 ? "many" : ""}`} id={id || slugify(s.title)}>
      <Head {...s} />
      {s.items!.map((x, k) => {
        const w = work(x.title, x.label, x.text);
        const picture = w.image ? <Image src={w.image} alt={w.href ? "" : w.alt} fill sizes="(min-width:1000px) 60vw, 100vw" /> : <span className="bpd"><Art name={arts.pair({ title: w.label, text: w.text })} /></span>;
        return (
          <article key={w.title} className={`bpr ${k % 2 ? "rev" : ""}`}>
            {w.href ? <A className="bpi cursorglow" href={w.href} tabIndex={-1} aria-hidden="true">{picture}</A> : <div className="bpi">{picture}</div>}
            <div>
              <small>{w.label}</small>
              <h3>{w.title}</h3>
              {w.text && <p>{w.text}</p>}
              {w.href && <A className="rd" href={w.href}><span>{w.cta}<span className="bsr">: {w.title}</span></span><i aria-hidden="true"><Go /></i></A>}
            </div>
          </article>
        );
      })}
    </Shell>
  );
}

const SHOTS: Record<string, string> = { "KPI Digital": "work-kpi-digital", "Pip Pip Yalah": "work-pip-pip-yalah", "World Caregivers": "work-world-caregivers", Metrotest: "work-metrotest", "Big Bang": "work-big-bang" };
const DOOR = [LIME, MINT, SAGE, "#fff", LIME];

/** A turning gallery of client projects. */
export function Gallery({ s, look, id, home = false }: Omit<Props, "arts"> & { home?: boolean }) {
  const items = s.items!.map((x) => work(x.title, x.label, x.text));
  return (
    <section id={id} className={`xwo work dark ${look.over ? "crv" : ""} pad ${look.under ? "pdb" : ""} ${home ? "hm" : ""}`}>
      <div className="cw">
        <div className="w"><Head {...s} /></div>
        <div className="cfs" role="group" tabIndex={0} aria-label="Client projects. Use the left and right arrow keys to change the project.">
          {items.map((w, k) => (
            <article key={w.title} className={`cf ${w.title === "Metrotest" ? "m" : ""}`} style={vars({ "--g": DOOR[k % 5], "--img": `url(/site/${SHOTS[w.title]}.webp)` })}>
              <div className="inf">
                <small>{w.label}</small>
                <h3>{w.href ? <A href={w.href}>{w.title}</A> : w.title}</h3>
                <p>{w.text}</p>
                {w.href && <A className="rd" href={w.href}><span>{w.cta}</span><i aria-hidden="true"><Go /></i></A>}
              </div>
              <i role="img" aria-label={`${w.title} website`} className="cursorglow" />
              <u className="dm" />
            </article>
          ))}
        </div>
        <p className="cft" aria-live="polite" />
        <div className="cdt" role="group" aria-label="Choose a project">{items.map((w, k) => <button key={w.title} type="button" aria-pressed={!k} aria-label={`Show ${w.title}`} />)}</div>
      </div>
    </section>
  );
}

/* ---------- Links and questions ---------- */

export function Related({ s, look, arts, own, id }: Props) {
  const items = s.items!, pics = own?.drawings ? [] : items.length === 1 ? arts.minis(words(items)) : arts.minis(words(items));
  if (items.length === 1) {
    const [i] = items;
    return (
      <Shell look={look} name="xre" id={id}>
        <h2>{s.title}</h2>
        <A className="xrl xr" href={i.href!}><Pic own={own?.drawings?.[0]} name={pics[0]} /><span><b>{i.title}</b>{i.text && <small>{i.text}</small>}</span><i className="go" aria-hidden="true"><Go /></i></A>
      </Shell>
    );
  }
  return (
    <Shell look={look} name="bre" id={id}>
      <Head {...s} />
      <LinkCards items={items} pics={pics} own={own?.drawings} />
    </Shell>
  );
}

export const LinkCards = ({ items, pics, own }: { items: DocItem[]; pics: string[]; own?: string[] }) => (
  <ul className={`brl n${items.length} xr`}>
    {items.map((i, k) => <li key={i.title}><A href={i.href!}><Pic own={own?.[k]} name={pics[k]} /><b>{i.title}</b>{i.text && <small>{i.text}</small>}<i className="go" aria-hidden="true"><Go /></i></A></li>)}
  </ul>
);

/** Rows of questions; the first one is open. */
export function QuestionRows({ faqs, id, level: H = "h3" }: { faqs: { question: string; answer: string }[]; id: string; level?: "h3" | "h4" }) {
  return (
    <div className="xqa">
      {faqs.map((f, k) => (
        <div key={f.question} className={k ? undefined : "on"}>
          <H><button type="button" aria-expanded={!k} aria-controls={`${id}-${k}`}><span className="no">{no(k)}</span><span>{f.question}</span><i className="pm1" aria-hidden="true"><PlusSign /></i></button></H>
          <div className="xan" id={`${id}-${k}`}><div><p>{rich(f.answer)}</p></div></div>
        </div>
      ))}
    </div>
  );
}

export function Faq({ s, look, own, id, aside }: Omit<Props, "arts"> & { aside?: ReactNode }) {
  return (
    <Shell look={look} name="xfa2" id={id}>
      <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}{aside ?? (own?.pic ? <Art name={own.pic} /> : <Raw html={own?.one ?? askPortal} />)}</div>
      <QuestionRows faqs={s.faqs!} id={slugify(s.title)} />
    </Shell>
  );
}

/* ---------- One page only ---------- */

export function Figures({ s, look, arts, id }: Props) {
  const pics = arts.scenes(s.items!.map((i) => ({ title: i.text! })), ["", "", "b"]), tones = [[MINT, INK], [SAGE, INK], [INK, "#fff"]];
  return (
    <Shell look={look} name="xsg3" id={id || "results"}>
      <Head {...s} />
      <dl className="xss fgs xr" style={vars({ "--n": s.items!.length })}>
        {s.items!.map((i, k) => <div key={i.title} style={vars({ "--i": k, "--b": tones[k][0], "--k": tones[k][1] })}><Art name={pics[k]} /><dt>{i.text}</dt><dd>{i.title}</dd></div>)}
      </dl>
    </Shell>
  );
}

/** Process page: what happens in a stage, what the client holds after it and what we need. */
export function Stages({ s, look, arts, id }: Props) {
  const tones = [MINT, "#d7ecba", SAGE, LIME], pics = arts.scenes(words(s.items!));
  return (
    <Shell look={look} name="sta" id={id}>
      <Head {...s} />
      <ol className="xr">
        {s.items!.map((i, k) => {
          const [text, hold, need] = i.text!.split(/\s*(?:You hold|We need):\s*/);
          return (
            <li key={i.title} style={vars({ "--b": tones[k % 4], "--i": k })}>
              <Art name={pics[k]} />
              <div><h3><span className="no">{k + 1}.</span> {i.title}</h3><p>{rich(text)}</p></div>
              {[["You hold", hold], ["We need", need]].map(([label, t]) => <div key={label} className="hn"><b>{label}</b><p>{rich(t.charAt(0).toUpperCase() + t.slice(1))}</p></div>)}
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}

export const Industries = ({ s, look, arts, id }: Props) => (
  <Shell look={look} name="bre" id={id}><Head {...s} /><LinkCards items={s.items!} pics={arts.scenes(words(s.items!))} /></Shell>
);
