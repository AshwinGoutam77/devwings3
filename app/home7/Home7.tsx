import ProfessionalServiceSchema from "@/utils/ProfessionalServiceSchema";
import Footer from "../components/Footer";
import ContactAssessmentSection from "../components/Home/ContactAssessmentSection";
import Audience from "./Audience";
import Faq from "./Faq";
import Founder from "./Founder";
import Hero from "./Hero";
import ReachRegister from "./ReachRegister";
import { SelectedWork, WaysAndPrice } from "./Sections";
import { Process, Services } from "./Stages";
import World from "./World";
import { FAQS } from "./content";
import s from "./home7.module.css";

/* One 3D laptop sits behind the page (World.tsx). It is visible in the hero, the services and the process.
   The solid sections in between slide over it. */
const Home7 = () => (
  <div className={`home-page ${s.page}`} data-page>
    <ProfessionalServiceSchema />
    <World />
    <Hero />
    <Services />
    <div className={s.solid}>
      <ReachRegister />
      <SelectedWork />
      <Audience />
      <Founder />
    </div>
    <Process />
    <div className={s.solid}>
      <WaysAndPrice />
      <div className="bg-surface" id="questions">
        <Faq
          title="Questions Before <span class='highlight'>Getting Started</span>"
          subheading="Clear answers about cost, time, ownership and support."
          faqs={FAQS}
        />
      </div>
      <ContactAssessmentSection />
      <Footer />
    </div>
  </div>
);

export default Home7;
