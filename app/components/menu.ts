import {
  BookOpen, Bot, Boxes, Brain, Briefcase, Building2, Calculator, ChartColumn, Code2, Factory, Film, FolderKanban, Globe, GraduationCap,
  Handshake, HeartPulse, HelpCircle, History, Info, Layers, LayoutDashboard, LayoutGrid, LifeBuoy, ListChecks, Mail, Megaphone, MessageSquareQuote, MonitorSmartphone,
  MousePointerClick, Palette, PanelsTopLeft, PenTool, Plug, RefreshCw, Rocket, Route, Search, SearchCheck, Share2, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone,
  Store, TrendingUp, Truck, Users, Workflow, Wrench, type LucideIcon,
} from "lucide-react";

export interface MenuLink { title: string; href: string; text?: string; icon?: LucideIcon; image?: string; /** Takes the full width of its group */ wide?: boolean }
export interface MenuGroup {
  label: string;
  /** Page of the group itself */
  href?: string;
  icon?: LucideIcon;
  text?: string;
  links: MenuLink[];
  /** Columns the links use inside the group on a computer */
  cols?: 1 | 2 | 3;
}
export interface Menu {
  key: string;
  label: string;
  /** "rail": group names at the left, pages of the chosen group at the right. "columns": all groups side by side. */
  layout: "rail" | "columns";
  /** Tailwind grid classes for the "columns" layout */
  grid?: string;
  groups: MenuGroup[];
  /** Links in the thin bar at the bottom of the panel */
  strip: { label: string; href: string }[];
}

/* Parents and children follow the approved content document and the "Launch menus" sheet. */
export const menus: Menu[] = [
  {
    key: "services", label: "Services", layout: "rail",
    strip: [{ label: "View All Services", href: "/services" }],
    groups: [
      {
        label: "Product Engineering", href: "/product-engineering", icon: Code2, text: "Software with logins, logic and data behind it.",
        links: [
          { title: "Custom Software", href: "/services/custom-software", text: "Purpose-built systems around your business", icon: Boxes },
          { title: "SaaS Products", href: "/services/saas-development", text: "Products, billing, tenants and roadmaps", icon: Layers },
          { title: "MVP Development", href: "/services/mvp-development", text: "Validate an idea with the right first version", icon: Rocket },
          { title: "Web Applications", href: "/services/web-applications", text: "Dashboards, portals and internal tools", icon: LayoutDashboard },
          { title: "Mobile Apps", href: "/services/mobile-apps", text: "iOS and Android product experiences", icon: Smartphone },
          { title: "Project Recovery", href: "/services/project-recovery", text: "Take over and improve stalled projects", icon: LifeBuoy },
          { title: "Dedicated Teams", href: "/services/dedicated-teams", text: "Engineering capacity that works with your team", icon: Users },
        ],
      },
      {
        label: "Digital Experience Systems", href: "/digital-experience", icon: MonitorSmartphone, text: "What your customers see and use.",
        links: [
          { title: "Websites", href: "/services/websites", text: "Digital experiences built around business goals", icon: PanelsTopLeft },
          { title: "Redesign & Migration", href: "/services/website-redesign", text: "Rebuild without losing what works", icon: RefreshCw },
          { title: "Ecommerce", href: "/services/ecommerce", text: "Connected storefronts and buying experiences", icon: ShoppingCart },
          { title: "UI/UX Design", href: "/services/ui-ux-design", text: "Make complex experiences easier to use", icon: PenTool },
          { title: "Brand Identity", href: "/services/branding-design", text: "A consistent digital brand experience", icon: Palette },
          { title: "Maintenance & Support", href: "/services/maintenance-support", text: "Keep your digital experience performing", icon: Wrench },
        ],
      },
      {
        label: "Platforms", icon: LayoutGrid, text: "Website and store platforms we build on.",
        links: [
          { title: "WordPress", href: "/services/wordpress", text: "Flexible content-driven websites", icon: PanelsTopLeft },
          { title: "Shopify", href: "/services/shopify", text: "Ecommerce storefronts and commerce", icon: ShoppingBag },
          { title: "WooCommerce", href: "/services/woocommerce", text: "Flexible WordPress ecommerce", icon: ShoppingCart },
          { title: "Headless WordPress", href: "/services/headless-wordpress", text: "Decoupled content and frontend experiences", icon: Layers },
          { title: "Webflow", href: "/services/webflow", text: "Visual website experiences", icon: Workflow },
          { title: "Framer", href: "/services/framer", text: "Modern marketing websites", icon: PenTool },
          { title: "Strapi", href: "/services/strapi", text: "API-first content management", icon: Boxes },
          { title: "Sanity", href: "/services/sanity", text: "Structured content experiences", icon: LayoutGrid },
        ],
      },
      {
        label: "SEO & Performance Growth", href: "/seo-performance-growth", icon: TrendingUp, text: "Getting the right people to arrive.",
        links: [
          { title: "SEO & AI Search", href: "/services/seo-ai-search", text: "Visibility across search and AI discovery", icon: Search },
          { title: "Paid Advertising", href: "/services/paid-ads", text: "Reach the right buyers with measurable campaigns", icon: Megaphone },
          { title: "Social Media", href: "/services/social-media", text: "Build a consistent brand presence", icon: Share2 },
          { title: "Video & Content", href: "/services/video-content", text: "Content that answers real buyer questions", icon: Film },
          { title: "Conversion Optimization", href: "/services/conversion-optimization", text: "Improve the journey from visit to enquiry", icon: MousePointerClick },
        ],
      },
      {
        label: "AI & Automation Systems", href: "/ai-automation", icon: Bot, text: "Less manual work, better use of data.",
        links: [
          { title: "AI Agents", href: "/services/ai-agents", text: "Multi-step intelligent workflows", icon: Bot },
          { title: "Custom AI Applications", href: "/services/ai-development", text: "AI solutions built around business needs", icon: Brain },
          { title: "LLM & Knowledge Assistants", href: "/services/llm-rag-integration", text: "Answers grounded in your business knowledge", icon: BookOpen },
          { title: "Workflow Automation", href: "/services/business-automation", text: "Reduce repetitive work across systems", icon: Workflow },
        ],
      },
    ],
  },
  {
    key: "solutions", label: "Solutions", layout: "columns", grid: "grid-cols-1",
    strip: [{ label: "Explore Our Work", href: "/work" }],
    groups: [
      {
        label: "Start from the problem", cols: 3,
        links: [
          { title: "Business Portals", href: "/solutions/business-portals", text: "Customers, vendors and partners need self-service access.", icon: LayoutDashboard },
          { title: "System Integration", href: "/solutions/system-integration", text: "Your systems don’t communicate with each other.", icon: Plug },
          { title: "Legacy Modernization", href: "/solutions/legacy-modernization", text: "Your existing software is becoming difficult to maintain.", icon: History },
          { title: "Marketplaces", href: "/solutions/marketplace-development", text: "You need to connect multiple sellers and buyers.", icon: Store },
          { title: "Data Dashboards", href: "/solutions/data-dashboards", text: "Business information is scattered across systems.", icon: ChartColumn },
          { title: "All Solutions", href: "/solutions", text: "Explore how we solve business technology challenges.", icon: LayoutGrid },
        ],
      },
    ],
  },
  {
    key: "who-we-help", label: "Who We Help", layout: "columns", grid: "grid-cols-2",
    strip: [{ label: "Explore Industries", href: "/industries" }],
    groups: [
      {
        label: "By type of company",
        links: [
          { title: "Startups & Founders", href: "/startups-founders", text: "From idea to a market-ready product", icon: Rocket },
          { title: "Businesses & Brands", href: "/businesses-brands", text: "Modern platforms, better customer experience", icon: Building2 },
          { title: "Scale-ups & Enterprise", href: "/scale-ups-enterprise", text: "Grow without breaking what works", icon: Layers },
          { title: "Agencies & Studios", href: "/agencies-studios", text: "Engineers who work as part of your team", icon: Palette },
        ],
      },
      {
        label: "By industry", href: "/industries",
        links: [
          { title: "Healthcare & Care", href: "/industries/healthcare", text: "Privacy at every step", icon: HeartPulse },
          { title: "Education & Learning", href: "/industries/education", text: "Applicants, parents and faculty", icon: GraduationCap },
          { title: "Travel & Transport", href: "/industries/travel-transport", text: "Bookings, changes and delays", icon: Truck },
          { title: "Industrial & Manufacturing", href: "/industries/industrial", text: "Thousands of parts, technical buyers", icon: Factory },
        ],
      },
    ],
  },
  {
    key: "work", label: "Our Work", layout: "columns", grid: "grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]",
    strip: [{ label: "See all projects", href: "/work" }],
    groups: [
      {
        label: "Overview",
        links: [
          { title: "Our Work", href: "/work", text: "Projects across different fields", icon: FolderKanban },
          { title: "Testimonials", href: "/testimonials", text: "Our rules for client quotes", icon: MessageSquareQuote },
        ],
      },
      {
        label: "Case studies", cols: 3,
        links: [
          { title: "Big Bang", href: "/work/bigbang", text: "Business technology", icon: Briefcase, image: "/portfolio/showcase/big-bang.webp" },
          { title: "Pip Pip Yalah", href: "/work/pip-pip-yalah", text: "Travel and ride sharing", icon: Briefcase, image: "/portfolio/showcase/pip-pip-yalah.webp" },
          { title: "World Caregivers", href: "/work/world-caregivers", text: "Care services", icon: Briefcase, image: "/portfolio/showcase/world-caregivers.webp" },
        ],
      },
    ],
  },
  {
    key: "insights", label: "Insights", layout: "columns", grid: "grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]",
    strip: [{ label: "Explore Intelligence", href: "/intelligence" }],
    groups: [
      {
        label: "Learn",
        links: [
          { title: "Insights", href: "/insights", text: "Articles on buying and building", icon: BookOpen },
          { title: "Resources", href: "/resources", text: "Checklists you can use today", icon: ListChecks },
          { title: "FAQ", href: "/faq", text: "Short answers to common questions", icon: HelpCircle },
        ],
      },
      {
        label: "Devwings Intelligence", href: "/intelligence", cols: 2,
        links: [
          { title: "Digital Presence Intelligence", href: "/intelligence/digital-presence", text: "Can people find and understand you?", icon: Globe },
          { title: "AI Opportunity Intelligence", href: "/intelligence/ai-opportunity", text: "Which workflow is worth automating?", icon: Brain },
          { title: "Product Investment Intelligence", href: "/intelligence/product-investment", text: "What should you build first?", icon: Calculator },
          { title: "Ecommerce Growth Intelligence", href: "/intelligence/ecommerce-growth", text: "Where is your store losing money?", icon: ShoppingCart },
          { title: "Technical Due Diligence", href: "/intelligence/technical-due-diligence", text: "Before you buy, invest or commit", icon: SearchCheck },
          { title: "Digital Transformation", href: "/intelligence/digital-transformation", text: "What to modernize, and in what order", icon: Route },
        ],
      },
    ],
  },
  {
    key: "about", label: "About", layout: "columns", grid: "grid-cols-3",
    strip: [{ label: "See open roles", href: "/careers" }],
    groups: [
      {
        label: "Company",
        links: [
          { title: "About Devwings", href: "/about", text: "What we believe, what we turn down", icon: Info },
          { title: "Where We Work", href: "/where-we-work", text: "How we handle distance", icon: Globe },
          { title: "Careers", href: "/careers", text: "Join the team", icon: Users },
          { title: "Contact", href: "/contact", text: "A senior engineer replies", icon: Mail },
        ],
      },
      {
        label: "Working With Us",
        links: [
          { title: "Our Process", href: "/process", text: "How a normal project runs", icon: Workflow },
          { title: "Engagement Models", href: "/engagement-models", text: "Ways to structure the work", icon: Handshake },
          { title: "Trust & Security", href: "/trust-security", text: "Who holds what", icon: ShieldCheck },
        ],
      },
      {
        label: "Technology", cols: 2,
        links: [
          { title: "Our Engineering Approach", href: "/technology", icon: Code2, wide: true },
          { title: "Laravel", href: "/technology/laravel" },
          { title: "React", href: "/technology/react" },
          { title: "React Native", href: "/technology/react-native" },
          { title: "Next.js", href: "/technology/nextjs" },
          { title: "Node.js", href: "/technology/nodejs" },
          { title: "Python & AI", href: "/technology/python-ai" },
        ],
      },
    ],
  },
];
