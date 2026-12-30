import type { Metadata } from "next";
import { Bug, CalendarClock, Code2, FileKey, FileQuestion, FileSearch, KeyRound, LifeBuoy, ListOrdered, Rocket, ShieldAlert, Sparkles, UserX, Wrench } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CARD, CardGrid, CheckList, IconBox, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Project Recovery & Takeover",
  kind: "product",
  title: "Your Developer Is Gone.",
  highlight: "Your Project Isn't.",
  description:
    "We take over websites, apps and software that another team started. First we find out what you really have. Then you get a plain answer: fix it, finish it or start that part again.",
  cta: "Discuss a Project Recovery",
  servicesTitle: "What We Do in <span class='highlight'>a Takeover.</span>",
  servicesText: "Roughly in this order, because writing new code on day one is how a bad project gets worse.",
  services: [
    { icon: KeyRound, title: "Get Your Access Back", text: "Code, hosting, domain, app stores and email services, all moved into accounts your company controls.", points: ["Account list", "Password changes", "Ownership check"] },
    { icon: FileSearch, title: "Code Review", text: "We read the code, run it and write down what is sound, what is risky and what is missing.", points: ["Working setup", "Dependency check", "Written findings"] },
    { icon: ShieldAlert, title: "Stop the Bleeding", text: "Broken checkout, leaked keys, no backups. Urgent problems come before any new feature.", points: ["Critical fixes", "Backups", "Security patches"] },
    { icon: ListOrdered, title: "A Plan You Can Judge", text: "A list in order of importance, with an estimate for each item. You choose where to stop.", points: ["Fix, finish or rebuild", "Estimates", "Risks in plain words"] },
    { icon: Wrench, title: "Finish the Work", text: "We complete the features that matter for launch, and add tests around the ones that make money.", points: ["Open features", "Key tests", "Regular demos"] },
    { icon: FileKey, title: "Leave a Trail", text: "Setup notes, decisions and access lists, so you never depend on one person's memory again.", points: ["Setup guide", "Handover notes", "Access list"] },
  ],
  strip: { title: "Is something broken right now?", text: "Say so in the first line of your message and tell us who it affects. It helps us answer the right thing first." },
  extra: (
    <Section
      tone="soft"
      title="Does This <span class='highlight'>Sound Familiar?</span>"
      text="Stuck projects have a small number of causes. These are the usual ones, with the first thing we would look at."
    >
      <CardGrid
        items={[
          { icon: UserX, title: "The developer stopped replying", text: "We look at what you can still log in to. The domain and the code matter most." },
          { icon: CalendarClock, title: "It has been “almost done” for months", text: "We compare what works with what was promised, and count what is really left." },
          { icon: Bug, title: "Every fix breaks something else", text: "We look for the part that everything depends on. It usually has no tests." },
          { icon: Sparkles, title: "An AI tool built it and now it is stuck", text: "The demo runs but logins, payments or data rules do not hold. We check those first." },
          { icon: FileQuestion, title: "Nobody can explain how it works", text: "We get it running on a clean machine. That one step answers a surprising number of questions." },
        ]}
      />
      <div className={`mt-5 p-6 sm:p-7 ${CARD}`}>
        <div className="mb-5 flex items-center gap-4"><IconBox icon={KeyRound} /><h3 className="card-title mb-0!">Collect what you can. Gaps are fine.</h3></div>
        <CheckList cols={2} items={["Domain and DNS login", "Hosting or cloud account", "Code, as a repository or a zip file", "Admin login for the site or app", "App store and payment accounts", "The contract with the last team", "Designs, documents and old emails", "A list of what must work first"]} />
      </div>
    </Section>
  ),
  fitTitle: "Will We <span class='highlight'>Take It On?</span>",
  fitText: "Not always. We would rather say no after the review than say yes and become the second team that let you down.",
  fitLabels: ["We can usually help when", "We may say no when"],
  goodFit: [
    "You own the code, or have the right to it in writing",
    "Someone can tell us what the product must do",
    "You are ready to pause new features for a while",
    "The budget covers a review before any promises",
  ],
  otherFit: [
    "There is a legal dispute about who owns the work",
    "The people in charge disagree about what to build",
    "The launch date cannot move, whatever the review finds",
    "You want a fixed price before anyone has seen the code",
  ],
  stepsTitle: "Review First. <span class='highlight'>Promise Later.</span>",
  stepsText: "Nobody can give you an honest date for code they have not read.",
  steps: [
    { title: "Understand", description: "You tell us what happened and what hurts most. We can sign an NDA before you share anything." },
    { title: "Review the Code", description: "Access, code, servers and data. You keep the written findings, whoever does the work." },
    { title: "Define the Route", description: "Fix, finish or rebuild, with the reasons, the order and an estimate." },
    { title: "Build & Support", description: "Urgent repairs, then the remaining features, then normal upkeep." },
  ],
  relatedTitle: "After the <span class='highlight'>Rescue</span>",
  related: [
    { icon: LifeBuoy, title: "Maintenance & Support", text: "Keep the project healthy once it runs again.", href: "/services/maintenance-support", cta: "See Maintenance" },
    { icon: Code2, title: "Custom Software", text: "For the parts that are better rebuilt properly.", href: "/services/custom-software", cta: "See Custom Software" },
    { icon: Rocket, title: "MVP & SaaS Development", text: "Cut a stuck product down to a version you can launch.", href: "/services/mvp-development", cta: "See MVP Development" },
  ],
  faqTitle: "Asked by People <span class='highlight'>in the Same Place</span>",
  faqText: "You are not the first, and it is rarely as hopeless as it feels.",
  faqs: [
    { question: "Will you need to rebuild everything?", answer: "Often not. Many projects have a usable core and one or two bad areas. We suggest a rebuild only for the parts where repair would cost more, and we show you why." },
    { question: "What if the old developer has all the passwords?", answer: "Start with the domain and hosting, because the provider can usually verify you as the paying customer. If the accounts are in the developer's own name, you may need a formal request and sometimes legal advice. We help you list what is missing." },
    { question: "How much does a takeover cost?", answer: "Our rate starts from $60 per hour. We begin with a review of limited size, agreed in advance. The estimate for the rest comes after it, since any number given earlier would be a guess." },
    { question: "How quickly can you start?", answer: "We reply within 24 hours. The start depends on our current work and on how soon we get access, and we tell you the date before you commit." },
    { question: "Can you fix an app made with an AI builder?", answer: "Yes, if the code can be exported. We check logins, permissions, payments and data storage first, since those are the parts that cause real harm when they are wrong." },
    { question: "Our site is live and has customers. Is it safe to touch?", answer: "We work on a copy, take backups and release small changes that can be undone. Very old systems carry some risk, and we tell you about it before we begin." },
  ],
  closingTitle: "Tell Us What Happened. <span class='highlight'>We Won't Judge.</span>",
  closingText: "Two or three lines are enough: what was being built, what works today and what you have access to.",
};

export const metadata: Metadata = pageMeta(
  "/services/project-recovery",
  "Software Project Rescue & Takeover Services | Devwings",
  "Developer gone or project stuck? We recover access, review the code and tell you whether to fix, finish or rebuild. A clear plan comes before any promises.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
