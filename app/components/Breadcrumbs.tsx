"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./Container";

/** Names of the pages without a content file. All others bring their own trail. */
export const PAGE_NAMES: Record<string, string> = {
  "/careers": "Careers",
  "/privacy-policy": "Privacy Policy",
  "/sitemap": "Sitemap",
  "/terms-and-conditions": "Terms & Conditions",
  "/work": "Our Work",
  "/work/bigbang": "Big Bang",
  "/work/pip-pip-yalah": "Pip Pip Yalah",
  "/work/world-caregivers": "World Caregivers",
  "/insights": "Insights Hub",
  "/insights/why-your-company-requirements-a-digital-marketing-firm": "Why Your Company Needs a Digital Marketing Firm",
};

const SITE = "https://devwings.com";

export default function Breadcrumbs({ current, trail: given }: { /** Full trail of a content page, whose breadcrumb markup is already on the page */ trail?: [name: string, href: string][]; /** Name for pages that are not in PAGE_NAMES */ current?: string }) {
  const path = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  if (path === "/" || !(given ?? PAGE_NAMES[path] ?? current)) return null;

  const parent = path.lastIndexOf("/") > 0 ? path.slice(0, path.lastIndexOf("/")) : null;
  const trail = given?.map(([name, href]) => ({ name, href })) ?? [
    { name: "Home", href: "/" },
    ...(parent && PAGE_NAMES[parent] ? [{ name: PAGE_NAMES[parent], href: parent }] : []),
    { name: PAGE_NAMES[path] ?? current!, href: path },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE}${t.href}`,
    })),
  };

  return (
    <Container classes="relative z-10">
      {!given && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
      <nav aria-label="Breadcrumb" className="pt-3 lg:pt-4">
        <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          {trail.map((t, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={t.href} className="flex min-w-0 items-center gap-2.5">
                {i > 0 && <span aria-hidden="true" className="text-gray-400">/</span>}
                {last ? (
                  <span aria-current="page" className="font-semibold text-ink">{t.name}</span>
                ) : (
                  <Link href={t.href} className="text-muted underline-offset-4 transition-colors hover:text-primary hover:underline">
                    {t.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </Container>
  );
}
