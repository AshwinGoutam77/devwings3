import type { Metadata } from "next";
import { BadgeCheck, CalendarX2, Car, ClipboardCheck, CreditCard, Hammer, Languages, Layers, LineChart, MapPinned, PhoneOff, QrCode, Search, Smartphone, UserRound } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/app/components/casestudy/CaseStudyPage";
import { pageMeta } from "@/utils/pageMeta";

/* TO CONFIRM BEFORE LAUNCH: these two figures are placeholders, not measured results.
   Replace them, then remove "robots" below and add the page to EXTRA in app/sitemap.ts. */
const METRICS = [
  { value: "3×", title: "Faster Ride Booking", note: "Compared with the previous booking steps" },
  { value: "+35%", title: "More Completed Bookings", note: "After the new web and app journey" },
];

export const metadata: Metadata = {
  ...pageMeta(
    "/work/pip-pip-yalah",
    "Pip Pip Yalah Case Study: Ride Booking Web and App | Devwings",
    "How Devwings planned and built Pip Pip Yalah, a ride-sharing platform for Morocco with one booking journey across the website, iPhone and Android.",
  ),
  robots: { index: false, follow: true },
};

const STUDY: CaseStudy = {
  eyebrow: "Case Study · Web and Mobile Platform · Morocco",
  title: ["Building One Ride Booking Platform for", "Web, iPhone and Android."],
  intro: "Pip Pip Yalah lets people in Morocco share the empty seats on a trip that is already being made. Devwings defined the structure of the product and built the website and both mobile apps, so a ride can be booked from any of them.",
  site: { url: "https://www.pippipyalah.ma/", label: "pippipyalah.ma" },
  stores: [
    { label: "Download for iPhone", url: "https://apps.apple.com/us/app/pip-pip-yalah-covoiturage/id1459525543" },
    { label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.pippipyalah" },
  ],
  desktop: { src: "/case-study/pippip.webp", alt: "Pip Pip Yalah homepage with the ride search form" },
  phone: { src: "/case-study/pippip-phone.webp", alt: "Pip Pip Yalah on a phone" },
  metrics: METRICS,
  overview: {
    title: "A Shared Ride, <span class='highlight'>From Search to Arrival</span>",
    text: [
      "Someone drives from Casablanca to Marrakech with empty seats. Someone else needs to get there the same day. The idea of carpooling is easy to understand.",
      "Saying yes is harder. The passenger is about to spend hours with a person they have never met. Devwings was brought in to turn the idea into a clear product that works for both sides, on the web and on phones.",
    ],
    objectives: [
      "Make it quick to find a ride between two cities.",
      "Help passengers and drivers trust each other.",
      "Let one person be a driver and a passenger.",
      "Offer the same booking on the website and in the apps.",
      "Give the business a structure it can keep building on.",
    ],
    snapshot: [
      ["Client", "Pip Pip Yalah"],
      ["Location", "Morocco"],
      ["Industry", "Travel & Mobility"],
      ["Engagement", "Product Structure, Website and Mobile Apps"],
      ["Services", "[Product Engineering](/product-engineering), [Mobile Apps](/services/mobile-apps), [Web Applications](/services/web-applications), [UI/UX Design](/services/ui-ux-design)"],
      ["Platforms", "Web, iOS and Android"],
    ],
  },
  opportunity: {
    title: "When a Simple Idea <span class='highlight'>Needs a Serious Product</span>",
    text: "Sharing a ride sounds simple until two strangers have to agree on a time, a price and a meeting point. The product had to remove doubt as carefully as it removed steps.",
    items: [
      { icon: UserRound, title: "Trust Between Strangers", text: "Passengers want to know who is driving. Drivers want to know that the passenger will turn up." },
      { icon: Search, title: "Finding the Right Ride", text: "City, date, time and number of seats all change the result, and most people are in a hurry." },
      { icon: Smartphone, title: "Three Places to Book", text: "A ride had to look the same and stay up to date on the website, on iPhone and on Android." },
      { icon: CreditCard, title: "Payment Habits", text: "Some people pay online and others prefer cash. The booking had to respect both." },
      { icon: CalendarX2, title: "Plans That Change", text: "A driver cancels or two people want the last seat. These moments decide whether people come back." },
    ],
  },
  solution: {
    title: "One Structure <span class='highlight'>Behind Every Screen</span>",
    text: "We began with the structure of the product: who the users are, what each of them can do and what happens at every step of a trip. The website and the apps were then built on that shared plan.",
    items: [
      { icon: Layers, title: "A Product Structure Defined First", text: "Roles, rides, seats, payments and messages were mapped before design, so each platform follows the same rules." },
      { icon: MapPinned, title: "A Search That Comes First", text: "Departure, arrival, date and passengers sit in one form at the top, with popular routes one tap away." },
      { icon: Car, title: "One Account, Two Roles", text: "The same person can book a seat today and offer one tomorrow, without opening a second account." },
      { icon: BadgeCheck, title: "Trust Built Into the Journey", text: "Identity checks, clear prices and hidden phone numbers give both sides a reason to say yes." },
      { icon: Smartphone, title: "Website and Apps Together", text: "Rides can be searched and booked on the web, on iPhone and on Android, whichever is closest to hand." },
    ],
    thinking: {
      title: "Design for the Moment Someone Decides to Say Yes.",
      text: "Every screen answers the question in the passenger’s mind at that moment: is there a ride, who is driving, is it safe, and what happens next?",
      steps: ["Search", "Choose", "Book", "Travel"],
    },
  },
  change: {
    text: "A connected booking experience that treats the website and the apps as one product.",
    before: "A carpooling idea that depended on people finding each other, agreeing by phone and hoping that nothing changed.",
    after: "One platform where people search, book and travel with clear rules, from the website or from either app.",
    items: [
      { title: "A Clearer First Step", text: "The search form is the first thing people see, because most of them arrive with a city in mind." },
      { title: "Two Sides, One Product", text: "Finding a ride and publishing one sit side by side, so it is easy to change roles." },
      { title: "Made for Phones", text: "Large fields and one clear button work with one hand, in the browser and in the apps." },
      { title: "A Protected Booking", text: "Payment, confirmation and the meeting point stay inside the platform from start to finish." },
    ],
    image: { src: "/portfolio/showcase/pip-pip-yalah.webp", alt: "Ride search screen between two other Pip Pip Yalah screens" },
  },
  process: {
    text: "Our Architecture-First Delivery Model guided the work from the first conversation to the release of the website and both apps.",
    steps: [
      "Listed what drivers and passengers need, and where shared rides usually go wrong.",
      "Defined the app structure, user roles, booking rules and the main screens.",
      "Built the website and the iOS and Android apps on one shared set of rules.",
      "Prepared the platform for new routes, features and regular app releases.",
    ],
  },
  processIcons: [ClipboardCheck, Layers, Hammer, LineChart],
  impact: {
    title: "A Platform Ready for <span class='highlight'>More Riders and Routes</span>",
    text: "Pip Pip Yalah now has one booking journey across three platforms, with the trust features that shared travel depends on.",
    items: [
      { icon: Search, title: "Booking From Anywhere", text: "People can find and book a seat on the website, on iPhone or on Android." },
      { icon: PhoneOff, title: "More Confidence on Both Sides", text: "Verified members and private phone numbers make the first ride with a stranger easier to accept." },
      { icon: QrCode, title: "Payment People Understand", text: "Online payment is released when the passenger’s code is scanned, and cash is still possible." },
      { icon: Languages, title: "Made for Its Market", text: "The platform is available in French, Arabic and English, and follows local travel habits." },
    ],
    closing: "The platform gives Pip Pip Yalah a structure that can grow with its community.",
  },
  related: [
    { name: "World Caregivers", field: "Care Services · Website", title: "A Clearer Way to Find and Book Care on World Caregivers", text: "A WordPress website where families find a caregiver and caregivers create a profile to get work.", image: "/portfolio/showcase/world-caregivers.webp", href: "/work/world-caregivers" },
    { name: "Big Bang", field: "Digital Transformation · Canada", title: "Turning Big Bang’s Website Into a Platform for Growth", text: "Strategic design, WordPress development, technical SEO and performance engineering.", image: "/portfolio/showcase/big-bang.webp", href: "/work/bigbang" },
  ],
  faqs: [
    { question: "What did Devwings build for Pip Pip Yalah?", answer: "Devwings defined the structure of the product and built the website, the iPhone app and the Android app." },
    { question: "Can people book on both the website and the app?", answer: "Yes. A ride can be searched and booked on the website or in either app." },
    { question: "How does the platform help strangers trust each other?", answer: "Members confirm their identity, phone numbers stay hidden until a seat is booked, and an online payment is released only when the passenger’s code is scanned in the car." },
    { question: "Can one account be used as a driver and a passenger?", answer: "Yes. The same person can offer seats one day and book a seat the next." },
    { question: "Could you build a booking platform for another service?", answer: "Yes. Rooms, lessons, equipment and appointments share many of the same questions about time, price and trust. We would start with your booking rules." },
  ],
  closing: {
    title: "Is Your Booking Harder <span class='highlight'>Than It Should Be?</span>",
    text: "Describe the steps your customer takes today, from the first search to the payment. We will help you plan a website and app that make them simpler.",
  },
};

export default function PipPipYalahCaseStudy() {
  return <CaseStudyPage c={STUDY} path="/work/pip-pip-yalah" name="Pip Pip Yalah" />;
}
