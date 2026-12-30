export const EXPERTISE = [
  "Websites & Digital Experience",
  "Product Engineering",
  "SEO & Performance Growth",
] as const;
export type Expertise = (typeof EXPERTISE)[number];

export interface Project {
  name: string;
  image: string;
  alt: string;
  industry: string;
  type: string;
  expertise: Expertise[];
  /** Short text for the portfolio card */
  text: string;
  /** Heading and text for the case studies page */
  story: { title: string; text: string; focus: string[] };
  work: string[];
  site: string;
  caseStudy?: string;
}

/** Real client projects. Used by the Portfolio and Case Studies pages. */
export const PROJECTS: Project[] = [
  {
    name: "Big Bang",
    image: "/portfolio/showcase/big-bang.webp",
    alt: "Pages of the redesigned Big Bang website",
    industry: "Professional Services",
    type: "Website Redesign",
    expertise: ["Websites & Digital Experience", "SEO & Performance Growth"],
    text: "A redesigned WordPress website that presents the company's services more clearly, with an improved technical foundation for performance and search.",
    story: {
      title: "Turning Big Bang's Website Into a Platform for Growth",
      text: "Devwings brought together strategic design, WordPress development, technical SEO and performance engineering to build a faster, clearer and more adaptable digital experience.",
      focus: ["Service Discoverability", "Website Performance", "Conversion Journey"],
    },
    work: ["WordPress Development", "UX/UI Design", "Technical SEO"],
    site: "https://bigbang360.com/",
    caseStudy: "/case-studies/bigbang",
  },
  {
    name: "Pip Pip Yalah",
    image: "/portfolio/showcase/pip-pip-yalah.webp",
    alt: "Pip Pip Yalah ride sharing screens on phones",
    industry: "Travel & Mobility",
    type: "Travel Booking Platform",
    expertise: ["Websites & Digital Experience", "Product Engineering"],
    text: "A digital travel platform designed to simplify ride discovery, booking and the overall customer journey.",
    story: {
      title: "Simplifying the Digital Travel Booking Experience for Pip Pip Yalah",
      text: "A customer-focused travel platform that brings together intuitive navigation and advanced booking functionality to simplify the journey from discovering travel options to making a booking.",
      focus: ["Booking Experience", "Customer Journey", "Platform Usability"],
    },
    work: ["Web Development", "Booking Experience"],
    site: "https://pippipyalah.com/",
    caseStudy: "/case-studies/pip-pip-yalah",
  },
  {
    name: "World Caregivers",
    image: "/portfolio/showcase/world-caregivers.webp",
    alt: "World Caregivers website on phones",
    industry: "Caregiving & Community",
    type: "Digital Platform",
    expertise: ["Websites & Digital Experience"],
    text: "A digital platform designed to help caregivers access relevant resources, discover services and connect with their community.",
    story: {
      title: "Creating a More Connected Digital Space for World Caregivers",
      text: "A supportive digital experience designed to help caregivers discover relevant resources, access services and connect with their community more easily.",
      focus: ["Resource Accessibility", "Community Engagement", "User Experience"],
    },
    work: ["Website Development", "Digital Experience"],
    site: "https://www.worldcaregivers.com/",
    caseStudy: "/case-studies/world-caregivers",
  },
  {
    name: "KPI Digital",
    image: "/portfolio/showcase/kpi-digital.webp",
    alt: "KPI Digital website on phones",
    industry: "Technology & Data Analytics",
    type: "Business Website",
    expertise: ["Websites & Digital Experience"],
    text: "A WordPress-powered digital experience that communicates KPI Digital's AI and data analytics capabilities and helps visitors discover its solutions.",
    story: {
      title: "Building a Data-Driven Digital Experience for KPI Digital",
      text: "A WordPress-powered platform that communicates KPI Digital's AI and data analytics capabilities more clearly, helping potential customers discover its expertise and explore its solutions.",
      focus: ["Service Discoverability", "Digital Brand Experience", "Customer Engagement"],
    },
    work: ["WordPress Development", "Digital Experience"],
    site: "https://kpidigital.com/",
  },
  {
    name: "Metrotest",
    image: "/portfolio/showcase/metrotest.webp",
    alt: "Metrotest website on phones",
    industry: "Testing & Compliance",
    type: "Website Redesign",
    expertise: ["Websites & Digital Experience", "SEO & Performance Growth"],
    text: "A WordPress website designed to make test and tag services easier to discover, with clearer content, navigation and search optimisation.",
    story: {
      title: "Reimagining Metrotest's Digital Experience for Better Discoverability",
      text: "A redesigned WordPress website that improves how customers discover its test and tag services, navigate relevant information and engage with the business.",
      focus: ["Search Discoverability", "Website Performance", "Service Accessibility"],
    },
    work: ["WordPress Development", "Web Design", "SEO"],
    site: "https://metrotest.co.nz/",
  },
  {
    name: "Watec Cameras",
    image: "/portfolio/showcase/watec-cameras.webp",
    alt: "Watec Cameras website on a laptop and phone",
    industry: "Imaging & Security Technology",
    type: "Business Website",
    expertise: ["Websites & Digital Experience"],
    text: "A product-focused website presenting camera systems, imaging equipment and surveillance solutions for businesses and residential customers.",
    story: {
      title: "Presenting Specialist Imaging Products Clearly for Watec Cameras",
      text: "A product-focused website that presents camera systems, imaging equipment and surveillance solutions for businesses and residential customers.",
      focus: ["Product Presentation", "Product Discovery", "Website Usability"],
    },
    work: ["Website Development", "Product Presentation"],
    site: "https://wateccameras.com/",
  },
];
