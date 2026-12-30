import { Shell, type Props } from "./blocks";
import { A, Art } from "./ui";

export interface IndexGroup { title: string; subtitle: string; links: { name: string; href: string }[] }

const POLICIES = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "XML Sitemap", href: "/sitemap.xml" },
];

/** Every page of the website, one row for each group */
export default function PageIndex({ s, look, arts, groups }: Props & { groups: IndexGroup[] }) {
  const all = [...groups, { title: "Legal & Policies", subtitle: "Policies and terms", links: POLICIES }];
  const pics = arts.minis(all.map((g) => ({ title: g.title, text: g.subtitle })));
  return (
    <Shell look={look} name="pix">
      <h2>{s.title}</h2>
      {all.map((g, k) => (
        <div key={g.title} className="pig">
          <div><Art name={pics[k]} /><div><h3>{g.title}</h3><p>{g.subtitle}</p></div></div>
          <ul>{g.links.map((l) => <li key={l.href}><A href={l.href}>{l.name}</A></li>)}</ul>
        </div>
      ))}
    </Shell>
  );
}
