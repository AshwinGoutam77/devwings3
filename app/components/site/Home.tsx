import { ArrowUpRight } from "lucide-react";
import type { Doc, DocItem, DocSection } from "@/utils/doc";
import JsonLd from "../JsonLd";
import { SHEETS } from "./blocks";
import { again, once } from "./drawings";
import HomeForm from "./HomeForm";
import { build, situations, steps, svs } from "./iso/home.js";
import Site from "./Site";
import { A, Art, Btn, no, PlusSign, Raw, vars } from "./ui";

/* The homepage. Its design is the approved example 38, its words come from content/final/home.json. */

interface HomeLink { label: string; href: string }
interface HomeItem extends DocItem { /** Words on the button */ cta?: string; links?: HomeLink[] }
interface HomeSection extends Omit<DocSection, "items"> {
  eyebrow?: string;
  items?: HomeItem[];
  links?: HomeLink[];
  person?: { label: string; name: string; role: string; text: string };
  formTitle?: string;
}

/** Pictures of the first screen: place and size of the project inside each glass plate, cut from its own picture */
const WALL: [file: string, name: string, href: string, box: [string, string, string, string], size: string, position: string, round: number][] = [
  ["popipro", "Popipro", "/work", ["27.4%", "5%", "44.9%", "90.5%"], "222.72% 110.50%", "49.73% 52.63%", 0.012],
  ["kpi-digital", "KPI Digital", "/work", ["35.1%", "9.7%", "30.1%", "80.6%"], "332.23% 124.07%", "50.21% 50%", 0.05],
  ["rightfirms", "RightFirms", "/work", ["28.3%", "4.4%", "43.8%", "91.3%"], "228.31% 109.53%", "50.36% 50.57%", 0.012],
  ["pip-pip-yalah", "Pip Pip Yalah", "/work/pip-pip-yalah", ["31.5%", "0%", "38.5%", "100%"], "259.74% 100%", "51.22% 0%", 0.05],
  ["big-bang", "Big Bang", "/work/bigbang", ["29%", "6.2%", "42.4%", "84.7%"], "235.85% 118.06%", "50.35% 40.52%", 0.012],
  ["world-caregivers", "World Caregivers", "/work/world-caregivers", ["30.3%", "0%", "39.7%", "100%"], "251.89% 100%", "50.25% 0%", 0.05],
];

/** The four drawings share pieces, so each gets ids of its own */
const SERVICES = svs.map((x: string, i: number) => once(x).replace(/(["(#])([gu])(\d{2,})/g, `$1s${i}$2$3`));

const LOGOS = [
  ["kpi", "KPI Mining Solutions"], ["big-bang", "Big Bang"], ["promotex", "Promotex"], ["watec", "Watec"], ["wcg", "World Caregivers"],
  ["tefron", "Tefron"], ["vetradent", "Vetradent"], ["pip-pip-yalah", "Pip Pip Yalah"], ["metro-test", "Metrotest"],
];

/** Picture and door colour of each project in the gallery, in the order of the content file */
const SHOTS = [["kpi-digital", "#c2f440"], ["pip-pip-yalah", "#e3efd9"], ["world-caregivers", "#cbe89a"], ["metrotest", "#fff"], ["big-bang", "#c2f440"]];
const CARDS = [["#fff", "#0b1d16"], ["#c2f440", "#0b1d16"], ["#0b1d16", "#fff"], ["#e3efd9", "#0b1d16"]];
const PANELS = [["hero-pricing.svg", "#c2f440", "#0b1d16"], ["hero-engagement-models.svg", "#0f5a43", "#fff"], ["hero-insights.svg", "#e3efd9", "#0b1d16"]];

const Quote = () => <svg viewBox="0 0 64 46" aria-hidden="true"><path d="M0 46V26C0 10 8 2 24 0v9c-7 2-10 6-10 13h10v24zM38 46V26C38 10 46 2 62 0v9c-7 2-10 6-10 13h10v24z" fill="currentColor" /></svg>;
const Out = () => <ArrowUpRight aria-hidden="true" />;

/** Small line above the heading, the heading, and the sentence beside it */
const Top = ({ s }: { s: HomeSection }) => (
  <div className="top">
    <div>{s.eyebrow && <p className="ey">{s.eyebrow}</p>}<h2>{s.title}</h2></div>
    {s.intro && <div>{s.intro.map((t) => <p key={t}>{t}</p>)}</div>}
  </div>
);

/** Buttons under a section: the second one is only a line */
const Buttons = ({ s, line = false }: { s: HomeSection; line?: boolean }) => (
  <div className="ctr">{s.links!.map((l, i) => <Btn key={l.href} href={l.href} line={line || i > 0}>{l.label}</Btn>)}</div>
);

function FirstScreen({ page }: { page: Doc }) {
  const words = page.label.split(" · ");
  const [first, second] = page.h1.split(/(?<=,) /);
  const cut = second.lastIndexOf(" and ");
  const pair = (a: string, b: string) => <span className="nb">{a} <i>·</i> {b}</span>;
  return (
    <section className="hero dark">
      <div className="arcs" aria-hidden="true"><i className="fl" /></div>
      <div className="hh"><div className="w">
        <p className="hey">{pair(words[0], words[1])} <i className="md">·</i> {pair(words[2], words[3])}</p>
        <h1>
          <span>{first.split(" ").map((w, i) => <span key={w}>{i > 0 && " "}<span className="nb">{w}</span></span>)}</span>{" "}
          <span>{second.slice(0, cut)} <span className="nb">{second.slice(cut + 1)}</span></span>
        </h1>
        <p>{page.intro}</p>
        <div className="a"><Btn href="/contact">{page.cta}</Btn><Btn href={page.second!.href} line>{page.second!.label}</Btn></div>
      </div></div>
      <div className="hwall" role="group" aria-label="Client work">
        <div className="rg3">
          {WALL.map(([file, name, href, [left, top, width, height], bs, bp, r]) => (
            <A key={file} href={href} draggable={false} aria-label={`${name} project`} className="cursorglow" style={vars({ "--im": `url(/site/hw-${file}.webp)` })}>
              <u className="rf" /><i className="gl" />
              <i className="dv" style={{ left, top, width, height, ...vars({ "--bs": bs, "--bp": bp, "--r": r }) }} />
              <b>{name}</b>
            </A>
          ))}
        </div>
      </div>
      <div className="dots" role="group" aria-label="Choose a project">{WALL.map(([file, name], i) => <button key={file} type="button" aria-pressed={!i} aria-label={`Show ${name}`} />)}</div>
    </section>
  );
}

function Proof({ s }: { s: HomeSection }) {
  return (
    <section className="proof">
      <div className="w">
        <Top s={s} />
        <div className="tb">
          <canvas className="bf" aria-hidden="true" />
          <ul className="tr">{s.items!.map((i, k) => <li key={i.title} className={k ? undefined : "on"}><button type="button" aria-pressed={!k}><b>{i.title}</b><span>{i.text}</span></button></li>)}</ul>
        </div>
      </div>
      <div className="belt" role="group" aria-label="Clients. Use the arrow keys to move the row." tabIndex={0}>
        <ul>
          {[0, 1].flatMap((n) => LOGOS.map(([file, name]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <li key={file + n} aria-hidden={n ? true : undefined}><img src={`/logos/${file}.webp`} alt={n ? "" : name} loading="lazy" draggable={false} /></li>
          )))}
        </ul>
      </div>
      <div className="w"><Buttons s={s} /></div>
    </section>
  );
}

/** Four doors that slide over each other; the open one shows its drawing and its services. */
function Capabilities({ s }: { s: HomeSection }) {
  return (
    <section className="svc dark" id="services"><div className="w">
      <Top s={s} />
      <div className="one"><ol className="dr fit">
        {s.items!.map((i, k) => (
          <li key={i.title} className={k ? undefined : "on"} style={vars({ "--i": k })}>
            <h3><button type="button" aria-expanded={!k} aria-controls={`cap${k}`}><span><span className="no">{no(k)}.</span> {i.title}</span><PlusSign /></button></h3>
            <div className="sc" aria-hidden="true"><Raw html={SERVICES[k]} /></div>
            <div className="cb" id={`cap${k}`}><div>
              <p className="ld1">{i.label}</p>
              <p>{i.text}</p>
              <div className="ra"><Btn href={i.href!}>{i.cta}</Btn></div>
              <div className="ln">
                <p className="el">Explore Our Services</p>
                <ul className="lk">{i.links!.map((l) => <li key={l.label}><A href={l.href}>{l.label}<Out /></A></li>)}</ul>
              </div>
            </div></div>
          </li>
        ))}
      </ol></div>
      <Buttons s={s} line />
    </div></section>
  );
}

/** Six cards; the one the visitor picks changes places with the large one. */
function Challenges({ s }: { s: HomeSection }) {
  return (
    <section className="why" id="why"><div className="w">
      <Top s={s} />
      <div className="stage">
        {s.items!.map((i, k) => {
          const [b, ink] = SHEETS[k], light = ink === "#fff";
          return (
            <article key={i.title} id={`sit${k}`} className={`sheet ${k ? "" : "on"}`} data-s={k} style={vars({ "--b": b, "--k": ink })}>
              <u className="bk" aria-hidden="true" />
              <div><h3>{i.title}</h3><p>{i.text}</p><Btn href={i.href!} className={light ? "" : "ink"}>{i.cta}</Btn></div>
              <Raw html={situations[k]} />
              <button type="button" className={`pl ${light ? "li" : ""}`} aria-label={`Show the answer: ${i.title}`}><i aria-hidden="true"><PlusSign /></i></button>
            </article>
          );
        })}
      </div>
      <Buttons s={s} />
    </div></section>
  );
}

function Work({ s }: { s: HomeSection }) {
  return (
    <section className="work dark" id="work"><div className="cw">
      <div className="w"><Top s={s} /></div>
      <div className="cfs" role="group" tabIndex={0} aria-label="Client projects. Use the left and right arrow keys to change the project.">
        {s.items!.map((i, k) => (
          <article key={i.title} className={`cf ${i.title === "Metrotest" ? "m" : ""}`} style={vars({ "--g": SHOTS[k][1], "--img": `url(/site/work-${SHOTS[k][0]}.webp)` })}>
            <div className="inf">
              <small>{i.label}</small><h3><A href={i.href!}>{i.title}</A></h3><p>{i.text}</p>
              <A className="go3" href={i.href!} tabIndex={-1} aria-hidden="true"><Out /></A>
            </div>
            <i role="img" aria-label={`${i.title} website`} className="cursorglow" />
            <u className="dm" />
          </article>
        ))}
      </div>
      <p className="cft" aria-live="polite" />
      <div className="w">
        <div className="cdt" role="group" aria-label="Choose a project">{s.items!.map((i, k) => <button key={i.title} type="button" aria-pressed={!k} aria-label={`Show ${i.title}`} />)}</div>
        <Buttons s={s} />
      </div>
    </div></section>
  );
}

/* The three reviews are samples: see "note" in content/final/home.json. Replace them with real client words before launch. */
function Feedback({ s }: { s: HomeSection }) {
  return (
    <section className="fb light" id="feedback"><div className="w">
      <Top s={s} />
      <ul className="fbs">
        {s.items!.map((i) => (
          <li key={i.title}>
            <Quote /><p>{i.text}</p>
            <div><i aria-hidden="true">{i.title.split(" ").map((w) => w[0]).join("")}</i><div><b>{i.title}</b><span>{i.label}</span></div></div>
          </li>
        ))}
      </ul>
    </div></section>
  );
}

function Difference({ s }: { s: HomeSection }) {
  const p = s.person!;
  return (
    <section className="boss light" id="founder"><div className="w">
      <div className="bt">
        <div><p className="ey">{s.eyebrow}</p><h2>{s.title}</h2></div>
        <div>{s.intro!.map((t) => <p key={t} className="in">{t}</p>)}<Btn href={s.links![0].href}>{s.links![0].label}</Btn></div>
      </div>
      <ul>
        {s.items!.map((i, k) => (
          <li key={i.title} className={k ? undefined : "on"}><h3><button type="button"><span>{i.title}</span><PlusSign /></button></h3><div className="bx"><div><p>{i.text}</p></div></div></li>
        ))}
      </ul>
      <div className="bp">
        <span /><span /><span />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/site/founder.webp" alt={`${p.name}, ${p.role}`} width={392} height={609} loading="lazy" />
        <div className="plate"><p className="ey">{p.label}</p><div><b>{p.name}</b><span>{p.role}</span></div><p className="bio">{p.text}</p></div>
      </div>
    </div></section>
  );
}

function Audience({ s }: { s: HomeSection }) {
  return (
    <section className="who aud dark" id="who"><div className="w">
      <Top s={s} />
      <ul className="deal xr">
        {s.items!.map((i, k) => (
          <li key={i.title} style={vars({ "--b": CARDS[k][0], "--k": CARDS[k][1], "--i": k })}>
            <A href={i.href!}><Art name={`home-aud-${k}.svg`} className="pq" /><h3>{i.title}</h3><p>{i.text}</p><span className="go2">{i.cta}</span></A>
          </li>
        ))}
      </ul>
    </div></section>
  );
}

function Approach({ s }: { s: HomeSection }) {
  return (
    <section className="proc"><div className="w">
      <Top s={s} />
      <ol className="climb">{s.items!.map((i, k) => <li key={i.title}><Raw html={steps[k]} /><h3><span className="no">{no(k)}.</span> {i.title}</h3><p>{i.text}</p></li>)}</ol>
      <Buttons s={s} />
    </div></section>
  );
}

function More({ s }: { s: HomeSection }) {
  return (
    <section className="xpl dark" id="explore"><div className="w">
      <p className="ey">{s.eyebrow}</p><h2>{s.title}</h2>
      <ul className="xpc">
        {s.items!.map((i, k) => {
          const [art, b, ink] = PANELS[k];
          return <li key={i.title} style={vars({ "--b": b, "--k": ink, "--i": k })}><Art name={art} className="xpi" /><h3><A href={i.href!}>{i.title}</A></h3><p>{i.text}</p><Btn href={i.href!}>{i.cta}</Btn></li>;
        })}
      </ul>
    </div></section>
  );
}

export default function Home({ page }: { page: Doc }) {
  const s = Object.fromEntries((page.sections as HomeSection[]).map((x) => [x.type, x]));
  return (
    <Site>
      <main className="hme">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": page.schema }} />
        <div className="opn">
          <FirstScreen page={page} />
          <div className="over light"><Proof s={s.proof} /></div>
        </div>
        <div className="svw">
          <Capabilities s={s.capabilities} />
          <div className="light up"><Challenges s={s.challenges} /></div>
        </div>
        <Work s={s.work} />
        <Feedback s={s.feedback} />
        <Difference s={s.difference} />
        <div className="light">
          <Audience s={s.audience} />
          <Approach s={s.process} />
          <More s={s.more} />
        </div>
        <section className="end light" id="contact"><div className="w"><div className="g">
          <div className="ask3">
            <h2>{s.enquiry.title}</h2>
            {s.enquiry.intro!.map((t) => <p key={t}>{t}</p>)}
            <Btn href={s.enquiry.links![0].href} className="go1">{s.enquiry.links![0].label}</Btn>
            <div className="bld" aria-hidden="true"><Raw html={again(build)} /></div>
          </div>
          <HomeForm title={s.enquiry.formTitle!} />
        </div></div></section>
      </main>
    </Site>
  );
}
