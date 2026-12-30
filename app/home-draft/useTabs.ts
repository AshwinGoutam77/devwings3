"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";

/* Arrow-key movement adapted from useListFocus in Astryx (Meta Platforms, MIT licence, github.com/meta/astryx):
   one tab stop for the list, wrapping arrows that follow reading direction, Home and End, and shortcuts left alone. */
export function useTabs(count: number, orientation: "horizontal" | "vertical" = "vertical") {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = list.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const right = rtl ? "ArrowLeft" : "ArrowRight", left = rtl ? "ArrowRight" : "ArrowLeft";
    // a vertical list becomes a sideways strip on narrow screens, so it answers to both pairs of arrows
    const next = e.key === right || (orientation === "vertical" && e.key === "ArrowDown");
    const prev = e.key === left || (orientation === "vertical" && e.key === "ArrowUp");
    const items = [...el.querySelectorAll<HTMLElement>('[role="tab"]')];
    const at = items.findIndex((i) => i === document.activeElement);
    const go = next ? (at + 1) % count : prev ? (at - 1 + count) % count : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : -1;
    if (go < 0) return;
    e.preventDefault();
    setOn(go);
    items[go].focus();
  }, [count, orientation]);

  return {
    on,
    setOn,
    list: { ref: list, role: "tablist", "aria-orientation": orientation, onKeyDown } as const,
    tab: (k: number) => ({ role: "tab", type: "button", id: `${id}t${k}`, "aria-controls": `${id}p${k}`, "aria-selected": k === on, tabIndex: k === on ? 0 : -1, onClick: () => setOn(k) }) as const,
    panel: (k: number) => ({ role: "tabpanel", id: `${id}p${k}`, "aria-labelledby": `${id}t${k}`, hidden: k !== on }) as const,
  };
}
