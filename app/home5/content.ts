/* All text and data for /home5 in one place, so it can be edited without touching the layout. */

export const LOGOS = [
  { src: "/logos/big-bang.webp", alt: "Big Bang", w: 193, h: 40 },
  { src: "/logos/wcg.webp", alt: "World Caregivers", w: 100, h: 40 },
  { src: "/logos/promotex.webp", alt: "Promotex", w: 174, h: 40 },
  { src: "/logos/watec.webp", alt: "Watec", w: 140, h: 40 },
  { src: "/logos/tefron.webp", alt: "Tefron", w: 298, h: 40 },
  { src: "/logos/kpi.webp", alt: "KPI Mining Solutions", w: 163, h: 40 },
  { src: "/logos/vetradent.webp", alt: "Vetradent", w: 238, h: 40 },
];

/* Pictures are temporary. Replace them with larger screenshots, and add one confirmed result per project. */
export const PROJECTS = [
  { name: "Big Bang", kind: "Technology partner, Canada", text: "Pages loaded slowly and visitors struggled to find information. We rebuilt the structure, design and technical SEO around what they look for.", image: "/case-study/bigbang-hero.webp", alt: "Big Bang website shown on a tablet", w: 725, h: 454, href: "/case-studies/bigbang", link: "Read the case study" },
  { name: "World Caregivers", kind: "Healthcare", text: "A platform where caregivers find resources, services and community.", image: "/portfolio/wcg.webp", alt: "World Caregivers website on three phones", w: 440, h: 406, href: "/portfolio", link: "See it in our portfolio" },
  { name: "Pip Pip Yalah", kind: "Travel", text: "A ride-sharing website that helps people find trips between cities.", image: "/portfolio/pip-pip-yalah.webp", alt: "Pip Pip Yalah website on three phones", w: 440, h: 380, href: "/portfolio", link: "See it in our portfolio" },
  { name: "Watec", kind: "Imaging equipment", text: "A product website for camera systems and security imaging.", image: "/portfolio/wateccameras.webp", alt: "Watec website on a laptop and a phone", w: 500, h: 500, href: "/portfolio", link: "See it in our portfolio" },
];

export const NUMBERS = [
  { value: "200+", label: "digital solutions delivered" },
  { value: "80+", label: "client partners" },
  { value: "10+", label: "countries" },
  { value: "18+", label: "years of founder experience" },
];

export const OFFERS = [
  { name: "Product Engineering", text: "Custom software, SaaS platforms, web and mobile apps that can grow without a rebuild.", tools: ["React", "Next.js", "Node.js", "Laravel", "Python"], href: "/product-engineering" },
  { name: "Websites & Digital Experience", text: "Fast websites and online stores, designed around what your customers came to do.", tools: ["WordPress", "Webflow", "Framer", "Strapi", "Sanity", "Shopify"], href: "/digital-experience" },
  { name: "SEO & Performance Growth", text: "Clear site structure, useful content and faster pages, so more of the right people find you.", tools: ["Technical SEO", "Content strategy", "Website speed"], href: "/seo-performance-growth" },
  { name: "AI & Workflow Automation", text: "AI agents and workflows that connect your systems and take over repeated tasks.", tools: ["OpenAI", "Claude", "AI agents", "Workflow automation"], href: "/ai-automation" },
];

export const AUDIENCES = [
  { quote: "I have an idea and need a first version that won't need rebuilding.", name: "Startups & Founders", href: "/startups-founders" },
  { quote: "Our website or systems feel old, and customers notice.", name: "Businesses & Brands", href: "/businesses-brands" },
  { quote: "We are growing and need more capacity without breaking what works.", name: "Scale-Ups & Enterprise", href: "/scale-ups-enterprise" },
  { quote: "We need engineers who work quietly behind our brand.", name: "Agencies & Studios", href: "/agencies-studios" },
];

export const STAGES = [
  { name: "Assessment", text: "We understand your goals, current systems and limits.", time: "3–5 business days" },
  { name: "Blueprint", text: "We define the architecture, integrations and technology.", time: "1–2 weeks" },
  { name: "Build", text: "We design, develop and connect everything, and you see progress.", time: "6–20 weeks" },
  { name: "Optimize & Grow", text: "We improve speed, features and results as your needs change.", time: "Ongoing after launch" },
];

export const PROMISES = [
  { title: "We listen", text: "You talk to the people who build. We ask about your goals and current systems before we suggest anything." },
  { title: "We build", text: "The senior engineer who scopes your project stays with it through technical planning." },
  { title: "We stay", text: "We maintain, support and improve your product as your needs change." },
];

export const FAQS = [
  { q: "How much will my project cost?", a: "Work starts from $60 per hour. The total depends on size, integrations and how much already exists. After the assessment, you get an estimate before any build work begins." },
  { q: "How long does a project take?", a: "Assessment takes 3–5 business days and the blueprint 1–2 weeks. The build is usually 6–20 weeks, based on size and complexity." },
  { q: "Who owns the code and design?", a: "Ownership and intellectual property terms are written in the agreement before work starts, so both sides know them." },
  { q: "Will you sign an NDA?", a: "Yes. We can sign a non-disclosure agreement before you share details. You can ask for it in the form below." },
  { q: "Can you take over an existing website or codebase?", a: "Yes. We first check the code, how it is built and what it depends on. Then we give you a practical plan for continuing." },
  { q: "Can you work under our agency's brand?", a: "Yes. We work behind your brand and follow your communication style. You keep the client relationship." },
];

/* Values match the options already saved by the current homepage form. */
export const SERVICES = [
  { label: "I'm not sure yet", value: "Something Else" },
  { label: "Product Engineering", value: "Web Development" },
  { label: "Websites & Digital Experience", value: "Websites & Digital Experience" },
  { label: "SEO & Performance Growth", value: "SEO & Performance Growth" },
  { label: "AI & Workflow Automation", value: "AI & Workflow Automation" },
];

/* Three ways to work with us. The text comes from the services and agencies pages. */
export const WAYS = [
  { name: "A Complete Project", text: "You bring the idea or the problem. We plan, design, build and launch it with you.", fit: "Best when you know what you need, but not who will build it.", link: "See how we build products", href: "/product-engineering" },
  { name: "An Extended Team", text: "Experienced engineers join your team and follow your process, for busy periods or ongoing work.", fit: "Best when you need more capacity without permanent hiring.", link: "See how we support teams", href: "/scale-ups-enterprise" },
  { name: "A White-Label Partner", text: "We work behind your agency's brand. You keep the client relationship.", fit: "Best when your agency sells more than it can build.", link: "See how we work with agencies", href: "/agencies-studios" },
];

export const INDUSTRIES = ["Healthcare", "Education", "Logistics & Supply Chain", "Real Estate", "Media & Entertainment", "Ecommerce & D2C", "SaaS Platforms", "Fintech", "Enterprise Software"];

/* What people notice, and the work behind it. Every point is already promised on another page of the site. */
export const BOTH_SIDES = [
  { feel: "Pages open quickly", inside: "Core Web Vitals are checked during development, then again before launch." },
  { feel: "People can find you", inside: "Clean page structure and technical SEO are part of the build." },
  { feel: "Everyone can use it", inside: "Accessibility is planned into the design and the code." },
  { feel: "Data stays private", inside: "Information is encrypted when it is stored and when it is sent." },
  { feel: "Updates feel safe", inside: "Changes follow a clear release process before they go live." },
  { feel: "Your team can take over", inside: "You get documentation, knowledge transfer and a planned handover." },
];
