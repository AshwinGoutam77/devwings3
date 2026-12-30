"use client";

import { useEffect, useState } from "react";

interface TOCItem {
    id: string;
    title: string;
}

interface TableOfContentsProps {
    items: TOCItem[];
}

export default function TableOfContents({
    items,
}: TableOfContentsProps) {
    const [activeId, setActiveId] = useState(items[0]?.id ?? "");

    useEffect(() => {
        const sections = items
            .map((item) => document.getElementById(item.id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-40% 0px -50% 0px",
            }
        );

        sections.forEach((section) => {
            if (section) observer.observe(section);
        });

        return () => {
            sections.forEach((section) => {
                if (section) observer.unobserve(section);
            });
        };
    }, [items]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <p className="font-display text-lg font-bold text-ink mb-4 pb-4 border-b border-gray-200">
                Table of Contents
            </p>

            <div className="">
                {items.map((item, index) => (
                    <button
                        type="button"
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`group cursor-pointer flex items-center gap-3 text-left transition-colors duration-200 py-3 px-2 rounded-lg w-full ${activeId === item.id
                            ? "text-primary font-semibold bg-primary/10"
                            : "text-body hover:bg-hover hover:text-ink"
                            }`}
                    >
                        <span className="min-w-[20px]">
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="leading-relaxed">
                            {item.title}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}