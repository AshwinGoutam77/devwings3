/* All text for /home9. It is the same text as the main homepage. */

export const HERO = {
  topics: ["Product Engineering", "Digital Experience", "AI"],
  sub: "We understand the business behind the technology before deciding how to build it. From custom software and SaaS products to web, mobile, ecommerce and AI-powered systems, we bring the right thinking and engineering together.",
};

/* Two pictures per window: the second one slides in when the letters change width. */
export const HERO_PICTURES = {
  a: [
    { src: "/portfolio/portfolio-1.webp", alt: "Ride booking app on a phone" },
    { src: "/portfolio/portfolio-5.webp", alt: "Finance app on a phone" },
  ],
  b: [
    { src: "/portfolio/portfolio-4.webp", alt: "Meeting assistant app on a phone" },
    { src: "/portfolio/portfolio-2.webp", alt: "Business website on a laptop" },
  ],
  c: [{ src: "/portfolio/portfolio-3.webp", alt: "Transactions app on a phone" }],
  d: [{ src: "/portfolio/portfolio-6.webp", alt: "Product website on a tablet" }],
};

export const STATS = [
  { value: "200", label: "Digital Solutions Delivered", wide: 112 },
  { value: "80", label: "Client Partnerships", wide: 92 },
  { value: "18", label: "Years of Engineering Experience", wide: 100 },
  { value: "10", label: "Countries Served", wide: 84 },
];

export const LOGOS = [
  { src: "/logos/promotex.webp", alt: "Promotex", width: 174 },
  { src: "/logos/watec.webp", alt: "Watec", width: 140 },
  { src: "/logos/wcg.webp", alt: "World Caregivers", width: 100 },
  { src: "/logos/tefron.webp", alt: "Tefron", width: 298 },
  { src: "/logos/vetradent.webp", alt: "Vetradent", width: 238 },
  { src: "/logos/kpi.webp", alt: "KPI Mining Solutions", width: 163 },
  { src: "/logos/big-bang.webp", alt: "Big Bang", width: 193 },
];

export const SERVICES = [
  {
    title: "Product Engineering",
    info: "Custom software, SaaS platforms, web and mobile applications, APIs, system integrations and platform modernization.",
    img: "/images/section-3-1-Photoroom.png",
    width: 1672,
    height: 941,
    cutout: true,
    href: "/product-engineering",
  },
  {
    title: "Websites & Digital Experience",
    info: "High-performing websites, ecommerce platforms and digital experiences built around customers and conversions.",
    img: "/images/digital-experience-graphic.webp",
    width: 680,
    height: 606,
    href: "/digital-experience",
  },
  {
    title: "SEO & Performance Growth",
    info: "Technical SEO, content strategy and website optimization for stronger search visibility and organic growth.",
    img: "/images/seo-growth-graphic.webp",
    width: 680,
    height: 606,
    href: "/seo-performance-growth",
  },
  {
    title: "AI & Workflow Automation",
    info: "LLM integrations, AI agents and intelligent workflows that connect systems and automate complex tasks.",
    img: "/images/ai-automation-graphic.webp",
    width: 680,
    height: 606,
    href: "/ai-automation",
  },
];

export const POINTS = [
  {
    title: "Same Engineer From Assessment to Architecture",
    text: "The senior engineer who scopes your project stays with it through technical planning.",
  },
  {
    title: "Decisions Grounded in Business Needs",
    text: "Technology choices based on your goals, existing systems and where you're heading next.",
  },
  {
    title: "Direct Access to the People Who Build",
    text: "No account-manager layers. Talk directly to the engineers responsible for your product.",
  },
];

export const AUDIENCES = [
  {
    title: "Startups & Founders",
    desc: "Turn your idea into a market-ready product with the right technical foundation that won't need rebuilding.",
    img: "/images/startups-and-founders.webp",
    href: "/startups-founders",
  },
  {
    title: "Businesses & Brands",
    desc: "Modernize your platforms, improve customer experience and strengthen digital performance.",
    img: "/images/businesses-and-brands.webp",
    href: "/businesses-brands",
  },
  {
    title: "Scale-Ups & Enterprise",
    desc: "Scale your platform, architecture and engineering capacity without breaking what already works.",
    img: "/images/growth-and-marketing-teams.webp",
    href: "/scale-ups-enterprise",
  },
  {
    title: "Agencies & Studios",
    desc: "Extend your delivery capacity with experienced engineers who work as part of your team.",
    img: "/images/agencies-and-partner-teams.webp",
    href: "/agencies-studios",
  },
];

/* Projects without a title are placeholders from the homepage; their label stays hidden until the real name is added.
   AERO7 and Vibe Travel had each other's label on the homepage. They are correct here. */
export const PROJECTS = [
  { image: "/images/desktop-1.webp", title: "AERO7", category: "Industrial Product" },
  { image: "/images/mobile-1.webp", title: "ShipEase", category: "Logistics App", phone: true },
  { image: "/images/desktop-2.webp", title: "Vibe Travel", category: "Travel Platform" },
  { image: "/images/mobile-2.webp", title: "FitNest", category: "Health & Fitness App", phone: true },
  { image: "/images/desktop-3.webp", title: "RightFirms", category: "AI Directory Platform" },
  { image: "/images/mobile-3.webp", title: "NFC Cards", category: "Digital Business Cards", phone: true },
  { image: "/images/desktop-4.webp", title: "", category: "" },
  { image: "/images/mobile-4.webp", title: "", category: "", phone: true },
  { image: "/images/desktop-5.webp", title: "", category: "" },
  { image: "/images/mobile-5.webp", title: "", category: "", phone: true },
];

export const PROCESS = [
  { title: "Assessment", description: "Understand business goals, existing systems and technical constraints." },
  { title: "Blueprint", description: "Define architecture, integrations and technology choices." },
  { title: "Build", description: "Design, develop and integrate with visibility throughout delivery." },
  { title: "Optimize & Grow", description: "Improve performance and evolve your platform as needs change." },
];
