import type { Metadata } from "next";
import { BadgeCheck, ClipboardCheck, Compass, FileSearch, Filter, Hammer, HeartHandshake, IdCard, Layers, LineChart, MonitorSmartphone, Palette, PenLine, Smartphone, Users } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/app/components/casestudy/CaseStudyPage";
import { pageMeta } from "@/utils/pageMeta";

/* TO CONFIRM BEFORE LAUNCH: these two figures are placeholders, not measured results.
   Replace them, then remove "robots" below and add the page to EXTRA in app/sitemap.ts. */
const METRICS = [
  { value: "2.5×", title: "Faster Page Loading", note: "Compared with the previous website" },
  { value: "+30%", title: "More Completed Caregiver Profiles", note: "After the new sign-up journey" },
];

export const metadata: Metadata = {
  ...pageMeta(
    "/work/world-caregivers",
    "World Caregivers Website Case Study | Devwings",
    "How Devwings gave World Caregivers a new WordPress website where families find and book a caregiver, and caregivers create a profile to get work.",
  ),
  robots: { index: false, follow: true },
};

const STUDY: CaseStudy = {
  eyebrow: "Case Study · WordPress Website · Care Services",
  title: ["Giving World Caregivers a Website That", "Brings Families and Carers Together."],
  intro: "A family is looking for someone to care for a parent or a child. A caregiver is looking for that family. Devwings designed and built a WordPress website with a new look, where families can find and book a caregiver, and caregivers can create a profile to get work.",
  site: { url: "https://www.worldcaregivers.com/", label: "worldcaregivers.com" },
  desktop: { src: "/case-study/wcg.webp", alt: "World Caregivers homepage with separate choices for caregivers and employers" },
  phone: { src: "/case-study/wcg-phone.webp", alt: "World Caregivers website on a phone" },
  metrics: METRICS,
  overview: {
    title: "A Warmer Website <span class='highlight'>With a Clear Purpose</span>",
    text: [
      "World Caregivers helps families find a person who can provide care, and helps caregivers find work.",
      "Its website needed a new look that matched the business and spoke clearly to both groups. Devwings was brought in to redesign the experience and build it on WordPress, so the team can manage the content itself.",
    ],
    objectives: [
      "Give the brand a look that fits care work.",
      "Show families and caregivers where to start.",
      "Make it simple to find and book a caregiver.",
      "Help caregivers create a complete profile.",
      "Let the team update pages without a developer.",
    ],
    snapshot: [
      ["Client", "World Caregivers"],
      ["Industry", "Care Services"],
      ["Engagement", "Website Redesign"],
      ["Services", "[Website Design & Development](/services/websites), [WordPress](/services/wordpress), [UI/UX Design](/services/ui-ux-design)"],
      ["Technology", "WordPress"],
    ],
  },
  opportunity: {
    title: "When Two Groups Need <span class='highlight'>Two Clear Paths</span>",
    text: "Families and caregivers visit the same website with very different questions. The challenge was to welcome both and let each one move forward without confusion.",
    items: [
      { icon: Users, title: "Two Different Visitors", text: "A family wants to find help. A caregiver wants to find work. One general message could not serve both." },
      { icon: Palette, title: "A Look Out of Step", text: "The design did not express the warmth and trust that people expect from a care business." },
      { icon: FileSearch, title: "Hard to Find the Next Step", text: "Visitors needed a clearer route from the homepage to a caregiver’s profile or to their own sign-up." },
      { icon: IdCard, title: "Profiles That Say Enough", text: "Families decide on details, so caregivers needed a simple way to present their experience." },
      { icon: Smartphone, title: "Visits From Phones", text: "Many people look for care or for work on a phone, between other things." },
    ],
  },
  solution: {
    title: "A New Look Built Around <span class='highlight'>Two Journeys</span>",
    text: "We treated the website as one place with two front doors. Each group has its own path, and both share the same calm design.",
    items: [
      { icon: Compass, title: "Two Clear Starting Points", text: "The homepage asks one simple question first: are you a caregiver or an employer? Each answer leads to its own steps." },
      { icon: Palette, title: "A Design That Fits Care Work", text: "Friendly photographs, soft colours and plain words give the website a warm and trustworthy feel." },
      { icon: Filter, title: "Search That Narrows the Choice", text: "Families can browse caregivers and filter the list, so they spend time only on people who fit." },
      { icon: PenLine, title: "Profiles That Are Easy to Create", text: "Caregivers add a photo, their experience and answers to set questions, one step at a time." },
      { icon: MonitorSmartphone, title: "A WordPress Site the Team Can Run", text: "Pages, questions and answers can be updated by the client’s own team, on a familiar system." },
    ],
    thinking: {
      title: "Start With the Two People, Not the Pages.",
      text: "Before designing a screen, we wrote down what a family and a caregiver each need to know. The structure, the words and the layout all follow those two lists.",
      steps: ["Find", "Trust", "Book"],
    },
  },
  change: {
    text: "A clearer and warmer website that helps families book care and helps caregivers get work.",
    before: "A website with a dated look, where families and caregivers shared the same pages and had to work out where to go.",
    after: "A new WordPress website with its own path for each group, a design that suits care work and simple steps to book or to join.",
    items: [
      { title: "A Clearer First Impression", text: "Two large choices at the top tell each visitor that the website is for them." },
      { title: "Easier to Find a Caregiver", text: "Families browse profiles, compare people and book the person who suits their situation." },
      { title: "Easier to Get Work", text: "Caregivers create a profile in short steps and can then be found by families." },
      { title: "Comfortable on Any Screen", text: "Short pages, large buttons and separate colours for each group work well on phones." },
    ],
    image: { src: "/portfolio/showcase/world-caregivers.webp", alt: "Caregiver steps, homepage and employer steps on phone screens" },
  },
  process: {
    text: "Our Architecture-First Delivery Model guided the project from the first conversation to the new website.",
    steps: [
      "Listened to the client and wrote down what families and caregivers each need.",
      "Planned the pages, the two journeys and the new design direction.",
      "Designed and built the website on WordPress, and tested it on phones and computers.",
      "Prepared the team to manage the content and plan the next improvements.",
    ],
  },
  processIcons: [ClipboardCheck, Layers, Hammer, LineChart],
  impact: {
    title: "A Website That <span class='highlight'>Works for Both Sides</span>",
    text: "World Caregivers now has a website that looks like the business it represents and gives each visitor a simple way forward.",
    items: [
      { icon: HeartHandshake, title: "A Simpler Way to Book Care", text: "Families can move from the homepage to a suitable caregiver in a few clear steps." },
      { icon: IdCard, title: "A Better Start for Caregivers", text: "A guided profile helps caregivers present themselves well and be found for work." },
      { icon: BadgeCheck, title: "A Brand People Can Trust", text: "Consistent design, real photographs and plain words support an important personal decision." },
      { icon: PenLine, title: "Content the Team Controls", text: "WordPress lets the client update pages and answers without waiting for a developer." },
    ],
    closing: "The new website gives World Caregivers a clear and caring place to bring people together.",
  },
  related: [
    { name: "Pip Pip Yalah", field: "Travel & Mobility · Web and Apps", title: "Building One Ride Booking Platform for Web, iPhone and Android", text: "A ride-sharing product with one booking journey across the website and both mobile apps.", image: "/portfolio/showcase/pip-pip-yalah.webp", href: "/work/pip-pip-yalah" },
    { name: "Big Bang", field: "Digital Transformation · Canada", title: "Turning Big Bang’s Website Into a Platform for Growth", text: "Strategic design, WordPress development, technical SEO and performance engineering.", image: "/portfolio/showcase/big-bang.webp", href: "/work/bigbang" },
  ],
  faqs: [
    { question: "What did Devwings deliver for World Caregivers?", answer: "Devwings designed and built a new WordPress website, with a look that matches the business and separate journeys for families and caregivers." },
    { question: "How do families use the website?", answer: "They look through caregiver profiles, narrow the list and book the person who fits their needs." },
    { question: "How do caregivers use the website?", answer: "They create a profile with their experience and answers to set questions, so that families can find them and offer them work." },
    { question: "Why was WordPress a good choice?", answer: "It gives the client’s team a familiar way to update pages, and leaves room to add new content later." },
    { question: "Can you build something similar for our service?", answer: "Yes, with your own rules, design and legal checks. Care work and hiring are regulated, so you will also need local legal advice." },
  ],
  closing: {
    title: "Bringing Two Groups <span class='highlight'>of People Together?</span>",
    text: "Tell us who they are and what stops them from finding each other today. We will help you plan a website that works for both.",
  },
};

export default function WorldCaregiversCaseStudy() {
  return <CaseStudyPage c={STUDY} path="/work/world-caregivers" name="World Caregivers" />;
}
