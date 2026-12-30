"use client";

import { useState } from "react";
import { ActionButton } from "../ui/Button";
import CareerApplicationForm from "./CareerApplicationForm";

/** Opens the application form. With a position it is chosen in the form, without one the short profile form opens. */
export default function ApplyButton({ position, children, className, variant }: { position?: string; children: React.ReactNode; className?: string; variant?: "primary" | "secondary" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ActionButton type="button" isArrow={false} variant={variant} className={className} onClick={() => setOpen(true)}>
        {children}
      </ActionButton>
      <CareerApplicationForm isOpen={open} onClose={() => setOpen(false)} selectedPosition={position} mode={position ? "standard" : "general"} />
    </>
  );
}
