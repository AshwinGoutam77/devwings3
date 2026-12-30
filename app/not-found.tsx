import type { Metadata } from "next";
import { LinkCards } from "./components/site/blocks";
import { HeroFrame } from "./components/site/Hero";
import { missing } from "./components/site/iso/missing.js";
import Site from "./components/site/Site";
import { Btn, Raw } from "./components/site/ui";

export const metadata: Metadata = {
  title: "Page not found | Devwings",
  robots: { index: false, follow: true },
};

const LINKS = [
  { title: "Services", text: "What we build", href: "/services", art: "scene-code-0.svg" },
  { title: "Work", text: "Work we have delivered", href: "/work", art: "scene-website-0.svg" },
  { title: "Insights", text: "Guides and ideas", href: "/insights", art: "scene-content-0.svg" },
  { title: "Contact", text: "Talk to our team", href: "/contact", art: "scene-email-0.svg" },
];

export default function NotFound() {
  return (
    <Site>
      <main className="xm">
        <div className="opn">
          <HeroFrame title={<>This page has <mark>flown away.</mark></>} text="The address may be old or typed wrongly. Go back to the homepage, or choose one of the pages below." picture={<Raw html={missing} />}>
            <div className="a"><Btn href="/">Back to Homepage</Btn><Btn href="/sitemap" line>View All Pages</Btn></div>
          </HeroFrame>
          <div className="xov">
            <section className="pad g-white bre nfd"><div className="w"><LinkCards items={LINKS} pics={LINKS.map((l) => l.art)} /></div></section>
          </div>
        </div>
      </main>
    </Site>
  );
}
