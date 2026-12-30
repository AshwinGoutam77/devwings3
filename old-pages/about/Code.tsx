"use client";
import { BadgeCheck, Blocks, ChartNoAxesCombined, Compass, Globe, Handshake, Layers, Lightbulb, Rocket, Route, ShieldCheck, Target, Users, Zap } from "lucide-react";
import { CardGrid, IconBox, LogoStrip, Section, Timeline, WorkCards } from "../components/sections";
import { ActionButton } from "../components/ui/Button";
import NavigationLink from "../components/ui/Link";
import Herosection from '../components/Herosection';
import Container from '../components/Container';
import Heading from '../components/Heading';
import { motion } from "framer-motion";
import Footer from '../components/Footer';
import { fadeUp } from '@/exporter';
import StrategicReviewCTA from '../components/StrategicReviewCTA';
import ProfessionalServiceSchema from '@/utils/ProfessionalServiceSchema';

const SOCIALS = [
    { label: "Prafull Gupta on LinkedIn", href: "https://www.linkedin.com/in/prafullgupta-devwings/", path: "M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.300 8.500h3.400V20.500H3.300V8.500Zm5.600 0h3.260v1.640h.05c.45-.86 1.560-1.770 3.210-1.770 3.440 0 4.080 2.260 4.080 5.200v6.930h-3.400v-6.150c0-1.470-.03-3.350-2.040-3.350-2.040 0-2.360 1.600-2.360 3.240v6.260H8.900V8.500Z" },
    { label: "Devwings on X", href: "https://twitter.com/devwingsdigital", path: "M17.750 3h3.070l-6.700 7.660L22 21h-6.170l-4.830-6.320L5.470 21H2.400l7.170-8.190L2 3h6.330l4.370 5.770L17.750 3Zm-1.080 16.170h1.700L7.400 4.740H5.580l11.090 14.430Z" },
    { label: "Devwings on Instagram", href: "https://www.instagram.com/devwings_digital/", path: "M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4H8Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z" },
];

const Code = () => {
    return (
        <div>
            <ProfessionalServiceSchema />
            <Herosection
                label='Who We Are'
                title=<>An Engineering-Led <br className='xl:block hidden' /> Digital Product & <span className='highlight'>Growth Studio.</span></>
                description="Devwings helps founders, businesses and agencies build, improve and grow digital products through engineering, design, digital growth and intelligent automation."
                image="/images/about-us-hero.webp"
                mobileImage="/images/about-mobile-hero.webp"
                primaryButton={{
                    text: "Start a Conversation",
                    slug: "/contact",
                }}
                secondaryButton={{
                    text: "View Case Studies",
                    slug: "/case-studies",
                }}
                info="Speak directly with founder Prafull Gupta."
                imageAlt='About Us Hero Image'
            />
            <section className="section-gap">
                <Container>
                    <div>
                        {/* LEFT CONTENT */}
                        <motion.div
                            className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {/* IMAGE */}
                            <motion.div
                                className="shrink-0 sm:flex justify-center items-center lg:order-1 order-2 hidden max-w-md lg:max-w-none mx-auto lg:col-span-5"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.9,
                                    delay: 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <div className="relative">
                                    <div aria-hidden className="absolute inset-y-6 -left-6 right-10 -z-10 -skew-x-[14deg] rounded-[40px] bg-gradient-to-b from-primary/10 to-primary/[0.03]" />
                                    <motion.img
                                        src="/images/clarity-who-we-are.webp"
                                        alt="Prafull Gupta, founder of Devwings"
                                        title="Prafull Gupta, founder of Devwings"
                                        whileHover={{ scale: 1.01 }}
                                        transition={{ duration: 0.4 }}
                                        className="rounded-2xl mix-blend-darken"
                                    />
                                    <div className="absolute right-0 top-[38%] rounded-xl border-l-4 border-lime-bg bg-ink px-4 py-3 text-white shadow-xl sm:-right-4">
                                        <p className="font-display text-base font-bold leading-tight">Prafull Gupta</p>
                                        <p className="mt-0.5 text-sm text-white">Co-founder & CTO, Devwings</p>
                                        <ul className="mt-3 flex gap-2">
                                            {SOCIALS.map((s) => (
                                                <li key={s.href}>
                                                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/12 text-white transition-colors hover:bg-lime-bg hover:text-ink">
                                                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>

                            {/* TEXT */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.2,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="lg:col-span-7"
                            >
                                <Heading
                                    heading='Built By Practitioners Who Believe Good Decisions <span class="highlight"> Compound.</span>'
                                    centerHeading={false}
                                    headingLevel="h2"
                                    subheading="Founded in 2018 by Prafull Gupta, Devwings brings product engineering, digital experience, AI, and growth thinking together to build platforms that perform today and evolve with the business."
                                />
                                <div>
                                    {[
                                        {
                                            text: "We start with product goals, users, business realities, and architecture not just a feature list.",
                                            icon: Lightbulb,
                                            title: "Think Before You Build",
                                        },
                                        {
                                            text: "Our systems are designed for performance, maintainability, integration, and the next stage of growth.",
                                            icon: Blocks,
                                            title: "Engineer For What Comes Next",
                                        },
                                        {
                                            text: "We measure what happens after release and continue improving the product as the business evolves.",
                                            icon: ShieldCheck,
                                            title: "Stay Accountable Beyond Launch",
                                        },
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-4 pb-5 border-b border-slate-200 last:border-0 pt-5 last:pb-0"
                                        >
                                            <IconBox icon={item.icon} />
                                            <div>
                                                <h3 className="card-title">{item.title}</h3>
                                                <p className="card-description">{item.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* STATS STRIP */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.2,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="mt-12 rounded-2xl bg-primary/5 px-6 py-8 sm:px-10"
                        >
                            <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-primary/15">
                                {[
                                    { value: "200+", label: "Digital Solutions" },
                                    { value: "80+", label: "Client Partnerships" },
                                    { value: "10+", label: "Countries Served" },
                                    { value: "18+", label: "Years of Engineering Experience" },
                                ].map((stat, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col items-center justify-start px-4 text-center"
                                    >
                                        <span className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                            {stat.value}
                                        </span>
                                        <span className="mt-1.5 text-xs font-semibold text-gray-800 sm:text-sm">
                                            {stat.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>
            <Section tone="soft">
                <div className="grid gap-5 lg:grid-cols-2">
                    {[
                        { icon: Target, title: "Our", green: "Mission", text: "To help businesses turn meaningful ideas and complex challenges into reliable, intuitive digital products through thoughtful strategy, quality engineering and accountable delivery." },
                        { icon: Compass, title: "Our", green: "Vision", text: "To be a trusted technology partner for ambitious teams around the world, creating digital foundations that adapt to change, unlock growth and deliver lasting business value." },
                    ].map((v) => (
                        <div key={v.green} className="rounded-3xl bg-white p-7 shadow-[0_0_0_1px_#e2e8df] sm:p-10">
                            <IconBox icon={v.icon} />
                            <h2 className="mt-6">{v.title} <span className="highlight">{v.green}.</span></h2>
                            <p className="intro">{v.text}</p>
                        </div>
                    ))}
                </div>
            </Section>
            <Section title="Our <span class='highlight'>Journey.</span>" text="From our beginnings in India to building for ambitious teams across markets.">
                <Timeline items={[
                    { icon: Rocket, label: "2018", title: "Where It Began", text: "Devwings was founded by Prafull Gupta with a focus on bringing business thinking and engineering together." },
                    { icon: Globe, label: "Today", title: "Building Across Markets", text: "We work with founders, businesses and agencies across countries, connecting product engineering, digital experience, growth and AI." },
                    { icon: ChartNoAxesCombined, label: "Looking ahead", title: "Building for What’s Next", text: "Our ambition is to help teams build adaptable products, intelligent workflows and stronger foundations for sustainable growth." },
                ]} />
            </Section>
            <section className="section-gap overflow-hidden bg-surface">
                <Container>
                    <div className="grid lg:grid-cols-3 gap-x-12 gap-y-8 items-center">
                        <motion.div
                            variants={fadeUp}
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            className='lg:col-span-2'
                        >
                            <Heading
                                preventGap
                                heading='Building Products,<br class="hidden lg:block"/> Not Just <span class="highlight">Delivering Them.</span>'
                                centerHeading={false}
                                headingLevel="h2"
                                subheading="Devwings doesn't just build products for clients. We also build and grow products of our own. "
                            />
                            <p className="intro mt-4">That experience has taught us what really happens after launch, from getting users to adopt a product to improving performance, scaling the platform, and handling the challenges that come with growth. We bring those lessons into every client engagement, helping teams build products that continue to work well as their business evolves.</p>
                            <div className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-primary/15">
                                {[
                                    { icon: Users, title: "User Focused", text: "Built for real users and real outcomes." },
                                    { icon: Layers, title: "Growth Ready", text: "Designed to scale with your business." },
                                    { icon: Zap, title: "Long-Term Value", text: "Reliable, maintainable and built to last." },
                                ].map(({ icon: Icon, title, text }) => (
                                    <div key={title} className="flex items-start gap-3 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                            <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 className="card-title !mb-1">{title}</h3>
                                            <p className="card-description">{text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex justify-center -order-1 "
                            initial={{ opacity: 0, scale: 0.9, x: 40 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                                duration: 1,
                                delay: 0.2,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div className="relative w-full max-w-[420px] px-4 py-6">
                                <div aria-hidden className="absolute right-0 top-0 h-28 w-48 -skew-x-[18deg] rounded-[28px] bg-lime-bg" />
                                <div aria-hidden className="absolute bottom-0 left-10 h-20 w-40 -skew-x-[18deg] rounded-[24px] bg-lime-bg" />
                                <img
                                    src="/images/about-building-products.webp"
                                    alt="Devwings team reviewing a product together"
                                    title="Devwings team at work"
                                    width={700}
                                    height={725}
                                    loading="lazy"
                                    className="relative aspect-[29/30] w-full rounded-[32px] object-cover shadow-[0_24px_60px_-20px_rgba(16,36,26,0.35)]"
                                />
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>
            <Section title="Why <span class='highlight'>Choose Us?</span>" text="A practical engineering partner that works with your business, not just your brief.">
                <CardGrid cols={4} items={[
                    { icon: BadgeCheck, title: "Experienced Engineering Leadership", text: "Work with practitioners who understand technical decisions and their business implications." },
                    { icon: Layers, title: "Connected Expertise", text: "Bring engineering, design, digital growth and AI together when your project needs them." },
                    { icon: Route, title: "A Clear Delivery Approach", text: "Align on scope and priorities, with visible progress and shared decision-making." },
                    { icon: Handshake, title: "Flexible Partnership", text: "Work with us on a defined project or alongside your existing team as your needs evolve." },
                ]} />
            </Section>
            <Section tone="soft" title="Real Work. <span class='highlight'>Meaningful Impact.</span>" text="Explore how Devwings brings business thinking, design and engineering together to solve real challenges across industries.">
                <WorkCards items={[
                    { image: "/portfolio/showcase/big-bang.webp", alt: "Big Bang website pages", label: "Website Redesign & Digital Transformation", title: "Big Bang", href: "/case-studies/bigbang", cta: "Read Case Study" },
                    { image: "/portfolio/showcase/pip-pip-yalah.webp", alt: "Pip Pip Yalah website on phones", label: "Travel & Mobility Platform", title: "Pip Pip Yalah", href: "/case-studies/pip-pip-yalah", cta: "Read Case Study" },
                    { image: "/portfolio/showcase/world-caregivers.webp", alt: "World Caregivers website on phones", label: "Caregiving & Community Platform", title: "World Caregivers", href: "/case-studies/world-caregivers", cta: "Read Case Study" },
                ]} />
                <div className="mt-14"><LogoStrip /></div>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
                    <ActionButton slug="/case-studies">Explore Case Studies</ActionButton>
                    <NavigationLink slug="/testimonials" className="font-bold!">Read Client Testimonials</NavigationLink>
                </div>
            </Section>
            <div className="bg-surface"> 
                <StrategicReviewCTA tone="white"
                    headingHtml="Good Partnerships <br class='xl:block hidden'> <span class='highlight'>Build Better Products.</span>"
                    subheading="Whether you're starting something new, improving an existing platform or looking for a long-term technology partner, let's explore what we could build together."
                    sublineHtml=''
                    primaryButton={{
                        label: 'Start a Project',
                        href: '/contact',
                    }}
                    secondaryButton={{}}
                    footerHtml='' />
            </div>
            <Footer />
        </div>
    );
}

export default Code;
