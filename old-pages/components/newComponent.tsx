"use client";
import Container from "../Container";
import Heading from "../Heading";
import Footer from "../Footer";
import Founder from "../Founder";
import Homehero from "./Homehero";
import GrowthStagesList from "./Growthstageslist";
import GrowthStageSection from "./Growthstagesection";
import PortfolioCarousel from "./PortfolioCarousel";
import ContactAssessmentSection from "./ContactAssessmentSection";
import { ActionButton } from "../ui/Button";
import ProfessionalServiceSchema from "@/utils/ProfessionalServiceSchema";
import { useIsMobile, useIsTablet } from "@/hooks/useIsMobile";
import ProcessSection from "../ProcessSection";
import Trust2 from "../Trust2";
import ServicesTabs from "./ServicesTabs";
const processData = [
  {
    title: "Assessment",
    description: "Understand business goals, existing systems and technical constraints.",
  },
  {
    title: "Blueprint",
    description: "Define architecture, integrations and technology choices.",
  },
  {
    title: "Build",
    description: "Design, develop and integrate with visibility throughout delivery.",
  },
  {
    title: "Optimize & Grow",
    description: "Improve performance and evolve your platform as needs change.",
  },
];

const NewHomeComponent = () => {
  const isTablet = useIsTablet();
  const isMobile = useIsMobile();

  return (
    <div className="home-page">
      <ProfessionalServiceSchema />
      <Homehero />
      <Trust2 />
      <GrowthStagesList />
      <ServicesTabs />
      {/* stats already shown in the Trust section above, so the founder card skips them here */}
      <GrowthStageSection />
      <Founder />
      {/* grey, so it does not run into the white founder section above */}
      <div className="bg-surface">
        <PortfolioCarousel heading="Built to Solve Real Business Challenges." subheading="Digital products, business platforms and connected experiences designed around real requirements." />
      </div>
      <div className="relative w-full section-gap flex items-end md:items-center justify-center overflow-hidden bg-[color:var(--color-deep)] text-center lg:min-h-120">
        {/* Desktop Image – photo is tinted into the brand's dark green so this band matches the rest of the site */}
        <div className="absolute top-0 bottom-0 right-0 left-0 w-full h-full lg:block hidden">
          <img src="/images/home-mid-cta.webp" alt="" aria-hidden="true" className="object-cover w-full h-full xl:object-[50%_50%] object-[77%_50%]" />
          <div
            aria-hidden="true"
            className="absolute inset-0 mix-blend-color"
            style={{
              backgroundColor: "var(--color-deep)",
              WebkitMaskImage: "radial-gradient(ellipse 22% 48% at 77% 52%, transparent 0%, transparent 55%, #000 100%)",
              maskImage: "radial-gradient(ellipse 22% 48% at 77% 52%, transparent 0%, transparent 55%, #000 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(90deg, rgba(12,29,18,0.96) 0%, rgba(12,29,18,0.88) 38%, rgba(12,29,18,0.35) 58%, rgba(12,29,18,0) 72%)" }}
          />
        </div>

      

        <Container classes="h-full flex flex-col justify-end md:justify-center">
          <div className="relative z-10 grid lg:grid-cols-2 text-center lg:text-start">
            <div className="flex flex-col items-center lg:items-start lg:max-w-3xl">
              <Heading
                upText="BUILDING SOMETHING THAT MATTERS?"
                heading="The Right Technology Decisions Make the <span class='text-underline-arc'>Difference.</span>"
                subheading="Whether you're starting a product, improving an existing platform or exploring AI, let's work through the right approach."
                isDarkSection
                centerHeading={isTablet || isMobile}
                underlineArcProgress
              />
              <ActionButton slug={"/contact"} className="w-fit">Start a Project</ActionButton>
            </div>
          </div>
        </Container>
      </div>
      <div className="bg-surface">

        <ProcessSection isLight headingText="A Practical Approach to Getting the <span class='highlight'> Work Right.</span>"
          subheadingText="Every engagement starts with understanding your business and defining what needs to change. From there, we establish the right direction and move into execution." steps={processData} cta={{ label: "Explore Our Delivery Model", href: "/process" }} />

      </div>
      <ContactAssessmentSection />
      <Footer />
    </div >
  );
};

export default NewHomeComponent;
