import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/app/components/JsonLd";
import { Faq } from "@/app/components/site/blocks";
import Contents from "@/app/components/site/Contents";
import { HeroFrame, splitTitle } from "@/app/components/site/Hero";
import Share from "@/app/components/site/Share";
import Site from "@/app/components/site/Site";
import { A, Btn } from "@/app/components/site/ui";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import { blogPosts } from "@/data";

const SLUG = "/insights/why-your-company-requirements-a-digital-marketing-firm";
const TITLE = "Why Your Company Needs a Digital Marketing Firm";
const DESCRIPTION =
  "How strategic expertise, coordinated marketing channels, analytics and ongoing optimisation support sustainable business growth.";

export const metadata: Metadata = {
  title: `${TITLE} | Devwings`,
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} | Devwings`,
    description: DESCRIPTION,
    type: "article",
    url: `https://devwings.com${SLUG}`,
    images: [{ url: "https://devwings.com/assets/og.png" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://devwings.com/assets/og.png"] },
  alternates: { canonical: `https://devwings.com${SLUG}` },
};

const post = blogPosts.find((p) => p.slug === SLUG)!;

const sections = [
  {
    id: "your-presence-matters",
    title: "Your Presence Matters",
    text: [
      "Today's customers live online. Whether they are searching for a local coffee shop or comparing technology products, their journey often starts with a search engine. If your company doesn't appear where people are looking, you miss leads, enquiries and sales.",
      "A digital marketing firm helps you build that presence. Through SEO, useful content, social media and paid campaigns, the right people find your company at the right time."
    ]
  },
  {
    id: "expertise-across-channels",
    title: "Expertise Across Channels",
    text: [
      "Running a company is hard enough without becoming a specialist in every platform. From search and email to Instagram reels and pay-per-click ads, the digital world keeps changing. Keeping up takes time, and mistakes are costly.",
      "An experienced firm brings a group of specialists, each focused on one channel. Whether the job is driving search traffic, creating helpful content or turning visitors into leads, someone who does it every day is responsible for it."
    ]
  },
  {
    id: "data-driven-decision-making",
    title: "Data-Driven Decision Making",
    text: [
      "One of the biggest advantages of digital marketing is that you can measure results in real time. Understanding all that data is a different story.",
      "A good team turns numbers into decisions. Which content do people respond to? Which adverts bring enquiries? Where do visitors leave your site?",
      "At Devwings, we keep improving campaigns using real performance data, so your budget goes where it works."
    ]
  },
  {
    id: "access-to-the-right-tools",
    title: "Access to the Right Tools",
    text: [
      "Digital marketing depends on good tools: analytics, keyword research, automation and testing software. Buying and learning all of them is a project in itself.",
      "A firm already has these tools and knows how to use them. Here is what each type of tool helps you decide."
    ]
  },
  {
    id: "scale-faster-and-smarter",
    title: "Scale Faster and Smarter",
    text: [
      "Launching a new product or entering a new market needs a balance of speed, creativity and planning. Doing it with an in-house team alone is difficult when people are already busy.",
      "A marketing partner lets you add capacity when you need it, whether that is a campaign across several channels, more content or testing different messages for a new audience."
    ]
  },
  {
    id: "cost-effective-in-the-long-run",
    title: "Cost-Effective in the Long Run",
    text: [
      "Hiring and training an in-house marketing team takes time and money. Add tools, subscriptions and trial and error, and the budget grows quickly.",
      "Working with a firm is often more economical, especially for small and medium businesses. You get a full group of specialists and proven methods without building a department from the beginning."
    ]
  },
  {
    id: "a-fresh-view-of-your-brand",
    title: "A Fresh View of Your Brand",
    text: [
      "Being very close to your business can make it hard to see it the way customers do. An outside team can notice missed opportunities, better ways to position your offer and customer problems you may have overlooked.",
      "At Devwings, we work as an extension of your team. We don't only carry out a plan; we help you see your brand in new ways."
    ]
  },
  {
    id: "prepare-for-what-comes-next",
    title: "Prepare for What Comes Next",
    text: [
      "Search algorithms change, new platforms appear and customer behaviour shifts. What worked a few years ago may not work tomorrow.",
      "A forward-looking partner helps you succeed today and prepare for change, whether that means voice search, AI search or marketing automation."
    ]
  },
  {
    id: "final-thoughts",
    title: "Final Thoughts",
    text: [
      "If your company wants to grow online, the right marketing partner can make a real difference. It is about more than adverts or social posts. It is about building a lasting plan that supports your goals, reaches your audience and keeps improving.",
      "If you would like to talk about your own situation, our team is happy to help."
    ]
  }
];

const TOOLS = [
  ["Analytics", "Which pages and campaigns bring enquiries"],
  ["Keyword research", "What your customers search for"],
  ["Automation", "When to follow up with a lead"],
  ["A/B testing", "Which message or page works better"],
  ["Search Console", "How visible you are in search results"],
];

const faqs = [
  {
    question: "What does a digital marketing firm do?",
    answer: "It plans and runs the channels that help people find and choose your business: SEO, content, social media, paid campaigns and email. It also measures the results and keeps improving them.",
  },
  {
    question: "Is it better to hire a firm or build an in-house team?",
    answer: "It depends on your size and goals. A firm gives you several specialists without hiring each one. An in-house team knows your business closely. Many companies use both.",
  },
  {
    question: "How long does it take to see results?",
    answer: "Paid campaigns can bring visitors soon after they start. SEO and content usually need several months, because search visibility and trust grow over time.",
  },
  {
    question: "How do I know if the work is successful?",
    answer: "Agree on clear goals first, such as qualified enquiries or sales, and review them regularly. Rankings and traffic are useful signs, but business results matter most.",
  },
];

const MORE = [
  { name: "How to compare software development quotes", href: "/insights/how-to-compare-software-development-quotes" },
  { name: "Pricing guide", href: "/pricing" },
  { name: "Checklists", href: "/resources" },
  { name: "All insights", href: "/insights" },
];

export default function Page() {
  const [before, after] = splitTitle(TITLE);
  return (
    <Site>
      <main className="xm">
        <JsonLd data={generateGraphSchema([generateFAQSchema(faqs)])} />
        <div className="opn">
          <HeroFrame
            className="ahr" markup trail={[["Home", "/"], ["Insights Hub", "/insights"], [TITLE, SLUG]]} label={<A href="/insights">{post.category}</A>}
            title={<>{before} <mark>{after}</mark></>} text={DESCRIPTION}
            picture={<Image src={post.image} alt="" width={1200} height={800} preload sizes="(min-width:1000px) 48vw, 100vw" />}
          >
            <p className="aut"><Image src="/images/founder.webp" alt="" width={44} height={44} /><b>Prafull Gupta</b><span>{post.date}</span><span>{post.readTime}</span></p>
          </HeroFrame>
          <div className="xov">
            <section className="pad g-white pdb"><div className="w art3">
              <aside><Contents items={sections.map(({ id, title }) => ({ id, title }))} /></aside>
              <article className="prs">
                <p className="lead">
                  Whether you&apos;re a startup looking for your first customers or an established brand that wants to grow, the right marketing partner can make a real difference to how your company performs. At Devwings, we have worked with businesses across many industries to create digital services that support measurable results.
                </p>
                <p>Here is why working with a digital marketing firm is worth considering.</p>
                {sections.map((s, i) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2 id={s.id}>{i < sections.length - 1 ? `${i + 1}. ` : ""}{s.title}</h2>
                    {s.text.map((p) => <p key={p}>{p}</p>)}
                    {s.id === "access-to-the-right-tools" && (
                      <table>
                        <caption>Marketing tools and what they help you decide</caption>
                        <thead><tr><th scope="col">Tool</th><th scope="col">What it helps you decide</th></tr></thead>
                        <tbody>{TOOLS.map(([tool, use]) => <tr key={tool}><th scope="row">{tool}</th><td>{use}</td></tr>)}</tbody>
                      </table>
                    )}
                  </section>
                ))}
                <section className="wrt">
                  <Image src="/images/prafull-gupta.webp" alt="Prafull Gupta" width={112} height={112} />
                  <div><p>Written by</p><p><b>Prafull Gupta</b></p><p>Founder, Devwings</p><p>18+ years of engineering experience across product strategy, scalable platforms and AI.</p></div>
                </section>
              </article>
              <aside className="asd">
                <Share title={TITLE} url={`https://devwings.com${SLUG}`} />
                <div><h2>Read Next</h2><ul>{MORE.map((m) => <li key={m.href}><A href={m.href}>{m.name}</A></li>)}</ul></div>
                <div><h2>Topics</h2><p>{[...new Set(post.tags)].join(", ")}</p></div>
                <div className="ida"><h2>Have an idea or a challenge in mind?</h2><p>Tell us about it. We&apos;ll help you find the right next step.</p><Btn href="/contact">Discuss a Project</Btn></div>
              </aside>
            </div></section>
            <Faq s={{ type: "faq", title: "Digital Marketing Questions", intro: ["Straight answers to the things most teams wonder about before we kick off a project together."], faqs }} look={{ form: "", ground: "mist", over: true, under: false, flip: false, nth: 0 }} id="" aside={
              <div className="stq dk"><h3>Still have a question?</h3><p>Our team replies within 24 hours</p><Btn href="/contact">Discuss a Project</Btn></div>
            } />
          </div>
        </div>
      </main>
    </Site>
  );
}
