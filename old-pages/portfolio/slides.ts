/* Real client projects for the "Selected Work" sliders. The words change per page, the facts live here. */
const WORK = {
  "Big Bang": { image: "big-bang", alt: "Pages of the redesigned Big Bang website", href: "/case-studies/bigbang", cta: "Read Case Study" },
  RightFirms: { image: "rightfirms", alt: "RightFirms directory website on several screens", href: "/case-studies", cta: "View All Case Studies" },
  Popipro: { image: "popipro", alt: "Popipro digital business card website", href: "https://popipro.com", cta: "Visit Live Website" },
  "Pip Pip Yalah": { image: "pip-pip-yalah", alt: "Pip Pip Yalah ride sharing screens on phones", href: "/case-studies/pip-pip-yalah", cta: "Read Case Study" },
  "World Caregivers": { image: "world-caregivers", alt: "World Caregivers website on phones", href: "/case-studies/world-caregivers", cta: "Read Case Study" },
  Metrotest: { image: "metrotest", alt: "Metrotest website on several screens", href: "https://metrotest.co.nz/", cta: "Visit Live Website" },
  "Watec Cameras": { image: "watec-cameras", alt: "Watec Cameras website on a laptop and phone", href: "https://wateccameras.com/", cta: "Visit Live Website" },
  "KPI Digital": { image: "kpi-digital", alt: "KPI Digital website on phones", href: "https://kpidigital.com/", cta: "Visit Live Website" },
} as const;

export interface SlideText { name: keyof typeof WORK; category: string; heading: string; text: string; tags?: string[] }

export const workSlides = (items: SlideText[]) =>
  items.map(({ name, category, heading, text, tags }) => {
    const w = WORK[name];
    return {
      name,
      category,
      heading,
      description: text,
      tags,
      ctaText: w.cta,
      ctaLink: w.href,
      image: { src: `/portfolio/showcase/${w.image}.webp`, alt: w.alt },
    };
  });
