import type { Metadata } from "next";
import { ChartColumn, Code2, FileSpreadsheet, GitMerge, Plug, Rocket, ShieldUser, UserCog, Wrench } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CompareTable, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Custom Software Development",
  kind: "product",
  title: "Custom Software for the Work",
  highlight: "Spreadsheets Can't Hold.",
  description:
    "When a process lives in six files, two inboxes and one person's memory, off-the-shelf tools stop helping. We plan and build custom software around how your team really works, then stay to maintain it.",
  cta: "Discuss a Software Project",
  servicesTitle: "What We Build When <span class='highlight'>No Product Fits.</span>",
  servicesText: "Each one can stand alone, and two of them often belong together.",
  services: [
    { icon: UserCog, title: "Internal Tools", text: "Admin panels, approval screens and job trackers for the people who run your operations.", points: ["Role-based access", "Approval steps", "Activity history"] },
    { icon: ShieldUser, title: "Customer & Partner Portals", text: "One login where customers see orders, documents and requests without emailing your team.", points: ["Accounts and permissions", "File sharing", "Request tracking"] },
    { icon: FileSpreadsheet, title: "Spreadsheet Replacement", text: "We turn the file everyone is afraid to touch into a proper system, and move its data across.", points: ["Data clean-up", "Validation rules", "Import and export"] },
    { icon: Plug, title: "Integrations & APIs", text: "Connect your CRM, accounting, payment and shipping tools so nobody types the same order twice.", points: ["Custom APIs", "Two-way sync", "Failure alerts"] },
    { icon: ChartColumn, title: "Reporting Dashboards", text: "The numbers you ask for every Monday, taken from the source and already waiting.", points: ["Live data", "Filters by role", "Scheduled exports"] },
    { icon: GitMerge, title: "Modernising Old Systems", text: "Replace an ageing system one part at a time, so daily work carries on during the change.", points: ["Phased migration", "Old and new side by side", "Data checks"] },
  ],
  strip: { title: "Can't tell which one you need?", text: "Describe the task that wastes the most time. That is usually the right place to start." },
  extra: (
    <Section
      tone="soft"
      title="Buy It, Connect It <span class='highlight'>or Build It?</span>"
      text="Custom software is the most expensive of the three, so it should be the last one you consider. This is how we think it through with clients."
    >
      <div className="mx-auto max-w-5xl">
        <CompareTable
          caption="When to buy, connect or build software"
          head={["Option", "Makes sense when", "Watch out for"]}
          rows={[
            ["Buy a ready product", "Your process is common: payroll, email, basic CRM, accounting.", "Paying for many seats and features that nobody opens."],
            ["Connect what you have", "Each tool is fine alone, but people copy data between them.", "Connections fail quietly unless someone is alerted."],
            ["Build your own", "The process is how you compete, or no product handles your rules.", "It needs an owner on your side and a yearly maintenance budget."],
          ]}
        />
        <p className="mt-4 text-sm text-muted">Plenty of good projects mix all three: a bought CRM, a few connections and one custom screen for the part that is really yours.</p>
      </div>
    </Section>
  ),
  work: {
    heading: "Platforms With <span class='highlight'>Real Rules Inside.</span>",
    text: "Two client platforms with accounts, roles, search and payments behind the screens, and one product of our own.",
    items: [
      { name: "World Caregivers", category: "Two-Sided Platform", heading: "Caregivers and Employers in One System", text: "Caregivers build a profile. Employers search, filter, save and message them. Each side sees different screens, plans and permissions.", tags: ["Profiles", "Search Filters", "Messaging"] },
      { name: "Pip Pip Yalah", category: "Booking Platform", heading: "Shared Rides Between Moroccan Cities", text: "One account can offer a ride today and book a seat tomorrow, with identity checks and online or cash payment along the way.", tags: ["Booking", "Wallet", "Two Roles"] },
      { name: "Popipro", category: "Our Own Product", heading: "A Digital Business Card We Run Ourselves", text: "Popipro is a Devwings product. We live with our own decisions there, which keeps us honest about yours.", tags: ["Product Design", "Web Platform"] },
    ],
  },
  fitTitle: "Should You <span class='highlight'>Build at All?</span>",
  fitText: "Sometimes the right answer is a $30 subscription. It is cheaper to hear that before a project than after one.",
  fitLabels: ["Build it when", "Hold off when"],
  goodFit: [
    "You have tried two or three products and bent your process to fit each of them",
    "A mistake in the current process costs you money or a customer",
    "You know who will use the system every day and can put them in the room",
    "The rules of the job are clear, even if they are messy",
  ],
  otherFit: [
    "The process itself changes every month",
    "A ready product covers most of what you need",
    "Nobody on your side has time to answer questions or test",
    "The budget covers the build but nothing after launch",
  ],
  stepsTitle: "How a Project <span class='highlight'>Actually Runs.</span>",
  stepsText: "You see working software early, while changing your mind is still cheap.",
  steps: [
    { title: "Understand the Job", description: "We watch the current process and talk to the people who do it. The exceptions matter more than the diagram." },
    { title: "Define Version One", description: "Together we choose the smallest version that replaces real work, and write down what stays out." },
    { title: "Build in Slices", description: "Each slice is something you can click and test with your own data." },
    { title: "Launch & Support", description: "We move the data, run old and new side by side where needed, and train your team." },
  ],
  relatedTitle: "Close to <span class='highlight'>This Work</span>",
  related: [
    { icon: Rocket, title: "MVP & SaaS Development", text: "You want to sell the software to others, not only use it.", href: "/services/mvp-development", cta: "See MVP Development" },
    { icon: Wrench, title: "Project Recovery", text: "The software exists, but the team that built it is gone.", href: "/services/project-recovery", cta: "See Project Recovery" },
    { icon: Code2, title: "Product Engineering", text: "Our wider engineering service, from web apps to integrations.", href: "/product-engineering", cta: "See Product Engineering" },
  ],
  faqTitle: "Fair Questions Before <span class='highlight'>You Spend Anything</span>",
  faqText: "Ownership, cost and what happens when plans change.",
  faqs: [
    { question: "How much does custom software cost?", answer: "Our work starts from $60 per hour, so the budget follows the number of hours. Roles, integrations and old data add the most time. After we understand the scope we give you a written estimate, and you decide before any building starts." },
    { question: "How long does it take?", answer: "Discovery and planning often take one to three weeks. Many product builds then run between six and sixteen weeks. A large system with several integrations can take longer, and we would rather split it into releases than hide it for months." },
    { question: "Who owns the source code?", answer: "Once the work is paid in full, the deliverables made for your project are yours. Frameworks and methods we already had stay ours, and open-source parts keep their own licences. Ask us to write this clearly in the agreement." },
    { question: "What if we change our mind halfway?", answer: "People do, usually after they see the first working screen. We estimate the change, tell you what it moves, and you choose whether it goes in now or later." },
    { question: "Do we need a full specification first?", answer: "No. A page describing the problem, who has it and what they do today is enough to begin. Screenshots of the current spreadsheet help more than a long document." },
    { question: "Can our own developers take it over?", answer: "Yes, and we plan for it. You receive documentation and a handover, and your developers can join reviews while we build." },
  ],
  closingTitle: "Tell Us About the Spreadsheet <span class='highlight'>Everyone Complains About.</span>",
  closingText: "A short message is enough. We reply within 24 hours, and if a ready product would do the job we will say so.",
};

export const metadata: Metadata = pageMeta(
  "/services/custom-software",
  "Custom Software Development Company | Devwings",
  "Custom software built around how your team works: internal tools, customer portals, integrations and dashboards. From $60 per hour, with honest advice on when not to build.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
