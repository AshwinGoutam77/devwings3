import type { Metadata } from "next";
import { Bot, Code2, FileText, Inbox, MessagesSquare, Plug, Sparkles, UserCheck } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CompareTable, Section, Timeline } from "@/app/components/sections";
import { ClipboardList, Hand, ScrollText, Send } from "lucide-react";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "AI Agents & Automation",
  kind: "ai",
  title: "AI Agents That Know",
  highlight: "When to Ask a Human.",
  description:
    "An agent can read the email, find the order and draft the reply. Whether it may send that reply is your decision. We build AI agents and business automation with clear limits, approvals and a record of every step.",
  cta: "Discuss an Automation",
  servicesTitle: "Work You Can <span class='highlight'>Hand Over.</span>",
  servicesText: "Good candidates are boring, frequent and easy to check. If a task makes your team sigh, put it on the list.",
  services: [
    { icon: Inbox, title: "Inbox & Request Sorting", text: "Messages are read, labelled and sent to the right person with a suggested reply.", points: ["Topic and urgency", "Draft replies", "Hand over to a person"] },
    { icon: FileText, title: "Reading Documents", text: "Names, dates and totals taken from invoices, forms and PDFs, ready for someone to confirm.", points: ["Field extraction", "Low-confidence flags", "Export to your system"] },
    { icon: MessagesSquare, title: "Answers From Your Own Files", text: "Staff ask a question and get an answer with a link to the document it came from.", points: ["Source links", "Access rules", "“I don't know” allowed"] },
    { icon: Plug, title: "Connected Tools", text: "A new order updates the stock sheet, the CRM and the invoice, with no AI needed at all.", points: ["CRM and email", "Sheets and accounting", "Error alerts"] },
    { icon: Bot, title: "AI Agents", text: "For jobs with several steps, where the next one depends on what was found in the last.", points: ["Limited tools", "Approval steps", "Activity log"] },
    { icon: Sparkles, title: "AI Inside Your Product", text: "Search, summaries or suggestions added to software that your customers already use.", points: ["API integration", "Cost limits", "Quality checks"] },
  ],
  strip: { title: "Not sure AI is the answer?", text: "Quite often a normal automation is cheaper and never makes things up. We check that first." },
  extraEndsWhite: true,
  extra: (
    <>
      <Section
        tone="soft"
        title="A Rule, an AI Step <span class='highlight'>or an Agent?</span>"
        text="We use the simplest one that does the job. It costs less to run, and it is easier to fix at nine on a Monday morning."
      >
        <div className="mx-auto max-w-5xl">
          <CompareTable
            caption="Automation, AI step and AI agent compared"
            head={["Type", "Example", "Choose it when"]}
            rows={[
              ["Plain automation", "When an invoice is paid, mark the order as paid and tell the warehouse.", "You can write the rule in one sentence."],
              ["Automation with an AI step", "Read an email, decide if it is a complaint, then follow a fixed path.", "One step needs judgement and the rest does not."],
              ["AI agent", "Look into a late order across three systems and prepare an answer.", "The path is different every time and a person can check the result."],
            ]}
          />
        </div>
      </Section>
      <Section
        title="What Happens Before <span class='highlight'>Anything Is Sent.</span>"
        text="A simple example, with a customer asking for a refund. The agent does the digging and your colleague makes the decision."
      >
        <Timeline
          items={[
            { icon: ClipboardList, label: "Agent", title: "Collects", text: "Reads the message, finds the order and checks it against your refund rules." },
            { icon: Send, label: "Agent", title: "Prepares", text: "Drafts the reply and suggests an amount. It has no permission to pay." },
            { icon: UserCheck, label: "Your team", title: "Decides", text: "Approves, edits or rejects, with the order and the rule side by side." },
            { icon: ScrollText, label: "System", title: "Records", text: "Saves what was suggested, who approved it and what was sent." },
          ]}
        />
        <p className="mx-auto mt-10 flex max-w-3xl items-start justify-center gap-3 text-center text-sm text-muted"><Hand className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />Money, contracts, deletions and messages to customers keep a human step until you decide otherwise. The limits live in the system and not only in the instructions given to the AI.</p>
      </Section>
    </>
  ),
  fitTitle: "Pick the <span class='highlight'>First Task Well.</span>",
  fitText: "The first automation decides whether your team trusts the second one.",
  fitLabels: ["A good first task", "A bad first task"],
  goodFit: [
    "It happens many times every week",
    "A person can check the result in seconds",
    "You have real examples of the right answer",
    "A mistake is annoying but can be fixed",
  ],
  otherFit: [
    "It happens twice a year",
    "The rules exist only in one person's head",
    "A wrong answer could harm someone or break a law",
    "The data is spread over paper and private phones",
  ],
  stepsTitle: "Start With One Task, <span class='highlight'>Then Decide.</span>",
  stepsText: "You see it work on your own old cases before it touches a new one.",
  steps: [
    { title: "Understand the Task", description: "We watch how it is done now, count how often and collect past examples." },
    { title: "Design the Limits", description: "What it may read, what it may change, and who approves." },
    { title: "Build & Test", description: "We run it on old cases and compare its answers with what your team did." },
    { title: "Monitor", description: "It starts with a person checking everything. You loosen that only when the record is good." },
  ],
  relatedTitle: "Related <span class='highlight'>Services</span>",
  related: [
    { icon: Bot, title: "AI & Automation", text: "The full picture of our AI and workflow services.", href: "/ai-automation", cta: "See AI & Automation" },
    { icon: Code2, title: "Custom Software", text: "When the process needs its own system first.", href: "/services/custom-software", cta: "See Custom Software" },
    { icon: MessagesSquare, title: "Our Process", text: "How we plan, review and hand over work.", href: "/process", cta: "See Our Process" },
  ],
  faqTitle: "Sensible Doubts <span class='highlight'>About AI</span>",
  faqText: "If you are a little sceptical, good. So are we.",
  faqs: [
    { question: "What is the difference between an AI agent and automation?", answer: "Automation follows the same path every time. An agent chooses its next step from what it finds. Agents can handle messier work, but they need tighter limits and more checking." },
    { question: "What if the AI gets it wrong?", answer: "It will, sometimes. So we plan for it: uncertain cases go to a person, risky actions need approval, and the log shows what happened. For work where no mistake is acceptable, we would not use AI alone." },
    { question: "Is our data used to train AI models?", answer: "That depends on the provider and the plan. We check the terms before connecting anything, send only the data a task needs and tell you where it goes. Private or self-hosted options are possible for some cases." },
    { question: "Do you use n8n, Zapier or custom code?", answer: "All are possible. Zapier is quick for simple links, n8n gives more control and can run on your own server, and custom code suits heavy or unusual work. We choose with your team, since they will live with it." },
    { question: "How much does it cost?", answer: "Building starts from $60 per hour. Running costs come on top: AI usage, tools and hosting. We estimate those from your real volume before you decide." },
    { question: "Will this replace our staff?", answer: "The projects we like best take away copying, sorting and searching, and leave people the parts that need a person. How you use the saved time is your decision." },
  ],
  closingTitle: "Which Task Would Your Team <span class='highlight'>Give Away First?</span>",
  closingText: "Tell us what it is, how often it happens and which tools are involved. We reply within 24 hours and will say so if you do not need AI.",
};

export const metadata: Metadata = pageMeta(
  "/services/ai-agents",
  "AI Agents & Business Automation Services | Devwings",
  "AI agents and workflow automation with human approval, clear limits and logs. Learn when a simple rule beats AI and how to choose the first task.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
