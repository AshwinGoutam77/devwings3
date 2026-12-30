import type { Metadata } from "next";
import { ArrowLeftRight, Boxes, Code2, CreditCard, LifeBuoy, PackageSearch, RefreshCw, Store, Truck } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CompareTable, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Ecommerce Development",
  kind: "digital",
  title: "Online Stores Built for the Order",
  highlight: "and What Follows It.",
  description:
    "A shopper sees the product page and the checkout. Your team sees stock counts, refunds, shipping labels and tax. We build ecommerce websites that work for both.",
  cta: "Discuss Ecommerce",
  servicesTitle: "Store Work, <span class='highlight'>Front to Back.</span>",
  servicesText: "New stores, difficult migrations and improvements to a store that already sells.",
  services: [
    { icon: Store, title: "New Store Build", text: "A store set up for your catalogue, with product pages that answer size, delivery and returns.", points: ["Theme design", "Product pages", "Policy pages"] },
    { icon: PackageSearch, title: "Search & Filters", text: "Shoppers who search usually know what they want. We help them reach it in a few taps.", points: ["Useful filters", "Product data", "Related items"] },
    { icon: CreditCard, title: "Checkout & Payments", text: "Fewer fields, clear costs and the payment methods your customers already use.", points: ["Payment gateways", "Guest checkout", "Order emails"] },
    { icon: Truck, title: "Stock, Shipping & Tax", text: "We connect the store with the tools that hold your stock and send your parcels.", points: ["Inventory sync", "Shipping rates", "Accounting links"] },
    { icon: ArrowLeftRight, title: "Platform Migration", text: "Products, customers and order history move to the new store, and old links keep working.", points: ["Data mapping", "Test imports", "Redirects"] },
    { icon: Boxes, title: "B2B & Special Rules", text: "Trade prices, minimum orders, quote requests and accounts with several buyers.", points: ["Price groups", "Quote requests", "Company accounts"] },
  ],
  strip: { title: "Selling already, but something leaks?", text: "Tell us where shoppers leave. We can fix one step and leave the rest of the store alone." },
  extra: (
    <Section
      tone="soft"
      title="Shopify, WooCommerce <span class='highlight'>or Headless?</span>"
      text="All three can run a serious store. They differ in who does the work behind it, and in what you pay every month."
    >
      <div className="mx-auto max-w-5xl">
        <CompareTable
          caption="Shopify, WooCommerce and headless commerce compared"
          head={["Platform", "Good for", "Think about"]}
          rows={[
            ["Shopify", "Teams who want to sell and not manage servers. Common needs are covered from the start.", "Monthly plan and app fees, and less freedom in the checkout on lower plans."],
            ["WooCommerce", "Stores joined to a content-rich WordPress site, or with unusual product rules.", "You are responsible for hosting, updates and plugin quality."],
            ["Headless commerce", "Brands that need a very custom front end or several sales channels.", "More to build and maintain. Rarely the right first store."],
          ]}
        />
        <p className="mt-4 text-sm text-muted">Before choosing, add up one year of plans, apps, payment fees and upkeep. The cheapest start is not always the cheapest year.</p>
      </div>
    </Section>
  ),
  work: {
    heading: "Selling Products <span class='highlight'>and Services Online.</span>",
    text: "Three projects where visitors compare, choose and take the next step.",
    items: [
      { name: "Watec Cameras", category: "Imaging & Security", heading: "A Specialist Catalogue, Sorted for Engineers", text: "The WooCommerce store groups miniature cameras by colour, black and white, and day and night, with lenses and accessories beside them.", tags: ["WooCommerce", "Product Catalogue"] },
      { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Booking and Paying for a Shared Ride", text: "Passengers compare rides by route, time and price per seat, then pay online or in cash.", tags: ["Booking", "Payments"] },
      { name: "World Caregivers", category: "Caregiving", heading: "Memberships for Two Kinds of User", text: "Employers and caregivers choose from separate paid plans, each with its own features and period.", tags: ["Memberships", "Online Payment"] },
    ],
  },
  fitTitle: "When a Store Project <span class='highlight'>Pays Off.</span>",
  fitText: "We like ecommerce because the numbers are honest. That also means the project has to make sense in numbers.",
  fitLabels: ["Good time to build or rebuild", "Wait a little when"],
  goodFit: [
    "Your team re-types orders into another system",
    "Phone shoppers leave at the checkout more often than others",
    "App and plugin fees grow faster than sales",
    "You need trade prices or rules your platform cannot handle",
  ],
  otherFit: [
    "You have not sold the product anywhere yet. Test on a marketplace first",
    "Product photos and descriptions are not ready",
    "Nobody is free to pack orders and answer customers",
    "The busiest season starts in a few weeks",
  ],
  stepsTitle: "Test Orders <span class='highlight'>Before Real Ones.</span>",
  stepsText: "We place, refund and cancel orders ourselves before a customer gets the chance.",
  steps: [
    { title: "Understand the Order", description: "We follow one order from the first click to the return, and note every manual step." },
    { title: "Plan the Platform", description: "Platform, apps, product data and a list of what must connect." },
    { title: "Build & Import", description: "Design, checkout and connections, with a test import of your real catalogue." },
    { title: "Launch & Improve", description: "A quiet launch window, close watching in the first days, then steady fixes." },
  ],
  relatedTitle: "Often Needed <span class='highlight'>With a Store</span>",
  related: [
    { icon: RefreshCw, title: "Website Redesign & Migration", text: "Move platforms and protect the search traffic you have.", href: "/services/website-redesign", cta: "See Redesign" },
    { icon: LifeBuoy, title: "Maintenance & Support", text: "Updates and fixes for a store that cannot be offline.", href: "/services/maintenance-support", cta: "See Maintenance" },
    { icon: Code2, title: "Custom Software", text: "For stock and pricing rules that no store app can handle.", href: "/services/custom-software", cta: "See Custom Software" },
  ],
  faqTitle: "Store Owners <span class='highlight'>Usually Ask</span>",
  faqText: "Platforms, moving house and what it costs to run.",
  faqs: [
    { question: "How much does an ecommerce website cost?", answer: "Our rate starts from $60 per hour. A standard theme with fifty products is a small project. Custom design, trade pricing, data migration and connected systems add hours. We estimate each part separately so you can decide what can wait." },
    { question: "Should we choose Shopify or WooCommerce?", answer: "If you want less technical upkeep, Shopify is often easier. If your store is part of a large WordPress site or has unusual rules, WooCommerce may fit better. We compare the yearly cost of both for your case." },
    { question: "Can you move our store without losing Google traffic?", answer: "We reduce the risk by keeping good page addresses where we can, redirecting the ones that change and checking Search Console after launch. Some movement in the first weeks is normal, and nobody can promise zero change." },
    { question: "Will customers need new passwords after a migration?", answer: "Sometimes. Many platforms do not allow passwords to be moved. When that is the case, we plan a clear email so customers know what to do." },
    { question: "Can you connect our stock or accounting system?", answer: "If it has an API or a reliable export, usually yes. We check the system before we put a number on it." },
    { question: "Can you improve our store without rebuilding it?", answer: "Yes. Checkout, product pages, speed and filters can all be improved on their own." },
  ],
  closingTitle: "Walk Us Through <span class='highlight'>One Order.</span>",
  closingText: "Tell us what happens from the click to the delivery, including the annoying parts. We will reply within 24 hours with ideas on where to start.",
};

export const metadata: Metadata = pageMeta(
  "/services/ecommerce",
  "Ecommerce Website Development: Shopify & WooCommerce | Devwings",
  "Ecommerce development for new stores, migrations and checkout fixes. Compare Shopify, WooCommerce and headless, and connect stock, shipping and payments.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
