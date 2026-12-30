import type { Doc } from "@/utils/doc";
import { getTrail } from "@/utils/doc";
import JsonLd from "./JsonLd";
import Contents from "./site/Contents";
import { heroArt, HeroFrame } from "./site/Hero";
import Site from "./site/Site";
import { rich, slugify } from "./site/ui";

const EMAIL = "info@devwings.com";
/** Words in [square brackets] are blanks the team fills in before publication. The mail address becomes a link. */
const line = (text: string) =>
  text.split(/(\[[^\]]+\](?!\()|info@devwings\.com)/).map((t, i) => {
    if (t === EMAIL) return <a key={i} href={`mailto:${EMAIL}`} className="xt">{t}</a>;
    if (i % 2) return <mark key={i}>{t}</mark>;
    return <span key={i}>{rich(t)}</span>;
  });

/** Privacy policy and terms. The words come from content/final. */
export default function LegalPage({ page, updated }: { page: Doc; updated: string }) {
  const toc = page.sections.map(({ title }) => ({ id: slugify(title), title }));
  const [first, last] = [page.h1.split(" ").slice(0, -1).join(" "), page.h1.split(" ").at(-1)];
  return (
    <Site>
      <main className="xm">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": page.schema.filter((x) => (x as { "@type": string })["@type"] !== "BreadcrumbList") }} />
        <div className="opn">
          <HeroFrame markup trail={getTrail(page.path)} label="Legal" title={<>{first} <mark>{last}</mark></>} text={page.intro} picture={heroArt(page.path)}>
            <p className="upd">Last updated: {updated}</p>
          </HeroFrame>
          <div className="xov">
            <section className="pad g-white lgl"><div className="w">
              <Contents items={toc} />
              <div className="prs">
                {page.sections.map((s, i) => (
                  <section key={s.title} aria-labelledby={toc[i].id}>
                    <h2 id={toc[i].id}><span className="no">{String(i + 1).padStart(2, "0")}.</span> {s.title}</h2>
                    {s.intro?.map((t) => <p key={t}>{line(t)}</p>)}
                    {s.list && <ul>{s.list.map((t) => <li key={t}>{line(t)}</li>)}</ul>}
                  </section>
                ))}
              </div>
            </div></section>
          </div>
        </div>
      </main>
    </Site>
  );
}
