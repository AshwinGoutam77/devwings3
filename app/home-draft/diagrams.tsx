import Image from "next/image";
import phone from "./work/pippip-phone.webp";
import screen from "./work/pippip.webp";
import s from "./home.module.css";

/* One exact picture for each service. Real client screens and this website's own search entry; diagrams show how systems are connected. */

const Box = ({ x, y, w, t, main }: { x: number; y: number; w: number; t: string; main?: boolean }) => (
  <g className={main ? s.nodeMain : s.node}><rect x={x} y={y} width={w} height="42" rx="5" /><text x={x + w / 2} y={y + 26.5} textAnchor="middle">{t}</text></g>
);

export const Architecture = () => (
  <svg viewBox="0 0 460 262" className={s.diagram} role="img" aria-label="Web app, mobile app and partner systems connect through one API to business rules, your existing tools and a database.">
    <path className={s.wire} d="M74 43v36h156M230 43v68M386 43v36H230M230 153v27M74 220v-40h156M386 220v-40H230M230 180v40" />
    <path className={s.flow} d="M74 43v36h156v32M230 153v27H74v40" /><path className={s.flow} d="M386 43v36H230v32M230 153v27h156v40" />
    <Box x={8} y={1} w={132} t="Web app" /><Box x={164} y={1} w={132} t="Mobile app" /><Box x={320} y={1} w={132} t="Partners" />
    <Box x={130} y={111} w={200} t="Secure API" main />
    <Box x={8} y={219} w={132} t="Business rules" /><Box x={164} y={219} w={132} t="Database" /><Box x={320} y={219} w={132} t="Your tools" />
  </svg>
);

export const Screens = () => (
  <div className={s.screens}>
    <Image src={screen} alt="Pip Pip Yalah website on a computer" sizes="(min-width:1024px) 560px, 90vw" />
    <Image src={phone} alt="The same website on a phone" sizes="170px" />
  </div>
);

export const SearchEntry = ({ title, text }: { title: string; text: string }) => (
  <figure className={s.search}>
    <p><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="7.500" cy="7.500" r="5.500" /><path d="m12 12 4.500 4.500" /></svg>software development partner</p>
    <div><span>devwings.com</span><b>{title}</b><small>{text}</small></div>
    <figcaption>How this website introduces itself to search engines and AI assistants</figcaption>
  </figure>
);

export const Automation = () => (
  <svg viewBox="0 0 460 262" className={s.diagram} role="img" aria-label="An email or form arrives, AI reads and sorts it, a person approves it, then the CRM and accounts are updated and a reply is sent.">
    <path className={s.wire} d="M140 47h24M140 215h12V47M296 47h24M386 68v42M386 152v42M320 215h-24" /><path className={s.flow} d="M140 215h12V47h168M386 68v126M320 215h-24" />
    <Box x={8} y={26} w={132} t="Email arrives" /><Box x={8} y={194} w={132} t="Form sent" />
    <Box x={164} y={26} w={132} t="AI reads it" main /><Box x={320} y={26} w={132} t="AI sorts it" main />
    <Box x={320} y={110} w={132} t="You approve" /><Box x={320} y={194} w={132} t="CRM updated" /><Box x={164} y={194} w={132} t="Reply sent" />
  </svg>
);
export const TOOLS = [["openai", "OpenAI"], ["claude", "Claude"], ["gemini", "Gemini"], ["langchain", "LangChain"], ["n8n", "n8n"], ["make", "Make"], ["zapier", "Zapier"], ["python", "Python"]];
