import Image from "next/image";
import { Gauge, MousePointerClick } from "lucide-react";
import Container from "../components/Container";
import Footer from "../components/Footer";
import Herosection from "../components/Herosection";
import { CARD, IconBox, Section, Tags } from "../components/sections";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import { ActionButton } from "../components/ui/Button";
import ProjectExplorer from "../components/ui/ProjectExplorer";
import { PROJECTS } from "../portfolio/projects";

const [featured, ...others] = PROJECTS;

const RESULTS = [
  { icon: Gauge, value: "5×", label: "Faster page loading" },
  { icon: MousePointerClick, value: "+20%", label: "Lead conversion improvement" },
];

export default function Code() {
  return (
    <>
      <Herosection
        label="Case Studies"
        title="Real Business Challenges. <span class='highlight'>Meaningful Digital Transformations.</span>"
        description="Explore how Devwings combines strategic thinking, design, engineering and digital growth to solve business challenges and build solutions that perform beyond launch."
        primaryButton={{ text: "Explore Our Work", slug: "#work" }}
        secondaryButton={{ text: "Discuss Your Project", slug: "/contact" }}
      />

      <section className="section-gap bg-white">
        <Container>
          <p className="eyebrow">Featured transformation</p>
          <article className={`grid overflow-hidden lg:grid-cols-2 ${CARD}`}>
            <div className="relative min-h-[260px] bg-[#413d38] sm:min-h-[380px]">
              <Image src={featured.image} alt={featured.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" />
            </div>
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                <Image src="/logos/big-bang.webp" alt="Big Bang" width={193} height={40} className="h-8 w-auto" />
                <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">{featured.type}</span>
              </div>
              <h2 className="text-[clamp(1.6rem,2.3vw,2.15rem)]! font-bold">{featured.story.title}</h2>
              <p className="mt-4 text-body">Big Bang needed a digital platform that made its capabilities easier to discover and created a clearer path from customer interest to enquiry.</p>
              <p className="mt-3 text-body">{featured.story.text}</p>
              <ul className="my-6 grid gap-4 sm:grid-cols-2">
                {RESULTS.map((r) => (
                  <li key={r.label} className="flex items-center gap-4 rounded-xl bg-surface p-4">
                    <IconBox icon={r.icon} />
                    <div>
                      <p className="font-display text-2xl font-bold leading-tight text-ink">{r.value}</p>
                      <p className="text-sm text-body">{r.label}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Tags items={featured.work} />
              <ActionButton slug={featured.caseStudy!} className="mt-7">Read Case Study</ActionButton>
            </div>
          </article>
        </Container>
      </section>

      <Section
        id="work"
        tone="soft"
        align="left"
        title="Different Businesses. Different Challenges. <span class='highlight'>Purposeful Solutions.</span>"
        text="Explore how we approach digital challenges across industries, technologies and stages of business growth."
      >
        <ProjectExplorer projects={others.slice(0, 4)} story />
      </Section>

      <StrategicReviewCTA tone="white"
        uptext="Let's build what comes next"
        headingHtml="Have a Business Challenge <span class='highlight'>Worth Solving?</span>"
        subheading="Whether you're building something new, improving an existing platform or preparing for your next stage of growth, we'll help you understand your options and build the right solution."
        primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryButton={{ label: "View Portfolio", href: "/portfolio" }}
      />
      <Footer />
    </>
  );
}
