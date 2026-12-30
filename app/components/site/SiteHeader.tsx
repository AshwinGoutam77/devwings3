import { Fragment } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Plus } from "lucide-react";
import { menus, type Menu, type MenuGroup, type MenuLink } from "../menu";
import { TechMark } from "./TechMark";
import { A, Btn, vars } from "./ui";

/* Header of every live page. All names and links come from menu.ts. The panels open and close in movement.js. */

const RAIL = [["#0e5f44", "#fff"], ["#e3efd9", "#0b1d16"], ["#cbe89a", "#0b1d16"], ["#c2f440", "#0b1d16"], ["#0b1d16", "#fff"]];
const Icon = ({ of }: { of?: MenuGroup["icon"] }) => { const I = of; return I ? <i><I strokeWidth={1.9} aria-hidden="true" /></i> : null; };

const Words = ({ l }: { l: MenuLink }) => <span><b>{l.title}</b>{l.text && <small>{l.text}</small>}</span>;

function Rail({ menu }: { menu: Menu }) {
  return (
    <div className="rail">
      <ul className="rl">
        {menu.groups.map((g, i) => {
          const p = { className: `rg ${i ? "" : "on"}`, "data-g": i, style: vars({ "--b": RAIL[i][0] }) };
          return <li key={g.label}>{g.href ? <A href={g.href} {...p}><Icon of={g.icon} />{g.label}</A> : <button type="button" {...p}><Icon of={g.icon} />{g.label}</button>}</li>;
        })}
      </ul>
      <div className="rp">
        {menu.groups.map((g, i) => (
          <div key={g.label} className={`gp ${i ? "" : "on"}`} style={vars({ "--b": RAIL[i][0], "--k": RAIL[i][1] })}>
            <ul className="ml two">{g.links.map((l) => <li key={l.href}><A href={l.href}><Icon of={l.icon} /><Words l={l} /></A></li>)}</ul>
            <div className="gc">
              <p>{g.text}</p>
              {g.href && <A className="u" href={g.href}>{g.label} overview</A>}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="pic" src={`/site/menu-${i}.svg`} alt="" width={560} height={460} loading="lazy" decoding="async" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Columns({ menu }: { menu: Menu }) {
  return (
    <div className={`cols c-${menu.key}`}>
      {menu.groups.map((g) => (
        <div key={g.label}>
          <h4>{g.href ? <A href={g.href}>{g.label}</A> : g.label}</h4>
          <ul className={`ml ${g.cols ? `n${g.cols}` : ""}`}>
            {g.links.map((l) => (
              <li key={l.href} className={l.wide ? "wd" : undefined}>
                {l.image
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <A className="im" href={l.href}><img src={l.image} alt="" width={820} height={631} loading="lazy" decoding="async" /><b>{l.title}</b><small>{l.text}</small></A>
                  : <A href={l.href}>{l.icon ? <Icon of={l.icon} /> : <TechMark href={l.href} />}<Words l={l} /></A>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function PhonePanel({ menu }: { menu: Menu }) {
  const link = (label: string, href: string) => <li key={href}><A href={href}>{label}<ChevronRight aria-hidden="true" /></A></li>;
  const folds = menu.layout === "rail";
  return (
    <section className="ps" id={`ps-${menu.key}`} aria-labelledby={`pt-${menu.key}`}>
      <button type="button" className="pback" aria-label="Back to the full menu"><ArrowLeft aria-hidden="true" />Back</button>
      <h2 id={`pt-${menu.key}`}>{menu.label}</h2>
      <div className="psc">
        {menu.groups.map((g) => folds
          ? <details key={g.label} name={`pm-${menu.key}`}><summary>{g.label}<Plus aria-hidden="true" /></summary><ul>{g.href && link(`${g.label} overview`, g.href)}{g.links.map((l) => link(l.title, l.href))}</ul></details>
          : <Fragment key={g.label}><h3>{g.label}</h3><ul>{g.links.map((l) => link(l.title, l.href))}</ul></Fragment>)}
        {menu.strip.map((s) => <A key={s.href} className="all" href={s.href}>{s.label}<ArrowRight aria-hidden="true" /></A>)}
      </div>
    </section>
  );
}

export default function SiteHeader() {
  return (
    <>
      <div className="veil" />
      <header className="hd">
        <div className="bar1">
          <A href="/" aria-label="Devwings home">
            {/* eslint-disable @next/next/no-img-element */}
            <img src="/site/logo.webp" alt="Devwings" width={400} height={116} />
            <img className="lgw" src="/site/logo-white.webp" alt="" width={400} height={116} />
            {/* eslint-enable @next/next/no-img-element */}
          </A>
          <nav aria-label="Main">
            <ul>
              {menus.map((m) => (
                <li key={m.key}>
                  <button type="button" className="mt" aria-expanded={false} aria-controls={`m-${m.key}`}>
                    {m.label}
                    <svg className="cv" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 6 4.5 4.5L12.5 6" /></svg>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <Btn href="/contact">Discuss a Project</Btn>
          <button type="button" className="bg" aria-label="Open menu" aria-expanded={false} aria-controls="pm">
            <svg viewBox="0 0 26 26" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 7.5h18" /><path className="md3" d="M4 13h18" /><path d="M4 18.5h18" /></svg>
          </button>
        </div>
        <div className="mega">
          {menus.map((m) => (
            <div key={m.key} className="mp" id={`m-${m.key}`}>
              {m.layout === "rail" ? <Rail menu={m} /> : <Columns menu={m} />}
              <div className="strip">
                {m.strip.map((s) => <A key={s.href} href={s.href}>{s.label}</A>)}
                <A className="go" href="/contact">Discuss a project</A>
              </div>
            </div>
          ))}
        </div>
        <div className="pm" id="pm">
          <nav className="pmv" aria-label="Phone menu">
            <ul className="pl1">
              {menus.map((m, i) => <li key={m.key} style={vars({ "--i": i })}><button type="button" aria-expanded={false} aria-controls={`ps-${m.key}`}><b>{m.label}</b><ChevronRight aria-hidden="true" /></button></li>)}
            </ul>
            {menus.map((m) => <PhonePanel key={m.key} menu={m} />)}
          </nav>
          <Btn href="/contact">Discuss a Project</Btn>
        </div>
      </header>
    </>
  );
}
