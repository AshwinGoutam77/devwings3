import Container from "../components/Container";
import Header from "../components/Header";
import { ActionButton } from "../components/ui/Button";
import s from "./home7.module.css";

export default function Hero() {
  return (
    <section className={s.hero} data-world>
      <div className="absolute top-0 z-20 w-full">
        <Header whiteBgHeader />
      </div>
      <Container classes={s.heroText}>
        <div data-shot>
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
        </div>
      </Container>
    </section>
  );
}
