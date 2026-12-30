import type { Metadata } from "next";
import { Bell, CloudCog, Code2, MonitorSmartphone, PenTool, RefreshCw, Rocket, Smartphone, Store } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CompareTable, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Mobile App Development",
  kind: "product",
  title: "Mobile Apps People Open",
  highlight: "a Second Time.",
  description:
    "We design and build iOS and Android apps, along with the backend that keeps them running. We also take care of the store submission, which catches many first-time app owners by surprise.",
  cta: "Discuss a Mobile App",
  servicesTitle: "Everything Around the App, <span class='highlight'>Not Only the Screens.</span>",
  servicesText: "What users see is perhaps half of the work. The rest is accounts, data, notifications and updates.",
  services: [
    { icon: Smartphone, title: "iOS & Android Apps", text: "One product on both platforms, tested on real phones and older models too.", points: ["Shared codebase where it fits", "Offline handling", "Tablet layouts"] },
    { icon: PenTool, title: "App Design", text: "Flows and screens for a thumb, a small display and a user who is in a hurry.", points: ["Clickable prototype", "Platform conventions", "Accessibility"] },
    { icon: CloudCog, title: "Backend & Admin Panel", text: "The server, database and admin screens your team needs to manage users and content.", points: ["APIs", "User management", "Content control"] },
    { icon: Bell, title: "Payments, Maps & Alerts", text: "The features people expect today, connected through services that already do them well.", points: ["Online payments", "Location", "Push notifications"] },
    { icon: Store, title: "Store Submission", text: "Listings, screenshots, privacy forms and review feedback for the App Store and Google Play.", points: ["Store listings", "Privacy details", "Review replies"] },
    { icon: RefreshCw, title: "Updates After Launch", text: "New phones and system versions arrive every year. Someone has to keep the app working on them.", points: ["OS updates", "Crash fixes", "New features"] },
  ],
  strip: { title: "Only have an idea and a sketch?", text: "That is enough for a first talk. We will help you find the one thing the app must do well." },
  extra: (
    <Section
      tone="soft"
      title="Three Ways to <span class='highlight'>Reach a Phone.</span>"
      text="This choice decides much of your budget, so make it before anyone opens a design file."
    >
      <div className="mx-auto max-w-5xl">
        <CompareTable
          caption="Cross-platform, native and web app compared"
          head={["Approach", "Choose it for", "The trade-off"]}
          rows={[
            ["Cross-platform app", "Bookings, shopping, accounts, content and most business apps on both stores.", "Very new phone features can take longer to support."],
            ["Native iOS and Android", "Heavy graphics, deep use of the camera, sensors or Bluetooth.", "Two codebases to build and look after."],
            ["Web app on the phone", "Tools people use now and then, or a first test of an idea.", "No store listing by default and weaker access to phone features."],
          ]}
        />
        <p className="mt-4 text-sm text-muted">For most business apps we would look at cross-platform first, and explain it if we think your case is different.</p>
      </div>
    </Section>
  ),
  work: {
    heading: "Made for <span class='highlight'>Small Screens.</span>",
    text: "Two client platforms where we worked on the web side, and one product of our own. All three are used on phones.",
    items: [
      { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Finding a Seat to the Next City", text: "Passengers search by city, date and number of seats. Drivers publish a trip they were already making. Both roles live in one account.", tags: ["Ride Search", "Booking", "Wallet"] },
      { name: "World Caregivers", category: "Caregiving", heading: "Two Clear Paths on a Phone", text: "Caregivers and employers each get their own short steps for joining, searching and starting a conversation.", tags: ["Profiles", "Search", "Messaging"] },
      { name: "Popipro", category: "Our Own Product", heading: "A Business Card You Share From Your Phone", text: "Our own digital business card product, made for the ten seconds in which two people exchange details.", tags: ["Product Design", "Mobile First"] },
    ],
  },
  fitTitle: "Do You <span class='highlight'>Need an App?</span>",
  fitText: "A phone holds dozens of apps and most of them are never opened. Be sure yours has a reason to stay.",
  fitLabels: ["An app is worth it when", "A good website is enough when"],
  goodFit: [
    "People will use it every week, not once a year",
    "It needs the camera, location, alerts or offline use",
    "Customers already ask you for one",
    "You have a plan for getting the first users",
  ],
  otherFit: [
    "Visitors mostly read or fill in one form",
    "The main goal is to be found on Google",
    "The app would show the same pages as your website",
    "There is no budget for yearly updates",
  ],
  stepsTitle: "From Sketch to <span class='highlight'>Both App Stores.</span>",
  stepsText: "You try the app on your own phone long before the public can.",
  steps: [
    { title: "Define the Core", description: "One main task, one type of user and the features that can wait." },
    { title: "Design for Thumbs", description: "A clickable prototype you can hand to five people and watch." },
    { title: "Build & Test", description: "Regular test versions on your phone, with the backend growing beside them." },
    { title: "Launch & Improve", description: "Store review, release, then fixes based on crashes and what people really do." },
  ],
  relatedTitle: "You May <span class='highlight'>Also Need</span>",
  related: [
    { icon: Rocket, title: "MVP & SaaS Development", text: "Test the idea with a smaller first version.", href: "/services/mvp-development", cta: "See MVP Development" },
    { icon: Code2, title: "Custom Software", text: "The system behind the app: rules, data and admin tools.", href: "/services/custom-software", cta: "See Custom Software" },
    { icon: MonitorSmartphone, title: "Website Development", text: "A fast site that works well on every phone.", href: "/services/websites", cta: "See Websites" },
  ],
  faqTitle: "What App Owners <span class='highlight'>Ask Us First</span>",
  faqText: "Costs, stores and life after the launch.",
  faqs: [
    { question: "How much does a mobile app cost?", answer: "We work from $60 per hour. A small app with a few screens needs far fewer hours than one with accounts, payments and an admin panel. Send us the main features and we will prepare an estimate you can compare." },
    { question: "Can you publish the app for us?", answer: "Yes. We prepare the listing and answer the reviewers. The developer accounts should be in your company's name, so the app stays yours. Apple charges a yearly fee for its account and Google charges once." },
    { question: "What if Apple rejects the app?", answer: "It happens, often for a missing privacy detail or a test login that does not work. We read the reason, fix it and send it again. No one can promise the date on which a store will approve an app." },
    { question: "Do we need separate apps for iPhone and Android?", answer: "Often one shared codebase can serve both. We suggest separate apps only when the product depends on features that need them." },
    { question: "Can you work on an app someone else built?", answer: "Yes, after we look at the code and accounts. Our project recovery page explains how that review works." },
    { question: "What does it cost to keep an app running?", answer: "Plan for hosting, store accounts, paid services such as maps or SMS, and time for updates. We list these costs with your estimate so that they do not surprise you later." },
  ],
  closingTitle: "What Should Your App Do <span class='highlight'>Better Than Anything Else?</span>",
  closingText: "Answer that in two lines and send it to us. We will reply within 24 hours with our first questions.",
};

export const metadata: Metadata = pageMeta(
  "/services/mobile-apps",
  "Mobile App Development for iOS & Android | Devwings",
  "iOS and Android app development with design, backend, store submission and updates. See when to choose cross-platform, native or a web app before you spend.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
