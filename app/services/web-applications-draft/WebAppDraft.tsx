import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { work } from "../../components/doc/works";
import { getTrail, type Doc } from "@/utils/doc";
import { rich } from "@/utils/rich";
import Enquiry from "../../home-draft/Enquiry";
import Footer from "../../home-draft/Footer";
import Header from "../../home-draft/Header";
import { Button, Seen } from "../../home-draft/kit";
import { to } from "../../home-draft/links";
import Questions from "../../home-draft/Questions";
import bigbang from "../../home-draft/work/bigbang.webp";
import wcg from "../../home-draft/work/wcg.webp";
import wcgPhone from "../../home-draft/work/wcg-phone.webp";
import Access from "./Access";
import { Demo, Signs, Speed } from "./Demos";
import Request from "./Request";
import d from "../../home-draft/draft.module.css";
import s from "./webapp.module.css";

/* All words come from content/pages/services--web-applications.json. Nothing is left out. */

const SCREENS: Record<string, StaticImageData> = { "World Caregivers": wcg, "Big Bang": bigbang };

/* From the page's own answers on technology, connection, load and hosting. */
const PARTS = [
  ["Front end", "React or Next.js", "Interfaces tested with the people who will use them."],
  ["Back end", "Laravel or Node.js", "Every request is verified on the server."],
  ["Data", "PostgreSQL or MySQL", "Audit history, exports and backups that have been restored."],
  ["Other systems", "APIs", "APIs that let other systems connect later."],
  ["Running it", "Monitoring", "Designed for your expected load with headroom, and tested."],
];

const Bars = ({ n }: { n: number }) => <>{Array.from({ length: n }, (_, k) => <i key={k} />)}</>;
/** One product at four ages: a list of who does what, a drawing, one live screen, the whole application. */
const AGES = [
  <dl key="0" className={s.age0}><div><dt>Buyer</dt><dd>creates an order</dd></div><div><dt>Manager</dt><dd>approves an order</dd></div><div><dt>Accounts</dt><dd>reads an invoice</dd></div></dl>,
  <div key="1" className={s.age1}><b>Orders to approve</b><Bars n={3} /><span>Approve</span></div>,
  <div key="2" className={s.age2}><b>Orders to approve</b><ul><li>Order 1042<em>Approve</em></li><li>Order 1043<em>Approve</em></li><li>Order 1044<em>Approved</em></li></ul></div>,
  <div key="3" className={s.age3}><nav aria-hidden="true"><b>Orders</b><span>Stock</span><span>Invoices</span><span>Reports</span><span>Settings</span></nav><div><p><b>Orders to approve</b><span>Export</span></p><ul><li>Order 1042<em>Approve</em></li><li>Order 1043<em>Approve</em></li><li>Order 1044<em>Approved</em></li><li>Order 1045<em>Approve</em></li></ul><p>Order 1044 was approved. The buyer has been told.</p></div></div>,
];

export default function WebAppDraft({ page }: { page: Doc }) {
  const [overview, compare, builds, speed, security, order, signs, partner, projects, usage, related, faq] = page.sections;
  const works = projects.names!.map((n) => work(n));

  return (
    <div className={d.page}>
      <Header dark />
      <main id="main">
        <section className={`${d.dark} ${s.hero}`}>
          <div className={d.wrap}>
            <div className={s.heroText}>
              <nav aria-label="Breadcrumb"><ol>{getTrail(page.path).map(([name, href], k, all) => <li key={href}>{k < all.length - 1 ? <Link href={to(href)}>{name}</Link> : <span aria-current="page">{name}</span>}</li>)}</ol></nav>
              <h1>{page.h1}</h1>
              <p className={d.lead}>{page.intro}</p>
              <div className={d.actions}><Button href="#enquiry">{page.cta}</Button></div>
            </div>
            <Request />
          </div>
        </section>

        {/* What it is, and how it differs */}
        <section className={d.sec}>
          <div className={`${d.wrap} ${s.what}`}>
            <h2>{page.answer!.q}</h2>
            <p>{page.answer!.a}</p>
            <table>
              <caption>{compare.title}</caption>
              <thead><tr>{compare.head!.map((h, k) => (k ? <th key={h} scope="col">{h}</th> : <td key="x" />))}</tr></thead>
              <tbody>{compare.rows!.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((c, k) => <td key={k} data-label={compare.head![k + 1]}>{rich(c)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>

        {/* What is included */}
        <section className={`${d.white} ${s.included}`}>
          <div className={s.photo}><Image src={overview.photo!} alt="Two people planning a product on a tablet" fill sizes="(min-width:1024px) 48vw, 100vw" /></div>
          <div>
            <h2>{overview.title}</h2>
            {overview.intro!.map((p) => <p key={p} className={d.copy}>{p}</p>)}
            <ul>{overview.list!.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </section>

        {/* Common builds */}
        <section className={`${d.sec} ${s.builds}`}>
          <div className={d.wrap}>
            <Seen className={`${d.up} ${s.buildsHead}`}><h2>{builds.title}</h2><p className={d.lead}>Each one below is a small working example with sample data. Try them.</p></Seen>
            <ul>
              {builds.items!.map((i, k) => <li key={i.title}><Seen className={d.up} at={0.15}><Demo n={k} /></Seen><div><h3>{i.title}</h3><p className={d.copy}>{rich(i.text!)}</p></div></li>)}
            </ul>
          </div>
        </section>

        {/* Speed */}
        <section className={`${d.sec} ${d.lime}`}>
          <div className={`${d.wrap} ${s.speed}`}>
            <h2>{speed.title}</h2>
            <Speed />
            <p className={d.lead}>{speed.intro![0]}</p>
          </div>
        </section>

        {/* Architecture */}
        <section className={`${d.sec} ${d.white}`}>
          <div className={d.wrap}>
            <div className={s.partsHead}><h2>What it is built with</h2><p className={d.lead}>The choice follows your team and your hosting, not fashion.</p></div>
            <Seen as="dl" className={s.parts} at={0.15}>
              {PARTS.map(([n, t, x], k) => <div key={n} style={{ "--k": k } as React.CSSProperties}><dt>{n}</dt><dd><b>{t}</b><span>{x}</span></dd></div>)}
            </Seen>
          </div>
        </section>

        {/* Security */}
        <section className={`${d.sec} ${d.dark}`}>
          <div className={`${d.wrap} ${s.security}`}>
            <div><h2>{security.title}</h2><Access /></div>
            <ul>{security.items!.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ul>
          </div>
        </section>

        {/* Build order, then what happens after release */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <h2>{order.title}</h2>
            <Seen as="ol" className={s.ages} at={0.15}>
              {order.items!.map((i, k) => <li key={i.title} style={{ "--k": k } as React.CSSProperties}><div>{AGES[k]}</div><h3>{i.title}</h3><p>{i.text}</p></li>)}
            </Seen>
            <div className={s.after}><h3>{usage.title}</h3><p>{usage.intro![0]}</p></div>
          </div>
        </section>

        {/* Do you need this, and from whom */}
        <section className={`${d.sec} ${d.white}`}>
          <div className={`${d.wrap} ${s.choose}`}>
            <div><h2>{signs.title}</h2><Signs list={signs.list!} /></div>
            <aside><h2>{partner.title}</h2><ul>{partner.list!.map((l) => <li key={l}>{l}</li>)}</ul></aside>
          </div>
        </section>

        {/* Projects */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <div className={s.worksHead}><h2>{projects.title}</h2><p className={d.lead}>{rich(projects.intro![0])}</p></div>
            <ul className={s.works}>
              {works.map((w) => (
                <li key={w.title}>
                  <div><span><Image src={SCREENS[w.title] ?? w.image} alt={SCREENS[w.title] ? `Homepage of ${w.title}` : w.alt} {...(SCREENS[w.title] ? {} : { width: 440, height: 380 })} sizes="(min-width:1024px) 860px, 100vw" /></span>{w.title === "World Caregivers" && <Image src={wcgPhone} alt="World Caregivers on a phone" sizes="240px" />}</div>
                  <h3><Link href={w.href!} {...(w.href!.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{w.title}</Link></h3>
                  <p className={d.copy}>{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Questions faq={faq} next={related} />

        <Enquiry title="Discuss a web application" intro="Tell us who will use it and what they need to get done. A senior engineer replies." promises={["Replies within 24 hours on working days", "Free 30-minute assessment, no commitment", "Speak directly with a senior engineer"]} page="web-applications" service="Web Development">
          <p>Prefer email? <Link href="mailto:info@devwings.com" className={d.link}>info@devwings.com</Link></p>
        </Enquiry>
      </main>
      <Footer />
    </div>
  );
}
