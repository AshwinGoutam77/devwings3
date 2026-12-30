import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Container from "../components/Container";
import Heading from "../components/Heading";
import { ActionButton } from "../components/ui/Button";
import { PRICE_FACTORS, PROJECTS, WAYS } from "./content";
import s from "./home7.module.css";

/** Each project is a large panel. The next one slides over it, and its picture stands up on the way in. */
export function SelectedWork() {
  return (
    <section className={s.work} id="work">
      <Container>
        <div className={s.title}>
          <h2>Real Work. <span className="highlight">Real Business Challenges.</span></h2>
          <p className={s.sub}>See how we have helped businesses build digital products and improve the platforms they already had.</p>
        </div>
        <ul className={s.projects}>
          {PROJECTS.map((project) => (
            <li key={project.title}>
              <article>
                <div className={s.about}>
                  <div className={s.client}>
                    <Image src={project.logoImage} alt="" width={project.logoWidth} height={40} />
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.linkSlug && <ActionButton slug={project.linkSlug}>Read Case Study</ActionButton>}
                </div>
                <div className={s.stand}>
                  <Image src={project.mainImage} alt="" width={project.width} height={project.height} sizes="(max-width: 1023px) 88vw, 600px" />
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <ActionButton variant="secondary" slug="/portfolio">See All Projects</ActionButton>
        </div>
      </Container>
    </section>
  );
}

/* Not shown for now. To bring it back, add <OwnProduct /> after <SelectedWork /> in Home7.tsx. */
export function OwnProduct() {
  return (
    <section className="section-gap bg-[color:var(--color-deep)]" id="popipro">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start">
            <Heading
              heading="We Build Our Own <span class='highlight'>Products Too.</span>"
              subheading="Popipro is our digital business card. One tap or scan shares your contact details, links and profile. We design, build and run it ourselves, so we know what a product needs after launch."
              isDarkSection
              centerHeading={false}
            />
            <ActionButton slug="https://popipro.com" target="_blank" rel="noopener noreferrer">
              Visit Popipro
            </ActionButton>
          </div>
          <Image
            src="/home7/popipro.webp"
            alt="Popipro digital business card product"
            width={1800}
            height={1440}
            sizes="(max-width: 1023px) 92vw, 600px"
            className="h-auto w-full rounded-[28px]"
          />
        </div>
      </Container>
    </section>
  );
}

export function WaysAndPrice() {
  const { featured, others } = WAYS;
  return (
    <section className="section-gap" id="price">
      <Container>
        <Heading
          upText="Ways to Work Together"
          heading="Choose the Setup <br /> That <span class='highlight'>Fits Your Team.</span>"
          centerHeading={false}
        />
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <article className="flex flex-col overflow-hidden rounded-[28px] bg-[#0f3a20] text-white">
            <div className="relative h-[210px] sm:h-[280px] lg:h-[240px]">
              <Image src={featured.image} alt="" fill sizes="(max-width: 1023px) 92vw, 640px" className="object-cover object-[center_22%]" />
            </div>
            <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
              <p className="mb-2 font-display text-[15px] font-semibold text-lime-bg">{featured.label}</p>
              <h3 className="text-2xl leading-tight text-white!">{featured.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/85">{featured.text}</p>
              <ActionButton slug={featured.href} className="mt-7 max-sm:gap-2! max-sm:pl-5! max-[380px]:text-[13px]!">{featured.link}</ActionButton>
            </div>
          </article>
          <div className="grid gap-5 lg:gap-6">
            {others.map((way) => (
              <article key={way.title} className="flex flex-col items-start justify-center rounded-[28px] border border-[#e3eae0] bg-surface p-6 sm:p-8">
                <h3 className="text-2xl leading-tight">{way.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-body">{way.text}</p>
                <Link href={way.href} className="group mt-4 inline-flex min-h-11 items-center gap-2 font-display font-bold text-primary">
                  {way.link}
                  <ArrowRight className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-5 grid items-center gap-7 rounded-[28px] border border-[#cddfc4] bg-white p-6 sm:p-8 lg:mt-6 lg:grid-cols-[1fr_1.5fr_auto] lg:gap-12">
          <div>
            <h3 className="text-2xl leading-tight sm:text-[28px]">From $60 an Hour</h3>
            <p className="mt-2 text-base text-body">You get a clear estimate before the build begins.</p>
          </div>
          <div>
            <p className="mb-3 text-base font-semibold text-ink">What changes the total price</p>
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {PRICE_FACTORS.map((factor) => (
                <li key={factor} className="flex items-start gap-2.5 text-base text-body">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
          <ActionButton slug="/estimate" className="w-fit">Get Your Estimate</ActionButton>
        </div>
      </Container>
    </section>
  );
}
