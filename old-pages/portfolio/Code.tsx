import Footer from "../components/Footer";
import Herosection from "../components/Herosection";
import { BridgeBanner, Section } from "../components/sections";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import ProjectExplorer from "../components/ui/ProjectExplorer";
import { PROJECTS } from "./projects";

export default function Code() {
  return (
    <>
      <Herosection
        label="Portfolio"
        title="Digital Work Built to Hold Up, <span class='highlight'>Not Just to Launch.</span>"
        description="Explore the websites, digital products, business platforms and intelligent systems we've built for organisations across industries and markets."
        primaryButton={{ text: "Explore Our Work", slug: "#projects" }}
      />
      <Section
        id="projects"
        align="left"
        title="Explore <span class='highlight'>Our Work</span>"
        text="Discover the digital products, platforms and experiences we've built across industries and business challenges."
      >
        <ProjectExplorer projects={PROJECTS} />
        <div className="mt-10">
          <BridgeBanner
            title="Go Behind <span class='highlight'>the Work.</span>"
            text="Explore the business challenges and engineering decisions behind our selected projects."
            href="/case-studies"
            cta="Explore Case Studies"
          />
        </div>
      </Section>
      <StrategicReviewCTA
        headingHtml="Have a <span class='highlight'>Project in Mind?</span>"
        subheading="Whether you're building something new or improving an existing digital platform, let's explore what the right solution could look like for your business."
        primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
      />
      <Footer />
    </>
  );
}
