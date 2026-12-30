export const caseStudiesData = [
  {
    category: "Businesses",
    heading:
      "Creating a Next-Gen AI Directory Platform for  <span class='highlight'> RightFirms</span>",

    description:
      "Built a scalable, SEO-optimized platform connecting businesses with top AI tools and software providers for better digital decision-making.",
    ctaText: "View Case Study",
    ctaLink: "/work",
    tag: "SEO Growth",
    image: {
      src: "/images/desktop-1.webp",
      alt: "portfolio-image",
      title: "portfolio-image",
    },
  },
  {
    category: "NFC Cards",
    heading:
      "Building a Modern Digital  Identity Platform for <span class='highlight'> Popipro</span>",

    description:
      "Designed Popipro’s NFC business card website to deliver a sleek, responsive experience with smart contact sharing and CRM integrations.",
    ctaText: "View Case Study",
    ctaLink: "/work",
    tag: "SEO Growth",
    image: {
      src: "/images/desktop-2.webp",
      alt: "portfolio-image",
      title: "portfolio-image",
    },
  },
  {
    category: "Arts & Crafts",
    heading:
      "Transforming <span class='highlight'> Strokearts’</span>  Online Presence with SEO and Web Design",

    description:
      "Increased Strokearts’ organic traffic by 180%, ranked 80% of keywords in the Top 10, and achieved a 92% rise in qualified leads.",
    ctaText: "View Case Study",
    ctaLink: "/work",
    tag: "SEO Growth",
    image: {
      src: "/images/desktop-3.webp",
      alt: " strokearts portfolio image",
      title: "strokearts portfolio image",
    },
  },
  {
    category: "Arts & Crafts",
    heading:
      "Transforming <span class='highlight'> Strokearts’</span>  Online Presence with SEO and Web Design",

    description:
      "Increased Strokearts’ organic traffic by 180%, ranked 80% of keywords in the Top 10, and achieved a 92% rise in qualified leads.",
    ctaText: "View Case Study",
    ctaLink: "/work",
    tag: "SEO Growth",
    image: {
      src: "/images/desktop-4.webp",
      alt: " strokearts portfolio image",
      title: "strokearts portfolio image",
    },
  },
  
];

/** Filters on the blog page. Every post uses one of these names as its category. */
export const BLOG_CATEGORIES = [
  "Product & Engineering",
  "SEO & Digital Growth",
  "AI & Automation",
  "Business & Technology Strategy",
] as const;

export type BlogEntry = {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  /** Leave empty until the article page is ready. The card then shows "Coming soon". */
  slug: string;
  category: (typeof BLOG_CATEGORIES)[number];
  tags: string[];
};

/** Newest first. The first post that has its own page is shown as the featured article. */
export const blogPosts: BlogEntry[] = [
  {
    id: 3,
    date: "10 Oct 2025",
    title: "Local SEO for Service Businesses: What Actually Works",
    excerpt:
      "Understand how local search visibility, business listings, customer reviews and website optimisation help service businesses reach customers in their target locations.",
    image: "/images/seo-growth-graphic.webp",
    readTime: "4.5 min read",
    slug: "",
    category: "SEO & Digital Growth",
    tags: ["Local SEO", "Search"],
  },
  {
    id: 1,
    date: "20 Sept 2025",
    title: "Why Your Company Needs a Digital Marketing Firm",
    excerpt:
      "How strategic expertise, coordinated marketing channels, analytics and ongoing optimisation support sustainable business growth.",
    image: "/images/startups-founders-approch.webp",
    readTime: "5 min read",
    slug: "/insights/why-your-company-requirements-a-digital-marketing-firm",
    category: "Business & Technology Strategy",
    tags: ["Digital Marketing", "Growth", "Analytics", "Strategy"],
  },
  {
    id: 2,
    date: "25 Feb 2025",
    title: "AI-Powered Product Systems: Engineering for the Long Game",
    excerpt:
      "How thoughtful AI integration, scalable architecture and user-centred design help teams build reliable digital products that can evolve with their business.",
    image: "/images/scale-ups-enterprise-hero-image-light.webp",
    readTime: "6 min read",
    slug: "",
    category: "AI & Automation",
    tags: ["AI", "Architecture"],
  },
];
