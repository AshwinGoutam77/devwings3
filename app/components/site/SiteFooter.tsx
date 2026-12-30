import { ArrowRight } from "lucide-react";
import { tiles, vow } from "./iso/home.js";
import { A, NEW_TAB } from "./ui";

const LINE = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

const SOCIALS = [
  { title: "LinkedIn", href: "https://www.linkedin.com/company/devwings", icon: <svg {...LINE}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg> },
  {
    title: "X", href: "https://twitter.com/devwingsdigital",
    icon: <svg width="19" height="19" viewBox="0 0 1200 1227" fill="currentColor" aria-hidden="true"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" /></svg>,
  },
  { title: "Instagram", href: "https://www.instagram.com/devwings_digital/", icon: <svg {...LINE}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></svg> },
  { title: "Facebook", href: "https://www.facebook.com/devwings.digital/", icon: <svg {...LINE}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" /></svg> },
];

type Column = { title: string; links: [label: string, href: string, all?: true][] };

/* Columns, names and order follow the final content document (3) of 2026-12-30. Two short columns share one place. */
const COLUMNS: Column[][] = [
  [
    { title: "Services", links: [["Product Engineering", "/product-engineering"], ["Digital Experience Systems", "/digital-experience"], ["SEO & Performance Growth", "/seo-performance-growth"], ["AI & Automation Systems", "/ai-automation"], ["All Services", "/services", true]] },
    { title: "Solutions", links: [["Business Portals", "/solutions/business-portals"], ["System Integration", "/solutions/system-integration"], ["Legacy Modernisation", "/solutions/legacy-modernization"], ["All Solutions", "/solutions", true]] },
  ],
  [
    { title: "Who We Help", links: [["Startups & Founders", "/startups-founders"], ["Businesses & Brands", "/businesses-brands"], ["Scale-ups & Enterprise", "/scale-ups-enterprise"], ["Agencies & Studios", "/agencies-studios"], ["Industries", "/industries", true]] },
    { title: "Explore", links: [["Our Work", "/work"], ["Our Process", "/process"], ["Engagement Models", "/engagement-models"], ["Pricing & Investment", "/pricing"], ["Technology", "/technology"], ["Where We Work", "/where-we-work"]] },
  ],
  [
    { title: "Company", links: [["About Devwings", "/about"], ["Insights", "/insights"], ["FAQ", "/faq"], ["Careers", "/careers"], ["Contact", "/contact"]] },
  ],
];

const PROMISE = ["We listen.", "We build.", "We stay."];

export default function SiteFooter() {
  return (
    <footer className="ft dark2">
      <span className="raw" dangerouslySetInnerHTML={{ __html: tiles }} />
      <div className="w">
        <p className="vow">{PROMISE.map((t, i) => <span key={t}><b>{t}</b><span className="raw" dangerouslySetInnerHTML={{ __html: vow[i] }} />{" "}</span>)}</p>
        <div className="fgr">
          <div className="fcd">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/site/logo.webp" alt="Devwings" width={400} height={116} loading="lazy" />
            <p>A technology and digital product partner bringing business understanding, thoughtful design and engineering together to build, improve and grow digital experiences.</p>
            <div className="ctc">
              <h3 className="cth">Contact</h3>
              <span>Jaipur, India</span>
              <a href="mailto:info@devwings.com">info@devwings.com</a>
              <a href="tel:+918619410788">+91 861 941 0788</a>
            </div>
            <ul className="so">
              {SOCIALS.map((s) => <li key={s.title}><a href={s.href} {...NEW_TAB} title={s.title} aria-label={`Devwings on ${s.title}`}>{s.icon}</a></li>)}
            </ul>
          </div>
          <div className="ix six">
            {COLUMNS.map((pair) => (
              <div key={pair[0].title} className="fc">
                {pair.map((c) => (
                  <div key={c.title}>
                    <h3>{c.title}</h3>
                    <ul>{c.links.map(([label, href, all]) => <li key={href}><A href={href}>{label}{all && <ArrowRight className="far" aria-hidden="true" />}</A></li>)}</ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="lw">
          <p>&copy; {new Date().getFullYear()} Devwings. All rights reserved.</p>
          <ul>
            <li><A href="/privacy-policy">Privacy Policy</A></li>
            <li><A href="/terms-and-conditions">Terms &amp; Conditions</A></li>
            <li><A href="/sitemap">Sitemap</A></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
