import type { Metadata } from "next";
import { Clock, MailOpen, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { again, closing } from "../components/site/drawings";
import { Faq, Shell } from "../components/site/blocks";
import ContactForm from "../components/site/ContactForm";
import ContactHero from "../components/site/ContactHero";
import { splitTitle } from "../components/site/Hero";
import SitePage, { type Slots } from "../components/site/Page";
import { Btn, NEW_TAB, PlusSign, Raw, slugify, Tick, A, Go } from "../components/site/ui";
import { docMeta, loadPage, getTrail, type Doc } from "@/utils/doc";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/contact"));

const ADDRESS = "366 Nemi Nagar, 200 Feet Bypass Road, Behind Sanskar Hotel, Jaipur, Rajasthan 302021, India";
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const WAYS: { icon: LucideIcon; label: string; value: string; href?: string; external?: boolean }[] = [
  { icon: MailOpen, label: "Email us", value: "info@devwings.com", href: "mailto:info@devwings.com" },
  { icon: Phone, label: "Call us", value: "+91 861 941 0788", href: "tel:+918619410788" },
  { icon: MessageCircle, label: "Chat on WhatsApp", value: "Start a conversation", href: "https://wa.me/918619410788", external: true },
  { icon: Clock, label: "Working hours", value: "Monday to Friday, 9:30 am to 6:30 pm IST" },
];

const titleCase = (t: string) => t.replace(/(^|\s)(?!to\b)([a-z])/g, (_, space, letter) => space + letter.toUpperCase());

/** Sections that belong together share one block, so nothing on the page is said twice. */
function layout(page: Doc): { page: Doc; slots: Slots } {
  const find = (type: string, nth = 0) => page.sections.filter((s) => s.type === type)[nth];
  const mention = find("checklist"), avoid = find("checklist", 1), related = find("related");

  const slots: Slots = {
    // What to write stands beside the form; what to leave out opens on request
    "enquiry form": ({ s, look }) => (
      <Shell look={look} name="end frm" id="start">
        <div className="g">
          <div className="ask3">
            <h2>{s.title}</h2>
            <div id={slugify(mention.title)} className="tip"><h2>{titleCase(mention.title)}</h2><ul>{mention.list!.map((t) => <li key={t}><Tick /><span>{t}</span></li>)}</ul></div>
            <details id={slugify(avoid.title)} className="tip">
              <summary><h2>{titleCase(avoid.title)}</h2><i className="pm1" aria-hidden="true"><PlusSign /></i></summary>
              <ul>{avoid.list!.map((t) => <li key={t}><Tick cross /><span>{t}</span></li>)}</ul>
            </details>
            <div className="bld" aria-hidden="true"><Raw html={again(closing.groups)} /></div>
          </div>
          <ContactForm />
        </div>
      </Shell>
    ),
    "contact details": ({ s, look }) => (
      <Shell look={look} name="rch" id="reach-us">
        <h2>{s.title}</h2>
        <ul className="wys">
          {WAYS.map(({ icon: I, label, value, href, external }) => {
            const inner = <><I strokeWidth={1.8} aria-hidden="true" /><span>{label}</span><b>{value}</b></>;
            return <li key={label}>{href ? <a href={href} {...(external ? NEW_TAB : {})}>{inner}</a> : <div>{inner}</div>}</li>;
          })}
        </ul>
        <div className="ofc">
          <div>
            <a href={MAP_LINK} {...NEW_TAB}><MapPin strokeWidth={1.8} aria-hidden="true" /><span>Visit our office</span><b>{ADDRESS}</b></a>
            <p>Looking for career opportunities? <A href="/careers" className="xt">Explore Careers</A></p>
          </div>
          <iframe src="https://maps.google.com/maps?q=366+Nemi+Nagar,+200+Feet+Bypass+Road,+Jaipur+302021&z=16&output=embed" title="Devwings office on Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Shell>
    ),
    faq: (p) => (
      <Faq {...p} aside={
        <div className="rdf"><h2>{titleCase(related.title)}</h2><ul>{related.items!.map((i) => <li key={i.title}><A href={i.href!}><span><b>{i.title}</b><small>{i.text}</small></span><i className="go" aria-hidden="true"><Go /></i></A></li>)}</ul></div>
      } />
    ),
  };
  const merged = [mention, avoid, related];
  return { page: { ...page, sections: page.sections.filter((s) => !merged.includes(s)) }, slots };
}

export default async function ContactPage() {
  const { page, slots } = layout(await loadPage("/contact"));
  const [before, after] = splitTitle(page.h1);
  return (
    <SitePage page={page} slots={slots} closing={false} hero={
      <ContactHero trail={getTrail("/contact")} label={page.label} title={<>{before} <mark>{after}</mark></>} text={page.intro}>
        <div className="a"><Btn href="#start">{page.cta}</Btn><Btn href={page.second!.href} line>{page.second!.label}</Btn></div>
      </ContactHero>
    } />
  );
}
