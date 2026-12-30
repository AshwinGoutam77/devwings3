import type { ReactNode } from "react";
import CaseStudyCarousel from "../CaseStudyCarousel";
import Container from "../Container";
import CoreCapabilities from "../CoreCapabilities";
import FAQSection from "../FAQSection";
import Footer from "../Footer";
import Heading from "../Heading";
import JsonLd from "../JsonLd";
import StrategicReviewCTA from "../StrategicReviewCTA";
import SystemEvolutionSection from "../SystemEvolutionSection";
import PortfolioCarousel from "../Home/PortfolioCarousel";
import ApproachSection from "../solutions/ApproachSection";
import Duo from "../art/Duo";
import { OpenGrid } from "../art/parts";
import Puzzle from "../art/Puzzle";
import { puzzleOf } from "../art/scenes";
import { STARTUPS } from "../art/Startups";
import { pageArts, pickArt } from "../art/topics";
import Watch from "../art/Watch";
import pages from "@/content/pages.json";
import { rich } from "@/utils/rich";
import type { Doc, DocSection } from "@/utils/doc";
import Assessment from "./Assessment";
import { Articles, FounderIntro, FounderStory, OwnProducts, QuoteArea } from "./special";
import DocHero, { AUDIENCE, JUMP } from "./DocHero";
import { iconName, pickIcons } from "./icons";
import SampleProject from "./SampleProject";
import { slides } from "./works";
import {
  Band, BG, Cards, Checklist, Figures, Fit, Head, Industries, Overview, Questions, Related, Shell, Stages, Steps, Table, Text, Work, slugify,
  type BlockProps, type Tone,
} from "./blocks";

/** Extra designs that only one page needs, by section type. */
export type Slots = Record<string, (props: BlockProps) => ReactNode>;

/** The words that choose the large drawing of a section */
const DRAWN: Record<string, (s: DocSection) => (string | undefined)[]> = {
  overview: (s) => [...(s.intro ?? []), ...(s.list ?? [])],
  checklist: (s) => s.list ?? [],
  text: (s) => s.intro ?? [],
  band: (s) => s.intro ?? [],
};

const NAMES = Object.fromEntries(pages.map((p) => [p.path, p.name]));

/** Sentences for the designs that take plain text: links become normal words. */
const plain = (s: DocSection) => s.intro?.join(" ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") ?? "";

function Block({ page, ...p }: BlockProps & { page: Doc }) {
  const { s, tone } = p;
  const bg = BG[tone];
  switch (s.type) {
    case "overview": return <Overview {...p} flip={page.path.length % 2 === 1} />;
    case "cards": return <Cards {...p} />;
    case "related": return <Related {...p} />;
    case "table": return <Table {...p} />;
    case "steps": return <Steps {...p} />;
    case "checklist": return <Checklist {...p} />;
    case "text": return <Text {...p} />;
    case "fit": return <Fit {...p} />;
    case "band": return <Band {...p} />;
    case "questions": return <Questions {...p} />;
    case "sample": return <SampleProject {...p} />;
    case "work": return <Work {...p} />;
    case "figures": return <Figures {...p} />;
    case "stages": return <Stages {...p} />;
    case "industries": return <Industries {...p} />;
    case "faq":
      return <FAQSection bgColor={bg} title={s.title} subheading={plain(s)} faqs={s.faqs} plain />;
    case "process": return <Steps {...p} />;
    case "carousel":
      return <CaseStudyCarousel bgcolor={bg} heading={s.title} subheading={linked(s)} caseStudiesData={slides(s.items!)} />;
    case "showcase":
      return <PortfolioCarousel bg={bg} heading={s.title} subheading={plain(s)} />;
    case "iconList":
      return <ApproachSection bgClassName={bg} headingText={s.title} subheadingText={plain(s)} features={s.items!.map((i) => ({ title: i.title, desc: i.text! }))} featuredImage={s.photo} featuredImageAlt="" />;
    case "openList": return <Shell tone={tone}><Head s={s} /><Duo items={s.items!} arts={pickArt(s.items!.map((i) => ({ title: i.title, text: i.points?.join(" ") })))} /></Shell>;
    case "photoCards":
      return <CoreCapabilities bg={bg} heading={s.title} subheading={plain(s)} data={s.items!.map((i) => ({ title: i.title, description: i.text! }))} imageSrc={AUDIENCE[page.path]?.photo ?? s.photo} imageAlt="" wideImage={Boolean(AUDIENCE[page.path])} />;
    case "challenge":
      return (
        <SystemEvolutionSection
          bgcolor={bg}
          title={s.title}
          subtitle={plain(s)}
          painPointsLabel={s.label}
          painPoints={s.list!.map((text) => ({ text }))}
          steps={s.items!.map((i) => ({ stage: i.title, tagline: i.text! }))}
          bannerTitle={s.banner!.title}
          bannerText={s.banner!.text}
        />
      );
    case "approach":
      return (
        <Shell tone={tone}>
          <Head s={s} />
          {s.items!.length === 4
            ? <Puzzle art={puzzleOf(pickIcons(s.items!).map(iconName))} items={s.items!.map((i) => ({ title: i.title, text: rich(i.text!) }))} />
            : <OpenGrid items={s.items!} />}
        </Shell>
      );
    case "founder portrait, points and figures": return <FounderIntro {...p} />;
    case "founder": return <FounderStory {...p} />;
    case "photo and values": return <OwnProducts {...p} />;
    case "quote area": return <QuoteArea {...p} />;
    case "article list": return <Articles {...p} />;
    case "assessment":
      return (
        <Shell tone={tone} id="assessment">
          <Head s={{ title: s.title, intro: ["Answer each question with Yes, Partly or No. Our advice appears when the answer is Partly or No."] }} />
          <Assessment id={slugify(s.title)} questions={s.items!.map((i) => ({ ...i, label: i.href && NAMES[i.href] }))} />
        </Shell>
      );
    default:
      throw new Error(`No design for "${s.type}" on ${page.path}`);
  }
}

/** Short answer directly under the hero. */
function QuickAnswer({ q, a }: { q: string; a: string }) {
  return (
    <section className="bg-white py-10 lg:py-14">
      <Container>
        <div className="grid items-center gap-5 rounded-3xl bg-hero p-6 sm:p-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12 lg:p-11">
          <Heading heading={q} centerHeading={false} preventGap />
          <p className="intro mt-0! lg:border-l-[3px] lg:border-primary/30 lg:pl-10">{rich(a)}</p>
        </div>
      </Container>
    </section>
  );
}

/** Same sentences with their links kept, for designs that show HTML. A link must stay one word there, so its spaces do not break.
    The design puts a space after every word; the negative margin takes it away before a full stop or comma. */
const linked = (s: DocSection) =>
  s.intro?.join(" ").replace(/\[([^\]]+)\]\(([^)]*)\)(?=([.,])?)/g, (_, label: string, href: string, mark?: string) =>
    `<a href='${href}' class='font-semibold text-primary underline underline-offset-4${mark ? " -mr-[0.27em]" : ""}'>${label.replaceAll(" ", "&nbsp;")}</a>`) ?? "";

/** Any page of the website, drawn from its content file. White and grey sections take turns by themselves. */
export default function DocPage({ page, slots = {}, hero, closing = true }: { page: Doc; slots?: Slots; hero?: ReactNode; closing?: boolean }) {
  // Dark question sections do not count, so the light ones around them still take turns.
  const light = page.sections.map((s) => s.type !== "questions" || Boolean(s.tap));
  const toneAt = (i: number): Tone => (light.slice(0, i).filter(Boolean).length + (page.answer ? 1 : 0)) % 2 ? "soft" : "white";
  const lastLight = light.lastIndexOf(true);
  const last: Tone = lastLight < 0 ? "white" : toneAt(lastLight);
  const own = page.path === "/startups-founders" ? { ...STARTUPS, ...slots } : slots;
  const arts = pageArts(page.sections.map((s) => (DRAWN[s.type] && !s.tap ? { title: s.title, text: DRAWN[s.type](s).join(" ") } : undefined)));
  const sections = page.sections.map((s, i) => {
    const props: BlockProps = { s, tone: toneAt(i), nth: page.sections.slice(0, i).filter((x) => x.type === s.type).length, art: arts[i] };
    return own[s.type]
      ? <div key={i} className="contents">{own[s.type](props)}</div>
      : <Block key={i} page={page} {...props} />;
  });
  const end = closing && page.closing;

  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": page.schema }} />
      {hero ?? <DocHero page={page} />}
      {page.answer && <QuickAnswer {...page.answer} />}
      {sections}
      {end && (
        <StrategicReviewCTA
          tone={last === "white" ? "hero" : "white"}
          headingHtml={end.title}
          subheading={end.text}
          primaryButton={{ label: end.button, href: JUMP[page.path] ?? "/contact" }}
          uptext=""
          isShowbadgeHtml={false}
          icon={iconName(pickIcons([{ title: page.name, text: end.title }])[0])}
        />
      )}
      <Footer />
      <Watch />
    </main>
  );
}
