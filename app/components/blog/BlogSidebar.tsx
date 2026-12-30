import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { blogPosts } from "@/data";
import { ActionButton } from "../ui/Button";
import { Tags } from "../sections";

const Box = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#e2e8df]">
    <h2 className="bg-ink px-5 py-3.5 text-lg! text-white!">{title}</h2>
    <div className="px-5 py-3">{children}</div>
  </section>
);

const MORE = [
  { name: "How to compare software development quotes", href: "/insights/how-to-compare-software-development-quotes" },
  { name: "Pricing guide", href: "/pricing" },
  { name: "Checklists", href: "/resources" },
  { name: "All insights", href: "/insights" },
];

/** More reading and topics beside an article. */
export default function BlogSidebar({ currentSlug }: { currentSlug: string }) {
  const tags = [...new Set(blogPosts.filter((p) => p.slug === currentSlug).flatMap((p) => p.tags))];
  return (
    <div className="space-y-6">
      <Box title="Read Next">
        <ul>
          {MORE.map((m) => (
            <li key={m.href} className="border-b border-gray-200 last:border-0">
              <Link href={m.href} className="group flex items-center justify-between gap-3 py-3 text-[15px] font-medium text-ink transition-colors hover:text-primary">
                {m.name}
                <ChevronRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Box>
      <Box title="Topics"><div className="py-1.5"><Tags items={tags} /></div></Box>
      <section className="rounded-2xl bg-hero p-6">
        <h2 className="text-xl!">Have an idea or a challenge in mind?</h2>
        <p className="card-description mb-5 mt-2">Tell us about it. We&apos;ll help you find the right next step.</p>
        <ActionButton slug="/contact" size="sm">Discuss a Project</ActionButton>
      </section>
    </div>
  );
}
