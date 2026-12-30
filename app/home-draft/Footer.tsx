import Link from "next/link";
import { to } from "./links";
import d from "./draft.module.css";

/* Same links as the live footer. */
const COLS: [string, [string, string][]][] = [
  ["Services", [["Product Engineering", "/product-engineering"], ["Digital Experience", "/digital-experience"], ["SEO & Growth", "/seo-performance-growth"], ["AI Automation", "/ai-automation"], ["Project Recovery", "/services/project-recovery"], ["Maintenance & Support", "/services/maintenance-support"], ["All Services", "/services"]]],
  ["Solutions", [["Business Portals", "/solutions/business-portals"], ["System Integration", "/solutions/system-integration"], ["Legacy Modernization", "/solutions/legacy-modernization"], ["Marketplaces", "/solutions/marketplace-development"], ["Data Dashboards", "/solutions/data-dashboards"], ["All Solutions", "/solutions"]]],
  ["Who We Help", [["Startups & Founders", "/startups-founders"], ["Businesses & Brands", "/businesses-brands"], ["Scale-ups & Enterprise", "/scale-ups-enterprise"], ["Agencies & Studios", "/agencies-studios"], ["Industries", "/industries"]]],
  ["Explore", [["Our Work", "/work"], ["Testimonials", "/testimonials"], ["Insights", "/insights"], ["Resources", "/resources"], ["Intelligence", "/intelligence"], ["FAQ", "/faq"]]],
  ["About", [["About Devwings", "/about"], ["Our Process", "/process"], ["Technology", "/technology"], ["Pricing Guide", "/pricing"], ["Engagement Models", "/engagement-models"], ["Trust & Security", "/trust-security"], ["Where We Work", "/where-we-work"], ["Careers", "/careers"], ["Contact", "/contact"]]],
];
const SOCIAL = [["LinkedIn", "https://www.linkedin.com/company/devwings"], ["X", "https://twitter.com/devwingsdigital"], ["Instagram", "https://www.instagram.com/devwings_digital/"], ["Facebook", "https://www.facebook.com/devwings.digital/"]];

export default function Footer() {
  return (
    <footer className={`${d.dark} ${d.foot}`}>
      <div className={d.wrap}>
        <div className={d.footTop}>
          <div>
            <p className={d.motto}>We listen. We build. We stay.</p>
            <div className={d.contactLine}>
              <a href="mailto:info@devwings.com">info@devwings.com</a>
              <a href="tel:+918619410788">+91 86194 10788</a>
              <span>Jaipur, India</span>
            </div>
          </div>
          <nav className={d.cols} aria-label="Footer">
            {COLS.map(([t, links]) => <div key={t}><h2>{t}</h2><ul>{links.map(([l, h]) => <li key={h}><Link href={to(h)}>{l}</Link></li>)}</ul></div>)}
          </nav>
        </div>
        <div className={d.legal}>
          <p>© {new Date().getFullYear()} Devwings</p>
          {SOCIAL.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener noreferrer" aria-label={`Devwings on ${t}`}>{t}</a>)}
          <Link href="/terms-and-conditions">Terms</Link><Link href="/privacy-policy">Privacy</Link><Link href="/sitemap">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
