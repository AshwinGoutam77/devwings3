"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { menus, type Menu, type MenuGroup, type MenuLink } from "./menu";
import { ActionButton } from "./ui/Button";

interface HeaderProps {
  whiteBgHeader?: boolean;
}

/** How far (px) the user scrolls before the header shrinks into the pill */
const SHRINK_AFTER = 40;
/** Shared easing, so width, padding and colours move together */
const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
const PANEL_WIDTH = 1040;
const LABEL = "text-[13px] font-semibold text-primary";

const hasPath = (menu: Menu, path: string) => menu.groups.some((g) => g.href === path || g.links.some((l) => l.href === path));

/* ---------------------------- Links in the panel ---------------------------- */

/** Icon, name and one short line. Without an icon it becomes a plain text link, with a picture a small card. */
function PanelLink({ link, path }: { link: MenuLink; path: string }) {
  const active = path === link.href;
  const Icon = link.icon;
  const base = `group rounded-xl outline-none transition-colors duration-200 hover:bg-hover focus-visible:ring-2 focus-visible:ring-primary ${active ? "bg-hover" : ""}`;

  if (link.image) {
    return (
      <Link href={link.href} aria-current={active ? "page" : undefined} className={`block p-2 ${base}`}>
        <span className="block overflow-hidden rounded-lg">
          <Image src={link.image} alt="" width={240} height={150} className="h-[116px] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </span>
        <span className="mt-2.5 block px-1 text-sm font-semibold leading-snug text-black">{link.title}</span>
        <span className="block px-1 pb-1 text-xs leading-relaxed text-black/70">{link.text}</span>
      </Link>
    );
  }
  if (!Icon) {
    return (
      <Link href={link.href} aria-current={active ? "page" : undefined} className={`block px-2.5 py-2 text-sm font-medium text-black ${base}`}>
        {link.title}
      </Link>
    );
  }
  return (
    <Link href={link.href} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 p-2 ${base}`}>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-primary transition-colors duration-200 group-hover:bg-white ${active ? "bg-white" : "bg-primary/10"}`}>
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug text-black">{link.title}</span>
        {link.text && <span className="block text-xs leading-snug text-black/70">{link.text}</span>}
      </span>
    </Link>
  );
}

const GRID = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" } as const;

function LinkGrid({ group, path }: { group: MenuGroup; path: string }) {
  return (
    <ul className={`grid gap-x-2 gap-y-1 ${GRID[group.cols ?? 1]}`}>
      {group.links.map((l) => <li key={l.href} className={l.wide ? "col-span-full" : undefined}><PanelLink link={l} path={path} /></li>)}
    </ul>
  );
}

/** All groups next to each other. */
function ColumnsPanel({ menu, path }: { menu: Menu; path: string }) {
  return (
    <div className={`grid gap-7 p-5 ${menu.grid}`}>
      {menu.groups.map((g, i) => (
        <div key={g.label} className={i ? "border-l border-gray-100 pl-6" : ""}>
          <p className={`mb-2 px-2 ${LABEL}`}>{g.label}</p>
          <LinkGrid group={g} path={path} />
        </div>
      ))}
    </div>
  );
}

/** Group names at the left. Pointing at one (or reaching it with Tab) shows its pages at the right. */
function RailPanel({ menu, path }: { menu: Menu; path: string }) {
  const [open, setOpen] = useState(() => Math.max(0, menu.groups.findIndex((g) => g.href === path || g.links.some((l) => l.href === path))));
  const timer = useRef<number | undefined>(undefined);
  const group = menu.groups[open];
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // A short wait, so crossing another name on the way to the pages does not switch the group.
  const point = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(i), 90);
  };

  return (
    <div className="grid grid-cols-[308px_minmax(0,1fr)]">
      <ul className="space-y-1 rounded-tl-3xl bg-surface p-3.5" onMouseLeave={() => window.clearTimeout(timer.current)}>
        {menu.groups.map((g, i) => {
          const Icon = g.icon!;
          const on = i === open;
          const cls = `flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left text-sm font-semibold text-black outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary ${on ? "bg-white shadow-[0_4px_14px_-6px_rgba(16,36,26,0.25)]" : "hover:bg-white/70"}`;
          const inner = (
            <>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-200 ${on ? "bg-lime-bg text-deep" : "bg-primary/10 text-primary"}`}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="flex-1 whitespace-nowrap">{g.label}</span>
              <ArrowRight size={15} aria-hidden="true" className={`shrink-0 text-primary transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`} />
            </>
          );
          const events = { onMouseEnter: () => point(i), onFocus: () => setOpen(i), className: cls };
          return (
            <li key={g.label}>
              {g.href ? <Link href={g.href} aria-current={path === g.href ? "page" : undefined} {...events}>{inner}</Link> : <button type="button" aria-pressed={on} onClick={() => setOpen(i)} {...events}>{inner}</button>}
            </li>
          );
        })}
      </ul>
      <div className="min-h-[292px] p-5">
        <div className="mb-2.5 flex items-center justify-between gap-6 px-2">
          <p className="text-sm text-black/75">{group.text}</p>
          {group.href && (
            <Link href={group.href} className="group/o inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline">
              {group.label} overview <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover/o:translate-x-0.5" />
            </Link>
          )}
        </div>
        <motion.div key={group.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
          <LinkGrid group={{ ...group, cols: 2 }} path={path} />
        </motion.div>
      </div>
    </div>
  );
}

/** Thin bar under every panel. */
function Strip({ menu }: { menu: Menu }) {
  return (
    <div className="flex items-center justify-between gap-6 rounded-b-3xl border-t border-gray-100 bg-hero px-7 py-3 text-[13px] font-semibold text-black">
      <div className="flex gap-7">
        {menu.strip.map((l) => <Link key={l.href} href={l.href} className="transition-colors hover:text-primary hover:underline">{l.label}</Link>)}
      </div>
      <Link href="/contact" className="group inline-flex items-center gap-1.5 text-primary hover:underline">
        Discuss a project <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

/* ------------------------------- Phone and tablet ------------------------------- */

function Fold({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

const Arrow = ({ open, size = 18 }: { open: boolean; size?: number }) => (
  <ChevronDown size={size} aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
);

function PhoneMenu({ path, close }: { path: string; close: () => void }) {
  const [menuKey, setMenuKey] = useState<string | null>(null);
  const [groupKey, setGroupKey] = useState<string | null>(null);

  const row = (l: MenuLink) => {
    const active = path === l.href;
    return (
      <li key={l.href}>
        <Link href={l.href} onClick={close} aria-current={active ? "page" : undefined} className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-[15px] ${active ? "bg-hover font-semibold text-black" : "text-black hover:bg-hover"}`}>
          {l.title}
        </Link>
      </li>
    );
  };

  return (
    <ul className="divide-y divide-gray-100">
      {menus.map((menu) => {
        const open = menuKey === menu.key;
        const folded = menu.groups.length > 2;
        return (
          <li key={menu.key}>
            <button
              type="button" aria-expanded={open}
              onClick={() => { setMenuKey(open ? null : menu.key); setGroupKey(null); }}
              className={`flex min-h-14 w-full items-center justify-between text-left text-[17px] font-semibold ${open || hasPath(menu, path) ? "text-primary" : "text-black"}`}
            >
              {menu.label} <Arrow open={open} />
            </button>
            <Fold open={open}>
              <div className="space-y-1 pb-4">
                {menu.groups.map((g) => {
                  if (!folded) {
                    return (
                      <div key={g.label} className="rounded-2xl bg-surface p-2">
                        <p className={`px-3 pb-1 pt-1.5 ${LABEL}`}>{g.label}</p>
                        <ul>{g.links.map(row)}</ul>
                      </div>
                    );
                  }
                  const on = groupKey === g.label;
                  const Icon = g.icon;
                  return (
                    <div key={g.label} className="rounded-2xl bg-surface p-1.5">
                      <button type="button" aria-expanded={on} onClick={() => setGroupKey(on ? null : g.label)} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-2 text-left text-[15px] font-semibold text-black">
                        {Icon && (
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${on ? "bg-lime-bg text-deep" : "bg-primary/10 text-primary"}`}>
                            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                          </span>
                        )}
                        <span className="flex-1">{g.label}</span> <Arrow open={on} size={16} />
                      </button>
                      <Fold open={on}>
                        <ul className="pb-1 pt-1">
                          {g.href && row({ title: `${g.label} overview`, href: g.href })}
                          {g.links.map(row)}
                        </ul>
                      </Fold>
                    </div>
                  );
                })}
                {!menu.groups.some((g) => g.links.some((l) => l.href === menu.strip[0].href)) && (
                  <Link href={menu.strip[0].href} onClick={close} className="flex min-h-11 items-center gap-1.5 px-3 text-[15px] font-semibold text-primary">
                    {menu.strip[0].label} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </Fold>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------ Header ------------------------------------ */

const Header = ({ whiteBgHeader = false }: HeaderProps) => {
  const pathname = usePathname();
  const [isFixed, setIsFixed] = useState(false); // true = scrolled, pill mode
  const [portalReady, setPortalReady] = useState(false);
  useEffect(() => setPortalReady(true), []);

  // The header is always position:fixed, so a spacer keeps page content
  // where it was before (same height the header occupied at the top).
  const headerRef = useRef<HTMLElement | null>(null);
  const [spacerHeight, setSpacerHeight] = useState<number | null>(null);

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const [arrowLeft, setArrowLeft] = useState<number | null>(null);
  const active = menus.find((m) => m.key === activeKey);

  useEffect(() => {
    setActiveKey(null);
    setPhoneOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = phoneOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [phoneOpen]);

  // Escape closes whichever menu is open
  useEffect(() => {
    if (!activeKey && !phoneOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (activeKey) itemRefs.current[activeKey]?.querySelector("button")?.focus();
      setActiveKey(null);
      setPhoneOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeKey, phoneOpen]);

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > SHRINK_AFTER);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Measure the header's height while it is in its full-width (top) state
  useEffect(() => {
    const el = headerRef.current;
    if (!el || isFixed) return;
    const measure = () => setSpacerHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFixed, portalReady]);

  // Keep the small pointer of the panel under the open menu name
  useEffect(() => {
    if (!activeKey) return;
    const place = () => {
      const bar = barRef.current?.getBoundingClientRect();
      const item = itemRefs.current[activeKey]?.getBoundingClientRect();
      if (!bar || !item) return;
      const width = Math.min(PANEL_WIDTH, window.innerWidth - 32);
      const left = item.left + item.width / 2 - bar.left - (bar.width - width) / 2;
      setArrowLeft(Math.max(28, Math.min(width - 28, left)));
    };
    place();
    const settle = window.setTimeout(place, 520); // the bar animates its width
    window.addEventListener("resize", place);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("resize", place);
    };
  }, [activeKey, isFixed]);

  const dark = isFixed || whiteBgHeader;

  const headerEl = (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-[9999] w-full transition-[padding] ${EASE} ${
        isFixed
          ? "max-lg:bg-white/95 max-lg:shadow-[0_10px_30px_-12px_rgba(16,36,26,0.18)] max-lg:backdrop-blur-xl lg:py-3"
          : "lg:py-6"
      }`}
    >
      {/* Same width and side space as every section, so logo and button line up with the page content */}
      <div className="container mx-auto px-5 md:px-8 lg:px-0">
        <div
          ref={barRef}
          className="relative"
          onMouseLeave={() => setActiveKey(null)}
          onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setActiveKey(null); }}
        >
          <div
            className={`header-pill relative z-50 flex w-full items-center justify-between border transition-all ${EASE} ${
              isFixed
                ? "border-transparent py-2.5 lg:rounded-full lg:border-gray-100 lg:bg-white/95 lg:p-2 lg:pl-5 lg:shadow-[0_10px_30px_-12px_rgba(16,36,26,0.18)] lg:backdrop-blur-xl"
                : "rounded-none border-transparent bg-transparent py-3 shadow-none lg:py-2"
            }`}
          >
            <Link href="/">
              <img src="/images/devwings-logo.webp" height={50} width={150} alt="Devwings logo" title="Devwings" className="h-auto w-[118px] sm:w-[136px] xl:w-[150px]" />
            </Link>

            {/* Computer */}
            <nav aria-label="Main" className="hidden min-[1080px]:block">
              <ul className={`flex items-center gap-0.5 transition-colors duration-300 xl:gap-1 ${dark ? "text-black" : "text-white"}`}>
                {menus.map((menu) => {
                  const open = activeKey === menu.key;
                  return (
                    <li key={menu.key} ref={(el) => { itemRefs.current[menu.key] = el; }} onMouseEnter={() => setActiveKey(menu.key)}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={open ? "main-menu-panel" : undefined}
                        onClick={() => setActiveKey(menu.key)}
                        onKeyDown={(e) => {
                          if (e.key !== "ArrowDown") return;
                          e.preventDefault();
                          setActiveKey(menu.key);
                          window.setTimeout(() => document.querySelector<HTMLElement>("#main-menu-panel a, #main-menu-panel button")?.focus(), 60);
                        }}
                        className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium outline-none transition-colors duration-300 hover:bg-hover hover:text-black focus-visible:ring-2 focus-visible:ring-primary xl:px-3.5 xl:text-base ${
                          open || (!activeKey && hasPath(menu, pathname)) ? "bg-hover text-black" : ""
                        }`}
                      >
                        {menu.label}
                        <span className="hidden xl:block"><Arrow open={open} size={16} /></span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="hidden min-[1080px]:block">
              <ActionButton slug="/contact">Discuss a Project</ActionButton>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={phoneOpen}
              aria-controls="mobile-menu"
              onClick={() => setPhoneOpen(true)}
              className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg min-[1080px]:hidden ${dark ? "text-black" : "text-white"}`}
            >
              <MenuIcon />
            </button>
          </div>

          {/* One panel for all menus: it stays open and only its content changes */}
          <AnimatePresence>
            {active && (
              <div key="panel" className="absolute left-1/2 top-full z-50 hidden w-[min(1040px,calc(100vw-2rem))] -translate-x-1/2 pt-3 min-[1080px]:block">
                <motion.div
                  id="main-menu-panel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="relative rounded-3xl border border-gray-100 bg-white text-black shadow-[0_24px_60px_-15px_rgba(16,36,26,0.25)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ left: arrowLeft !== null ? `${arrowLeft}px` : "50%" }}
                    className={`pointer-events-none absolute -top-2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-tl-xs border-l border-t border-gray-100 transition-[left] duration-200 ease-out ${active.layout === "rail" ? "bg-surface" : "bg-white"}`}
                  />
                  {/* On a very low screen the panel scrolls inside itself */}
                  <motion.div key={active.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }} className="relative max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-3xl">
                    {active.layout === "rail" ? <RailPanel menu={active} path={pathname} /> : <ColumnsPanel menu={active} path={pathname} />}
                    <Strip menu={active} />
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );

  return (
    <div className="relative z-[90]">
      {/* Keeps page content in the same place, since the header is fixed */}
      <div aria-hidden="true" className="lg:!h-22" style={{ height: spacerHeight ?? undefined }} />

      {/* Portal to <body> so no section's stacking context can cover it */}
      {portalReady ? createPortal(headerEl, document.body) : headerEl}

      {/* Phone and tablet */}
      {portalReady && createPortal(
        <AnimatePresence>
          {phoneOpen && (
            <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[99999] flex justify-end min-[1080px]:hidden">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} onClick={() => setPhoneOpen(false)} className="fixed inset-0 bg-black/50" />
              <motion.div
                initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-dvh w-[min(400px,calc(100vw-2rem))] flex-col bg-white text-black shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-gray-100 py-3 pl-5 pr-3">
                  <Image src="/images/devwings-logo.webp" width={150} height={50} alt="Devwings" className="h-auto w-[118px] sm:w-[136px]" />
                  <button type="button" autoFocus aria-label="Close menu" onClick={() => setPhoneOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-lg text-black hover:bg-gray-100">
                    <X size={24} />
                  </button>
                </div>
                <nav aria-label="Main" className="flex-1 overflow-y-auto overscroll-contain px-5 py-2">
                  <PhoneMenu path={pathname} close={() => setPhoneOpen(false)} />
                </nav>
                <div className="border-t border-gray-100 p-4">
                  <ActionButton slug="/contact" onClick={() => setPhoneOpen(false)} className="w-full">Discuss a Project</ActionButton>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>, document.body)}
    </div>
  );
};

export default Header;
