"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import CareerApplicationForm from "../careers/CareerApplicationForm";

/** Opens the application form: for one role, or for a general application when no role is given */
export default function ApplyButton({ position, children }: { position?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn" onClick={() => setOpen(true)} aria-label={position && `Apply for ${position}`}><span>{children}</span><i className="dc" aria-hidden="true"><ArrowRight /></i></button>
      <CareerApplicationForm isOpen={open} onClose={() => setOpen(false)} selectedPosition={position ?? ""} mode={position ? "standard" : "general"} />
    </>
  );
}
