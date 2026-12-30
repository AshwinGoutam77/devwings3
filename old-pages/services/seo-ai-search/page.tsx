import type { Metadata } from "next";
import { Bot, FileSearch, FileText, Link2, MapPin, MonitorSmartphone, RefreshCw, Search, TrendingUp } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CompareTable, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "SEO & AI Search",
  kind: "seo",
  title: "Be Found on Google",
  highlight: "and in AI Answers.",
  description:
    "Buyers now search in two places: a list of links and an answer written by AI. Both depend on pages that can be read, trusted and understood. We fix the site, improve the content and show you what changed.",
  cta: "Discuss SEO & AI Search",
  servicesTitle: "The Work <span class='highlight'>Behind a Better Result.</span>",
  servicesText: "We start with what blocks you today. For some sites that is code. For many, it is a page that never answers the question.",
  services: [
    { icon: FileSearch, title: "Technical SEO", text: "Pages Google cannot open, slow templates, duplicate addresses and broken links.", points: ["Crawl and index check", "Page speed", "Redirects and sitemap"] },
    { icon: Search, title: "Keyword & Page Plan", text: "Which questions your buyers type, and which one page should answer each of them.", points: ["Search intent", "Page map", "Competitor gaps"] },
    { icon: FileText, title: "Content That Knows Things", text: "We interview your people and write down what only they know. That is hard for a competitor to copy.", points: ["Service pages", "Guides", "Updates to old pages"] },
    { icon: Bot, title: "AI Search Visibility", text: "Clear facts about who you are, what you do and where, written the same way across the web.", points: ["Answer review", "Company facts", "Structured data"] },
    { icon: MapPin, title: "Local SEO", text: "For businesses that serve a city or region and need to be found by people close by.", points: ["Location pages", "Business details", "Local searches"] },
    { icon: Link2, title: "Mentions & Links", text: "Being named on sites your buyers already read. We do not buy bulk links.", points: ["Partners and directories", "Useful resources", "Link review"] },
  ],
  strip: { title: "Did your traffic drop suddenly?", text: "Tell us the date it started and what changed on the site that month. Those two facts save a lot of time." },
  extra: (
    <Section
      tone="soft"
      title="AI Search Advice <span class='highlight'>You Can Ignore.</span>"
      text="A lot is being sold under the names AEO and GEO. Google has published its own guidance, and it is calmer than the sales calls."
    >
      <div className="mx-auto max-w-5xl">
        <CompareTable
          caption="Common AI search claims compared with Google's guidance"
          head={["What you may be told", "What Google says", "What we do instead"]}
          rows={[
            ["“You need an llms.txt file.”", "Google Search does not use it. It neither helps nor harms.", "Make sure your normal pages can be crawled and read."],
            ["“Cut every page into small chunks for AI.”", "There is no such requirement and no ideal page length.", "Write each page for one reader with one question."],
            ["“Add special AI schema.”", "No special markup exists for AI features. Normal structured data is still useful.", "Mark up what is really on the page."],
            ["“Buy mentions so that AI talks about you.”", "Inauthentic mentions are not as helpful as they seem.", "Earn a place on sites that your buyers trust."],
          ]}
        />
        <p className="mt-4 text-sm text-muted">
          Source: <a className="text-primary underline underline-offset-4" href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">Google Search Central, guide to generative AI features</a>. Other AI assistants work in their own ways, and they share fewer details.
        </p>
      </div>
    </Section>
  ),
  fitTitle: "Is SEO the <span class='highlight'>Right Spend Now?</span>",
  fitText: "SEO is slow money. It rewards businesses that can wait a few months and keep going.",
  fitLabels: ["SEO makes sense when", "Try something else first when"],
  goodFit: [
    "People already search for what you sell",
    "One new customer is worth a good amount to you",
    "Someone in your team can share real knowledge for the content",
    "You can keep at it for several months",
  ],
  otherFit: [
    "You need leads this month. Paid ads are quicker",
    "Nobody searches for your product because it is brand new",
    "The site is about to be rebuilt. Plan both together",
    "You want a promise of position one",
  ],
  stepsTitle: "Month One <span class='highlight'>and After.</span>",
  stepsText: "You always know what we are working on and why it comes before the next thing.",
  steps: [
    { title: "Assess", description: "Search Console, analytics, a full crawl and a look at who appears for your main searches." },
    { title: "Plan by Effort", description: "Quick repairs first, then pages, ordered by what they could bring in." },
    { title: "Create & Repair", description: "Technical fixes and content go live in small batches." },
    { title: "Measure", description: "Enquiries first, then visits, then positions. We change the plan when the numbers say so." },
  ],
  relatedTitle: "Goes Well <span class='highlight'>With SEO</span>",
  related: [
    { icon: TrendingUp, title: "SEO & Performance Growth", text: "Our wider growth service, with ads, content and conversion.", href: "/seo-performance-growth", cta: "See Growth Services" },
    { icon: RefreshCw, title: "Website Redesign", text: "Change the site and keep its search traffic.", href: "/services/website-redesign", cta: "See Website Redesign" },
    { icon: MonitorSmartphone, title: "Website Development", text: "A site that search engines can read from the start.", href: "/services/websites", cta: "See Websites" },
  ],
  faqTitle: "Honest Answers <span class='highlight'>About SEO</span>",
  faqText: "Including the ones that are not good for sales.",
  faqs: [
    { question: "How long does SEO take?", answer: "Technical problems can often be found and fixed in the first weeks. Growth in search visits usually takes several months, and longer in a crowded market." },
    { question: "Can you guarantee first place on Google?", answer: "No, and nobody else can either. We can promise a clear plan, finished work and a report that shows the good and the bad." },
    { question: "Is AI search different from SEO?", answer: "Less than you may have heard. Google says its AI features rely on the same search systems, so good SEO is still the base. What we add is checking how AI tools describe your company and correcting unclear facts at their source." },
    { question: "Can you make ChatGPT recommend us?", answer: "Nobody controls that answer. We can make your information clear, consistent and easy to find, which gives you a better chance." },
    { question: "Do you use AI to write the content?", answer: "We may use it to research or to check a draft. The knowledge comes from your team, and a person edits every page before it goes live." },
    { question: "How much does SEO cost?", answer: "Our work starts from $60 per hour. We suggest beginning with an audit, because it shows whether you need ten hours of repairs or a longer programme." },
  ],
  closingTitle: "Search for Your Main Service. <span class='highlight'>Who Shows Up?</span>",
  closingText: "Send us that search and your website address. We will reply within 24 hours with the first things we would look at.",
};

export const metadata: Metadata = pageMeta(
  "/services/seo-ai-search",
  "SEO & AI Search Optimization Services | Devwings",
  "Technical SEO, content and AI search visibility without the myths. See what Google really says about AEO, GEO and llms.txt, and what we do instead.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
