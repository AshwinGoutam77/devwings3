"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk, Check, Code2, Layers3, Menu, Minus, Pause, Play, Plus, Sparkles, X } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import WingSculpture from "./WingSculpture";
import s from "./home3.module.css";

const services = [
  { name: "Digital experiences", label: "DESIGNED TO BE FELT.", description: "Websites, brands and interfaces that turn a first impression into a lasting connection. Beautiful to look at. Effortless to use.", tags: ["UI / UX design", "Websites", "E-commerce"], href: "/digital-experience", icon: Layers3, code: "experience.design", title: "Make every\ninteraction count." },
  { name: "Product engineering", label: "BUILT FOR WHAT’S NEXT.", description: "From your first MVP to a platform ready for scale. We connect thoughtful architecture with dependable web, mobile and software engineering.", tags: ["Web & mobile apps", "SaaS platforms", "Custom software"], href: "/product-engineering", icon: Code2, code: "product.build", title: "Big ambition.\nSolid foundations." },
  { name: "AI & automation", label: "LESS FRICTION. MORE POSSIBILITY.", description: "Useful AI, connected workflows and smarter tools. We make the technology work around your business, so your people can focus on what matters.", tags: ["AI integration", "Workflow automation", "Custom tools"], href: "/ai-automation", icon: Sparkles, code: "intelligence.connect", title: "Turn complexity\ninto possibility." },
  { name: "Performance & growth", label: "GOOD IS JUST THE BEGINNING.", description: "Help the right people find you, give them a faster experience, and keep improving. Technical SEO and performance, built into your next stage of growth.", tags: ["Technical SEO", "Performance", "Ongoing optimization"], href: "/seo-performance-growth", icon: ArrowUpRight, code: "performance.grow", title: "Built to launch.\nMade to grow." },
];
const projects = [
  { name: "Big Bang", category: "DIGITAL EXPERIENCE · TECHNOLOGY", description: "A clearer digital home for a global cloud consultancy.", image: "/case-study/bigbang-hero.webp", href: "/case-studies/bigbang", className: s.bigbang, action: "Explore case study", width: 725, height: 454 },
  { name: "Pip Pip Yalah", category: "WEB PLATFORM · MOBILITY", description: "Connecting people. Making the next journey simpler.", image: "/portfolio/pip-pip-yalah.webp", href: "/portfolio", className: s.pippip, action: "Explore portfolio", width: 440, height: 380 },
];
const steps = [
  { name: "Find the why.", label: "01 / DISCOVER", text: "We listen, ask the right questions and get to the heart of what your business needs.", detail: "Goals, opportunities & a shared direction" },
  { name: "Map the how.", label: "02 / BLUEPRINT", text: "A clear plan connects the experience, the architecture and the people who will use it.", detail: "Strategy, design & technical architecture" },
  { name: "Make it real.", label: "03 / BUILD", text: "Design and engineering move together. You see the progress, shape the details and stay involved.", detail: "Collaborative builds & thoughtful testing" },
  { name: "Keep flying.", label: "04 / EVOLVE", text: "Launch is a beginning. We stay close to improve, support and build your next chapter.", detail: "Ongoing care, performance & growth" },
];

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export default function HomeThree() {
  const pageRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  const motionEnabled = !paused && !reduceMotion;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 85, damping: 22 });
  const rotateX = useSpring(pointerY, { stiffness: 85, damping: 22 });
  const selected = services[activeService];
  const ServiceIcon = selected.icon;

  useEffect(() => {
    const page = pageRef.current;
    if (!page || reduceMotion || paused) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    page.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) element.setAttribute("data-waiting", "true");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [paused, reduceMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); }
    };
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (media.matches) setMenuOpen(false); };
    window.addEventListener("keydown", onEscape);
    media.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", onEscape);
      media.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  // Handle this route's anchors before the shared fixed-header scroll helper.
  useEffect(() => {
    let frame = 0;
    const navigateSection = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      const href = anchor?.getAttribute("href");
      if (!anchor || !pageRef.current?.contains(anchor) || !href?.startsWith("#")) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      setMenuOpen(false);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: motionEnabled ? "smooth" : "instant", block: "start" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        if (window.location.hash !== href) history.pushState(null, "", href);
      });
    };
    window.addEventListener("click", navigateSection, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("click", navigateSection, true);
    };
  }, [motionEnabled]);

  function moveWing(event: PointerEvent<HTMLDivElement>) {
    if (!motionEnabled || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - box.left) / box.width - 0.5) * 22);
    pointerY.set(((event.clientY - box.top) / box.height - 0.5) * -18);
  }
  function resetWing() { pointerX.set(0); pointerY.set(0); }

  return (
    <div id="home3-top" className={s.page} ref={pageRef} data-motion={motionEnabled ? "on" : "off"}>
      <a href="#main" className={s.skip}>Skip to content</a>
      <header className={s.header}>
        <div className={s.headerInner}>
          <Link href="/home3" aria-label="Devwings home" className={s.logo}><Image src="/brand-logo-dark.webp" width={150} height={44} alt="Devwings" preload /></Link>
          <nav className={s.desktopNav} aria-label="Main navigation"><a href="#work">Our work <span>02</span></a><a href="#expertise">What we do</a><a href="#approach">Our approach</a><a href="#studio">The studio</a></nav>
          <Link className={s.headerCta} href="/contact">Let’s talk <ArrowUpRight size={17} /></Link>
          <button ref={menuButton} className={s.menuButton} aria-expanded={menuOpen} aria-controls="home3-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <nav id="home3-menu" className={s.mobileNav} aria-label="Mobile navigation" hidden={!menuOpen} onClick={() => setMenuOpen(false)}><a href="#work">Our work <ArrowUpRight /></a><a href="#expertise">What we do <ArrowUpRight /></a><a href="#approach">Our approach <ArrowUpRight /></a><a href="#studio">The studio <ArrowUpRight /></a><Link href="/contact">Let’s talk <ArrowUpRight /></Link></nav>
      </header>
      <main id="main">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroInner}>
            <div className={s.heroTop}><span className={s.eyebrow}><i /> INDEPENDENT MINDS. CONNECTED EXPERTISE.</span><span className={s.heroLocation}>BASED IN INDIA. BUILDING EVERYWHERE. <span>↗</span></span></div>
            <div className={s.heroGrid}>
              <div className={s.heroCopy}>
                <h1 id="hero-title"><span>Big ideas.</span><span>Beautifully</span><span className={s.lastLine}>built. <em>Ready</em></span><span><em>to fly.</em><Asterisk className={s.heroAsterisk} strokeWidth={1.4} aria-hidden="true" /></span></h1>
                <div className={s.heroDescription}><span className={s.shortLine} /><p>We bring design, engineering and AI together<br className={s.desktopBreak} /> to give your next big idea its wings.</p></div>
                <div className={s.heroActions}><Link href="/contact" className={s.button}>Let’s build something <span><ArrowUpRight size={20} /></span></Link><a href="#work" className={s.textLink}>Explore our work <ArrowDown size={17} /></a></div>
              </div>
              <div className={s.heroArt} onPointerMove={moveWing} onPointerLeave={resetWing}>
                <div className={s.artGrid} aria-hidden="true" /><div className={s.orbit} aria-hidden="true"><span /><i /></div>
                <span className={s.artCoordinate}>DW—01 / THE ART OF POSSIBILITY</span>
                <motion.div className={s.sculpture} style={{ rotateX: motionEnabled ? rotateX : 0, rotateY: motionEnabled ? rotateY : 0 }}><WingSculpture /></motion.div>
                <div className={s.artChip}><span><Sparkles size={13} /> A LITTLE VISION.</span><b>A whole lot of possibility.</b></div>
                <span className={s.artCaption}><i /> IDEAS, IN FLIGHT.</span>
                <button className={s.motionToggle} onClick={() => { setPaused(!paused); resetWing(); }} aria-label={motionEnabled ? "Pause animations" : "Resume animations"} aria-pressed={paused} disabled={!!reduceMotion} title={reduceMotion ? "Reduced motion is enabled in your device settings" : undefined}>{motionEnabled ? <Pause size={12} /> : <Play size={12} />}<span>{motionEnabled ? "MOTION ON" : "MOTION OFF"}</span></button>
              </div>
            </div>
            <div className={s.heroBottom}><div className={s.proof}><b>200<span>+</span></b><span>digital solutions<br />brought to life</span><i /><b>18<span>+</span></b><span>years of building<br />what comes next</span></div><a href="#work" className={s.scrollCue}>GOOD THINGS BELOW <span><ArrowDown size={17} /></span></a></div>
          </div>
        </section>
        <section className={s.trust} aria-label="Selected clients"><div className={s.trustInner}><p>Good company.<br /><b>Great collaborations.</b></p>{[{ name: "Big Bang", image: "big-bang" }, { name: "Watec", image: "watec" }, { name: "Tefron", image: "tefron" }, { name: "Promotex", image: "promotex" }, { name: "KPI", image: "kpi" }].map(logo => <Image key={logo.name} src={`/logos/${logo.image}.webp`} alt={logo.name} width={150} height={40} sizes="150px" />)}</div></section>
        <section className={s.work} id="work" aria-labelledby="work-title">
          <div className={s.container}>
            <div className={s.sectionTop} data-reveal><span className={s.eyebrow}><i /> SELECTED WORK / 01</span><span className={s.smallNote}>GOOD THINKING. REAL-WORLD IMPACT.</span></div>
            <div className={s.sectionHeading} data-reveal><h2 id="work-title">Less ordinary.<br /><em>More possibility.</em></h2><div><p>Different challenges. Shared ambition.<br />A few things we’ve helped take flight.</p><Link href="/portfolio" className={s.lightLink}>All our work <ArrowUpRight size={19} /></Link></div></div>
            <div className={s.projects}>{projects.map((project, index) => <article className={s.project} key={project.name} data-reveal style={{ "--delay": `${index * 100}ms` } as CSSProperties}><Link href={project.href} className={`${s.projectImage} ${project.className}`} aria-label={`${project.action}: ${project.name}`}><span className={s.projectNumber}>0{index + 1}</span><Image src={project.image} width={project.width} height={project.height} alt={`${project.name} website designed and developed by Devwings`} sizes="(max-width: 700px) 90vw, 46vw" /><span className={s.projectOpen}><ArrowUpRight size={25} /></span><span className={s.projectHover}>{project.action}</span></Link><div className={s.projectInfo}><div><span>{project.category}</span><h3><Link href={project.href}>{project.name}</Link></h3></div><ArrowUpRight size={23} aria-hidden="true" /></div><p>{project.description}</p></article>)}</div>
          </div>
          <div className={s.marquee} aria-hidden="true"><div>{[0, 1].map(n => <span key={n}>THINK BIG <Asterisk /> BUILD BETTER <Asterisk /> KEEP FLYING <Asterisk />&nbsp;</span>)}</div></div>
        </section>
        <section className={s.expertise} id="expertise" aria-labelledby="expertise-title"><div className={s.container}>
          <div className={s.sectionTop} data-reveal><span className={s.eyebrow}><i /> WHAT WE DO / 02</span><span className={s.smallNote}>ONE PARTNER. THE WHOLE PICTURE.</span></div>
          <div className={s.sectionHeading} data-reveal><h2 id="expertise-title">Creative minds.<br /><em>Engineering hearts.</em></h2><p>From the first “what if” to what’s next.<br />The right expertise, working together.</p></div>
          <div className={s.serviceGrid} data-reveal>
            <div className={s.serviceList}>{services.map((service, index) => <div key={service.name} className={s.service} data-active={activeService === index}><h3><button id={`service-tab-${index}`} aria-expanded={activeService === index} aria-controls={`service-panel-${index}`} onClick={() => setActiveService(index)}><span className={s.serviceNumber}>0{index + 1}</span>{service.name}{activeService === index ? <Minus size={20} /> : <Plus size={20} />}</button></h3><div id={`service-panel-${index}`} role="region" aria-labelledby={`service-tab-${index}`} hidden={activeService !== index} className={s.serviceContent}><p>{service.description}</p><div className={s.tags}>{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><Link href={service.href} className={s.textLink}>Explore {service.name.toLowerCase()} <ArrowUpRight size={17} /></Link></div></div>)}</div>
            <div className={s.serviceVisual} data-service={activeService} aria-hidden="true"><div className={s.visualTop}><span>{selected.code}</span><span>↗</span></div><div className={s.serviceGraphic} key={activeService}><div className={s.graphicRing} /><div className={s.glassTile}><ServiceIcon size={62} strokeWidth={1} /></div><div className={s.smallTile}><Check size={26} /></div><span className={s.graphicDot} /></div><div className={s.visualBottom}><span>{selected.label}</span><p>{selected.title}</p><span className={s.visualIndex}>0{activeService + 1} / 04</span></div></div>
          </div>
        </div></section>
        <section className={s.approach} id="approach" aria-labelledby="approach-title"><div className={s.container}>
          <div className={s.sectionTop} data-reveal><span className={s.eyebrow}><i /> HOW WE GET THERE / 03</span><span className={s.smallNote}>A CLEAR PATH. ROOM TO EXPLORE.</span></div>
          <div className={s.sectionHeading} data-reveal><h2 id="approach-title">Big leaps start<br />with <em>good steps.</em></h2><Link href="/process" className={s.lightLink}>Inside our process <ArrowUpRight size={19} /></Link></div>
          <div className={s.steps}>{steps.map((step, index) => <article key={step.name} data-reveal style={{ "--delay": `${index * 90}ms` } as CSSProperties}><div className={s.stepTop}><span>{step.label}</span><ArrowUpRight size={21} /></div><div className={s.stepDrawing} aria-hidden="true">{index === 0 ? <><i /><i /><i /></> : index === 1 ? <><b /><b /><b /></> : index === 2 ? <><span /><span /><span /></> : <Asterisk size={92} strokeWidth={.8} />}</div><h3>{step.name}</h3><p>{step.text}</p><small>{step.detail}</small></article>)}</div>
        </div></section>
        <section className={s.studio} id="studio" aria-labelledby="studio-title"><div className={`${s.container} ${s.studioGrid}`}>
          <div className={s.studioPhoto} data-reveal><Image src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta, founder of Devwings, in the studio" width={690} height={618} sizes="(max-width: 800px) 90vw, 40vw" /><div className={s.photoLabel}><span>THE PEOPLE BEHIND THE PIXELS.</span><ArrowUpRight size={22} /></div><span className={s.photoSticker} aria-hidden="true">GOOD<br />PEOPLE.<br /><Asterisk size={29} /></span></div>
          <div className={s.studioCopy} data-reveal><span className={s.eyebrow}><i /> SMALL ENOUGH TO CARE. / 04</span><h2 id="studio-title">Your ambition.<br />Our obsession.<br /><em>One team.</em></h2><p>We’re designers, engineers and curious thinkers who care about what we put into the world. We ask questions, connect the dots and get our hands into the details.</p><p>With Devwings, you work directly with the people building your product. From the first conversation to the next big chapter.</p><Link href="/about" className={s.textLink}>A little more about us <ArrowUpRight size={19} /></Link><div className={s.studioSignature}><span className={s.signature}>Prafull.</span><span>Prafull Gupta<br /><b>Founder, Devwings</b></span></div></div>
        </div></section>
        <section className={s.contact} aria-labelledby="contact-title"><div className={s.container}><div className={s.sectionTop}><span className={s.eyebrow}><i /> YOUR NEXT CHAPTER STARTS HERE.</span><span className={s.smallNote}>A CONVERSATION CAN CHANGE EVERYTHING.</span></div><Link href="/contact" className={s.contactLink} data-reveal><h2 id="contact-title">Got a spark?<br /><em>Let’s give it wings.</em></h2><span><ArrowUpRight strokeWidth={1.1} /></span></Link><div className={s.contactBottom}><p>A new idea. A tricky challenge. A better way forward.<br />We’d love to hear what you’re thinking.</p><a href="mailto:info@devwings.com">info@devwings.com <ArrowUpRight size={18} /></a></div></div></section>
      </main>
      <footer className={s.footer}><div className={s.container}><div className={s.footerTop}><Link href="/home3" aria-label="Devwings home"><Image src="/brand-logo.webp" alt="Devwings" width={150} height={44} /></Link><p>Thoughtfully designed.<br />Purposefully engineered.</p><nav aria-label="Social links"><a href="https://www.linkedin.com/company/devwings" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="https://www.instagram.com/devwings_digital/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a></nav><a href="#home3-top" className={s.backToTop}>BACK TO TOP <ArrowUpRight size={17} /></a></div><div className={s.footerBottom}><span>© {new Date().getFullYear()} Devwings. Made with intention.</span><span>JAIPUR, INDIA <i /> EVERYWHERE, REALLY.</span><div><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></div></div></div></footer>
    </div>
  );
}
