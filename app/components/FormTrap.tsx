"use client";

import { useCallback, useEffect, useRef } from "react";
import { TRAP_FIELD } from "@/utils/formGuard";

/** Hidden spam trap for a form: gives the field to render and the values to send with the form. */
export function useFormTrap() {
  const opened = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    opened.current = performance.now();
  }, []);
  const values = useCallback(
    () => ({ [TRAP_FIELD]: input.current?.value ?? "", openedMs: Math.round(performance.now() - opened.current) }),
    []
  );
  const field = (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={input} type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
  return { field, values };
}
