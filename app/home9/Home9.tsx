import ProfessionalServiceSchema from "@/utils/ProfessionalServiceSchema";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Contact from "./Contact";
import Hero from "./Hero";
import { Decision, Founder, Numbers, Process, Projects } from "./Sections";
import { Audience, Services } from "./Services";
import { SmoothScroll } from "./motion";
import s from "./home9.module.css";

/* "The headline makes room": letters get narrow or wide, and the work opens in the space between them. */
const Home9 = () => (
  <div className={`home-page ${s.page}`}>
    <ProfessionalServiceSchema />
    <SmoothScroll />
    <div className="absolute top-0 z-20 w-full">
      <Header whiteBgHeader />
    </div>
    <Hero />
    <Numbers />
    <Services />
    <Founder />
    <Audience />
    <Decision />
    <Projects />
    <Process />
    <Contact />
    <Footer />
  </div>
);

export default Home9;
