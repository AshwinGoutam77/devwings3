/* All text for /home7 in one place. Sources: the team's page designs, launch plan, brand guide and confirmed facts. */

export const SERVICES = [
  {
    title: "Product Engineering",
    info: "Custom software, SaaS platforms, web and mobile applications, APIs and business systems that can grow with you.",
    description: "Build digital products that move your business forward.",
    rightGraphic: "/images/product-engineering-graphic.webp",
    href: "/product-engineering",
  },
  {
    title: "Websites & Digital Experience",
    info: "Business websites, online stores and landing pages designed around your users and business goals.",
    description: "Turn attention into action.",
    rightGraphic: "/images/digital-experience-graphic.webp",
    href: "/digital-experience",
  },
  {
    title: "SEO & Performance Growth",
    info: "SEO, AI search visibility, content, social media and paid campaigns that help the right people find you.",
    description: "Turn visibility into business growth.",
    rightGraphic: "/images/seo-growth-graphic.webp",
    href: "/seo-performance-growth",
  },
  {
    title: "AI & Workflow Automation",
    info: "AI assistants, agents and connected workflows that reduce manual work, with people in control of key steps.",
    description: "Make everyday work smarter.",
    rightGraphic: "/images/ai-automation-graphic.webp",
    href: "/ai-automation",
  },
];

/* Client work only. Add one proven result per project when the client approves it. */
export const PROJECTS = [
  {
    mainImage: "/case-study/bigbang-hero.webp",
    width: 725,
    height: 454,
    logoWidth: 193,
    logoImage: "/logos/big-bang.webp",
    category: "ERP & CRM Consulting",
    title: "A Clearer Website for Big Bang",
    description:
      "Visitors struggled to find the right service. We rebuilt the navigation, content structure, design and technical SEO on WordPress, so the path from first visit to enquiry is easier to follow.",
    linkSlug: "/case-studies/bigbang",
  },
  {
    mainImage: "/portfolio/wcg.webp",
    width: 440,
    height: 406,
    logoWidth: 100,
    logoImage: "/logos/wcg.webp",
    category: "Caregiving & Community",
    title: "A Connected Space for World Caregivers",
    description:
      "A digital platform that helps caregivers find useful resources, discover services and connect with their community.",
    linkSlug: "",
  },
  {
    mainImage: "/portfolio/pip-pip-yalah.webp",
    width: 440,
    height: 380,
    logoWidth: 150,
    logoImage: "/logos/pip-pip-yalah.webp",
    category: "Travel & Mobility",
    title: "Simpler Ride Booking for Pip Pip Yalah",
    description:
      "A carpooling platform in Morocco. We designed the journey so people can find a ride between cities and book it more easily.",
    linkSlug: "",
  },
];

export const AUDIENCES = [
  {
    title: "Startups & Founders",
    desc: "Test your idea, launch a first version and build on a foundation that is ready for growth.",
    img: "/images/startups-and-founders.webp",
    href: "/startups-founders",
  },
  {
    title: "Businesses & Brands",
    desc: "Improve your customer experience, connect your business systems and find new ways to grow.",
    img: "/images/businesses-and-brands.webp",
    href: "/businesses-brands",
  },
  {
    title: "Scale-Ups & Enterprise",
    desc: "Modernize existing platforms and add engineering capacity while your daily work continues.",
    img: "/images/growth-and-marketing-teams.webp",
    href: "/scale-ups-enterprise",
  },
  {
    title: "Agencies & Studios",
    desc: "Take on more projects with engineers who work behind your brand. You keep the client relationship.",
    img: "/images/agencies-and-partner-teams.webp",
    href: "/agencies-studios",
  },
].map((card) => ({ ...card, mobImage: card.img, link: "Explore Solution" }));

export const PROCESS = [
  {
    title: "Assessment",
    description: "3–5 business days. We study your goals, users and current systems. You receive the risks, opportunities and next steps.",
  },
  {
    title: "Blueprint",
    description: "1–2 weeks. We define the solution, scope and priorities. You receive a delivery plan and an estimate.",
  },
  {
    title: "Build",
    description: "Usually 6–20 weeks. We design, develop and test in stages. You see working progress throughout.",
  },
  {
    title: "Optimize & Grow",
    description: "Ongoing, as agreed. We maintain, improve and add features as your business changes.",
  },
];

export const WAYS = {
  featured: {
    label: "For agencies and studios",
    title: "White-Label Partnership",
    text: "We work behind your brand, following your communication channels and project workflows. Your agency keeps ownership of the client relationship.",
    link: "Discuss an Agency Partnership",
    href: "/contact",
    image: "/images/agencies-studios-approch.webp",
  },
  others: [
    {
      title: "Project-Based Delivery",
      text: "We take ownership of a defined product, platform or technical requirement, from planning through delivery.",
      link: "Get Your Estimate",
      href: "/estimate",
    },
    {
      title: "Dedicated Engineering Team",
      text: "Extra engineers or a full team structure, sized to your requirements, workload and engagement length. They work to your processes and technical standards.",
      link: "Talk to an Engineer",
      href: "/contact",
    },
  ],
};

export const PRICE_FACTORS = [
  "Size of the project and number of features",
  "Design needs and content",
  "Connections to your other systems",
  "What already exists and can be reused",
];

export const FAQS = [
  {
    question: "How much will my project cost?",
    answer:
      "Work starts from $60 per hour. The total depends on the scope, design, features and integrations. We review your needs first, then give you an estimate before the build begins.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Assessment takes 3–5 business days and the blueprint takes 1–2 weeks. The build usually takes 6–20 weeks, depending on size and complexity.",
  },
  {
    question: "Do I need a complete brief before I contact you?",
    answer:
      "No. A short description of your idea or problem is enough. We help you define the requirements and the right next step.",
  },
  {
    question: "Can you improve our existing website or software?",
    answer:
      "Yes. We first check how it is built and what limits it. Then we recommend targeted improvements, a step-by-step upgrade or a rebuild, based on what we find.",
  },
  {
    question: "Who owns the code, and can we have an NDA?",
    answer:
      "Ownership and intellectual property terms are written in the project agreement before development begins. Confidentiality or NDA terms can be agreed before you share sensitive information.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We can continue with maintenance, updates, performance improvements and new features. The support scope is agreed with you, based on what your platform needs.",
  },
];
