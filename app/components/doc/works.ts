import type { WorkItem } from "../sections";

/* Client projects. Names and pictures are used with the clients' permission (confirmed by the owner, 2026-12-26). */
const PICTURES: Record<string, { file: string; alt: string; href?: string; cta?: string }> = {
  "Big Bang": { file: "big-bang", alt: "Pages of the redesigned Big Bang website", href: "/work/bigbang", cta: "Read the case study" },
  "Pip Pip Yalah": { file: "pip-pip-yalah", alt: "Pip Pip Yalah ride sharing screens on phones", href: "/work/pip-pip-yalah", cta: "Read the case study" },
  "World Caregivers": { file: "world-caregivers", alt: "World Caregivers website on phones", href: "/work/world-caregivers", cta: "Read the case study" },
  Metrotest: { file: "metrotest", alt: "Metrotest website on several screens", href: "https://metrotest.co.nz/", cta: "Visit the live website" },
  "KPI Digital": { file: "kpi-digital", alt: "KPI Digital website on phones", href: "https://kpidigital.com/", cta: "Visit the live website" },
  Popipro: { file: "popipro", alt: "Popipro digital business card website", href: "https://popipro.com", cta: "Visit the live website" },
  Watec: { file: "watec-cameras", alt: "Watec Cameras website on a laptop and phone", href: "https://wateccameras.com/", cta: "Visit the live website" },
  Strokearts: { file: "", alt: "" },
  RightFirms: { file: "rightfirms", alt: "RightFirms directory website on several screens" },
};

const TEXTS: Record<string, [label: string, text: string]> = {
  "KPI Digital": ["Data and AI services", "A WordPress platform that presents AI and data analytics services clearly, and makes it easy to start a conversation."],
  "Pip Pip Yalah": ["Travel and ride sharing", "A travel site with booking features that make planning a trip between cities simple."],
  "World Caregivers": ["Care services", "A supportive place where caregivers and employers can find each other, resources and next steps."],
  Metrotest: ["Electrical safety, New Zealand", "A modern, search-friendly WordPress site for a test and tag provider, with courses and products online."],
  "Big Bang": ["Business technology", "A WordPress revamp with a modern interface, faster pages and better search foundations."],
};

export const work = (name: string, label = TEXTS[name]?.[0] ?? "", text = TEXTS[name]?.[1]): WorkItem => {
  const { file, alt, href, cta } = PICTURES[name];
  return { image: file && `/portfolio/showcase/${file}.webp`, alt, title: name, label, text, href, cta };
};

/** The same projects for the sliding carousel. */
export const slides = (items: { title: string; label?: string; text?: string }[]) =>
  items.map((i) => {
    const w = work(i.title, i.label, i.text);
    return { category: w.label, heading: w.title, description: w.text ?? "", ctaText: w.cta, ctaLink: w.href, image: { src: w.image, alt: w.alt } };
  });
