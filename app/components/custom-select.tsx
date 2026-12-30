"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = {
    label: string;
    value: string;
};

type CustomSelectProps = {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    name?: string;
    required?: boolean;
    className?: string;
    /** Extra classes for the trigger button, e.g. a taller height to match nearby inputs */
    triggerClassName?: string;
    ariaLabel?: string;
    invalid?: boolean;
};

export function CustomSelect({
    options,
    value,
    defaultValue,
    onValueChange,
    placeholder = "Select an option",
    disabled = false,
    name,
    required,
    className = "",
    triggerClassName = "",
    ariaLabel,
    invalid = false,
}: CustomSelectProps) {
    const [open, setOpen] = useState(false);
    const [uncontrolledValue, setUncontrolledValue] = useState<string>(
        defaultValue ?? ""
    );
    const [activeIndex, setActiveIndex] = useState<number>(-1);
    const containerRef = useRef<HTMLDivElement>(null);

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : uncontrolledValue;
    const selectedOption = options.find((opt) => opt.value === currentValue);

    const handleSelect = (nextValue: string) => {
        if (!isControlled) {
            setUncontrolledValue(nextValue);
        }
        onValueChange?.(nextValue);
        setOpen(false);
    };

    useEffect(() => {
        if (!open) return;

        const handleOutsideClick = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                return;
            }
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) =>
                    prev < options.length - 1 ? prev + 1 : 0
                );
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                    prev > 0 ? prev - 1 : options.length - 1
                );
            } else if (e.key === "Enter" && activeIndex >= 0) {
                e.preventDefault();
                const chosen = options[activeIndex];
                if (chosen) handleSelect(chosen.value);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, activeIndex, options]);

    const toggleOpen = () => {
        if (disabled) return;
        const currentIdx = options.findIndex((o) => o.value === currentValue);
        setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
        setOpen((prev) => !prev);
    };

    return (
        <div
            ref={containerRef}
            className={`relative w-full min-w-0 ${className}`}
        >
            {name && (
                <input
                    type="hidden"
                    name={name}
                    value={currentValue}
                    required={required}
                />
            )}

            <button
                type="button"
                disabled={disabled}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={ariaLabel ?? placeholder}
                onClick={toggleOpen}
                className={`flex h-10 w-full min-w-0 items-center justify-between gap-2 rounded-[9px] border bg-white px-3.5 text-sm font-medium text-gray-800 outline-none transition-[border-color,box-shadow] duration-150 focus:border-primary focus:ring-[3px] focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 ${invalid ? "border-red-400" : "border-gray-300"} ${triggerClassName}`}
            >
                <span
                    className={`min-w-0 flex-1 truncate text-left ${
                        selectedOption ? "text-gray-800" : "text-gray-400"
                    }`}
                >
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <ChevronDown
                    size={16}
                    className={`shrink-0 text-primary transition-transform duration-150 ${
                        open ? "rotate-180" : ""
                    }`}
                />
            </button>

            {open && (
                <ul
                    role="listbox"
                    className="absolute left-0 top-[calc(100%+5px)] z-[99999] max-h-70 w-full overflow-y-auto rounded-md border border-gray-200 bg-white p-1 shadow-lg"
                >
                    {options.map((option, idx) => {
                        const isSelected = option.value === currentValue;
                        const isHighlighted = idx === activeIndex;

                        return (
                            <li
                                key={option.value}
                                role="option"
                                aria-selected={isSelected}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => handleSelect(option.value)}
                                className={`flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[4px] px-3 py-1.5 text-sm transition-colors duration-100 ${
                                    isHighlighted
                                        ? "bg-primary text-white"
                                        : isSelected
                                        ? "bg-primary/10 font-medium text-primary"
                                        : "text-gray-800 hover:bg-primary hover:text-white"
                                }`}
                            >
                                <span className="truncate">{option.label}</span>
                                {isSelected && (
                                    <Check size={15} className="shrink-0" />
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}