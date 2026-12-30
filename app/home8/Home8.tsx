import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProfessionalServiceSchema from "@/utils/ProfessionalServiceSchema";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ContactAssessmentSection from "../components/Home/ContactAssessmentSection";
import { ActionButton } from "../components/ui/Button";
import { Skyline } from "./Motion";
import { Audience, Founder, Numbers, Questions, Ways } from "./Sections";
import Wall from "./Wall";
import Work from "./Work";
import { PROCESS, SERVICES } from "./content";
import s from "./home8.module.css";

const hero = (
  <Fragment key="hero">
    <p className={s.topics}>
      <span>Product Engineering</span><i aria-hidden="true" /><span>Digital Experience</span><i aria-hidden="true" /><span>SEO</span><i aria-hidden="true" /><span>AI</span>
    </p>
    <h1><span>Custom Software, Websites &amp; AI.</span> <span>Architected Before They Are Built.</span></h1>
    <p className={s.sub}>
      Devwings designs and builds software, websites and online stores, helps people find you through search, and automates everyday work. We understand your business first, then build.
    </p>
    <div className={s.actions}>
      <ActionButton slug="/contact">Start a Project</ActionButton>
      <ActionButton variant="secondary" slug="/portfolio">Explore Our Work</ActionButton>
    </div>
  </Fragment>
);

/* One idea carries the page: a wall of columns that turns to the next picture (Wall.tsx + scenes.ts).
   The other sections use the same tall columns and the same way of opening. */
const Home8 = () => (
  <div className={`home-page ${s.page}`}>
    <ProfessionalServiceSchema />
    <div className="absolute top-0 z-20 w-full">
      <Header whiteBgHeader />
    </div>
    <Wall
      id="services"
      faces={["hero", "software", "websites", "search", "ai"]}
      first={1}
      names={SERVICES.map((service) => service.title)}
      fixed={
        <>
          <h2>Four Ways We Help Your Business Move Forward.</h2>
          <p>From a new product to better search visibility, we connect technology with real business goals.</p>
        </>
      }
      panels={[
        hero,
        ...SERVICES.map((service) => (
          <article key={service.title}>
            <h3>{service.title}</h3>
            <p className={s.sub}>{service.info}</p>
            <Link className={s.link} href={service.href}>
              Explore<span className="sr-only"> {service.title}</span>
              <ArrowRight aria-hidden="true" strokeWidth={2} />
            </Link>
          </article>
        )),
      ]}
    />
    <Skyline color="var(--paper)" />
    <Numbers />
    <Work />
    <Audience />
    <Skyline color="var(--peach)" />
    <Founder />
    <Skyline color="var(--night)" />
    <Wall
      id="process"
      faces={["assessment", "blueprint", "build", "grow"]}
      names={PROCESS.map((step) => step.title)}
      fixed={
        <>
          <h2>A Practical Approach to Getting the Work Right.</h2>
          <p>We agree on the goals, the plan and the cost before development begins. That means fewer surprises and less rework.</p>
        </>
      }
      panels={PROCESS.map((step) => {
        const cut = step.description.indexOf(". ") + 1; // the first sentence is the time
        return (
          <div key={step.title}>
            <h3>{step.title}</h3>
            <p className={s.time}>{step.description.slice(0, cut)}</p>
            <p className={s.sub}>{step.description.slice(cut)}</p>
          </div>
        );
      })}
    />
    <Skyline color="#fff" />
    <Ways />
    <Questions />
    <ContactAssessmentSection />
    <Footer />
  </div>
);

export default Home8;
