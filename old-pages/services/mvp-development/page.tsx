import type { Metadata } from "next";
import { Compass, CreditCard, Layers, LineChart, MousePointerClick, Rocket, Scissors, Smartphone, Wrench } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CARD, CheckList, CompareTable, IconBox, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "MVP & SaaS Development",
  kind: "product",
  title: "Build the Smallest Version",
  highlight: "Someone Will Pay For.",
  description:
    "Many first versions never launch because there is too much in them. We help founders choose the one thing to prove, build it properly and grow it into a SaaS product when customers ask for more.",
  cta: "Discuss Your Product Idea",
  servicesTitle: "From Idea to <span class='highlight'>First Customers.</span>",
  servicesText: "Join at the stage you have reached. A prototype you made yourself is a perfectly good place to begin.",
  services: [
    { icon: Scissors, title: "Scope Cutting", text: "We take your feature list and remove things until one clear promise is left.", points: ["Core user and task", "Not-yet list", "Risk check"] },
    { icon: MousePointerClick, title: "Clickable Prototype", text: "Screens you can show to customers and investors before paying for any code.", points: ["Main user flow", "Feedback rounds", "Ready for developers"] },
    { icon: Rocket, title: "MVP Build", text: "A real product with accounts, data and an admin view, small enough to finish.", points: ["Web or mobile", "Admin panel", "Error tracking"] },
    { icon: CreditCard, title: "SaaS Billing & Accounts", text: "Plans, trials, invoices, failed cards and team members, using payment services that already exist.", points: ["Subscriptions", "Roles and teams", "Failed payments"] },
    { icon: LineChart, title: "Product Analytics", text: "See where new users stop. It is often on a screen nobody was worried about.", points: ["Sign-up steps", "Key actions", "Simple dashboard"] },
    { icon: Layers, title: "Growing the Product", text: "New features, more users and the repairs that every young product needs after launch.", points: ["Release planning", "Performance", "Code clean-up"] },
  ],
  strip: { title: "Not a technical founder?", text: "You do not need to be. Bring the problem and the customer, and we will explain every technical choice in normal words." },
  extra: (
    <Section
      tone="soft"
      title="What Goes In, <span class='highlight'>What Can Wait.</span>"
      text="A typical first release for a SaaS product. Yours will differ, but the argument is always the same: would the first ten customers miss it?"
    >
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={Rocket} /><h3 className="card-title mb-0!">In version one</h3></div>
          <CheckList items={["The one task customers come for, done well", "Sign-up, login and password reset", "One plan and one way to pay", "A simple admin screen for you", "Backups, error alerts and basic security"]} />
        </div>
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={Scissors} /><h3 className="card-title mb-0!">On the not-yet list</h3></div>
          <CheckList items={["Five pricing plans", "Native apps for both stores, unless the idea needs them", "Dark mode, themes and custom dashboards", "Integrations that no customer has asked for", "AI features added for the pitch deck"]} />
        </div>
      </div>
      <h3 className="mb-6 mt-14 text-center text-2xl!">Three decisions that are hard to change later</h3>
      <div className="mx-auto max-w-5xl">
        <CompareTable
          caption="Early SaaS decisions"
          head={["Decision", "Our usual advice", "Why"]}
          rows={[
            ["How customer data is kept apart", "Decide it before the first table is made.", "Separating customers later means touching nearly everything."],
            ["Who can do what", "Start with two or three simple roles.", "Teams arrive sooner than you expect. Complex permissions can wait."],
            ["Billing", "Use a payment provider's subscription tools.", "Tax, retries and invoices take months to build and earn you nothing."],
          ]}
        />
      </div>
    </Section>
  ),
  work: {
    heading: "Products With <span class='highlight'>Users and Rules.</span>",
    text: "One product of our own and two platforms for clients.",
    items: [
      { name: "Popipro", category: "Our Own Product", heading: "We Have Been on the Founder's Side Too", text: "Popipro is our digital business card product. We choose its features, argue about them and live with the result.", tags: ["Product Design", "Development"] },
      { name: "World Caregivers", category: "Membership Platform", heading: "Paid Plans for Two Audiences", text: "Caregivers and employers join the same platform with separate plans, profiles and permissions.", tags: ["Memberships", "Roles", "Messaging"] },
      { name: "Pip Pip Yalah", category: "Marketplace", heading: "Drivers and Passengers in One Account", text: "A ride-sharing service in Morocco where the same person can sell a seat today and buy one tomorrow.", tags: ["Marketplace", "Booking", "Wallet"] },
    ],
  },
  fitTitle: "Ready to Build, <span class='highlight'>or Too Early?</span>",
  fitText: "Code is an expensive way to find out that nobody wants something. Test cheaper first if you can.",
  fitLabels: ["Time to build when", "Test it another way when"],
  goodFit: [
    "You have spoken to real buyers and heard the same problem again and again",
    "People already pay for a clumsy way to solve it",
    "You can describe the product in one sentence",
    "You have money for the build and for the months after it",
  ],
  otherFit: [
    "Only friends and family have seen the idea",
    "A form, a spreadsheet and some manual work could prove it",
    "The feature list is copied from a big competitor",
    "The whole budget is gone on launch day",
  ],
  stepsTitle: "Four Stages, <span class='highlight'>Each With an Exit.</span>",
  stepsText: "You can stop after any stage and keep what was made.",
  steps: [
    { title: "Define the Bet", description: "Who has the problem, what they do today and what would prove you right." },
    { title: "Prototype & Test", description: "A clickable version shown to possible customers. Changes cost very little here." },
    { title: "Build Version One", description: "Regular demos, a working product and a not-yet list that we protect." },
    { title: "Launch & Learn", description: "First users, honest numbers and a decision about what comes next." },
  ],
  relatedTitle: "Where Founders <span class='highlight'>Go Next</span>",
  related: [
    { icon: Compass, title: "Startups & Founders", text: "How we work with early teams.", href: "/startups-founders", cta: "See Startups" },
    { icon: Smartphone, title: "Mobile App Development", text: "When the product has to live on a phone.", href: "/services/mobile-apps", cta: "See Mobile Apps" },
    { icon: Wrench, title: "Project Recovery", text: "An AI-built or half-built product that got stuck.", href: "/services/project-recovery", cta: "See Project Recovery" },
  ],
  faqTitle: "Founders <span class='highlight'>Ask Us This</span>",
  faqText: "Money, time, ownership and AI builders.",
  faqs: [
    { question: "How much does an MVP cost?", answer: "We work from $60 per hour, and the scope decides the rest. The best way to lower the cost is to cut features, so that is where we begin. After scoping, you get an estimate for each part." },
    { question: "How long does an MVP take?", answer: "Many of our product builds run between six and sixteen weeks after planning. If a first version needs much longer, it probably contains a second version." },
    { question: "I built a demo with an AI tool. Can you use it?", answer: "Often, yes. It explains your idea better than any document. We check the code and tell you which parts can carry real customers and which were only good for the demo." },
    { question: "Will the code survive if we grow?", answer: "We build the hard-to-change parts, such as data and accounts, with care and keep the rest simple. You should expect to rewrite some things later. That is a normal sign of growth." },
    { question: "Do I own the product?", answer: "Yes, once the work is paid for, the code made for your product is yours. Keep the hosting, domain and payment accounts in your own name from the start." },
    { question: "Do you take equity instead of payment?", answer: "Our projects are paid by the hour or by agreed scope. If you have something else in mind, say so in your message and we will answer honestly." },
  ],
  closingTitle: "Your Idea <span class='highlight'>in One Sentence.</span>",
  closingText: "Who is it for, and what do they do today without it? Send us that. We reply within 24 hours, and we sign an NDA first if you prefer.",
};

export const metadata: Metadata = pageMeta(
  "/services/mvp-development",
  "MVP & SaaS Development for Founders | Devwings",
  "MVP and SaaS development that starts by cutting features. See what belongs in version one, what can wait and which early decisions are hard to change.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
