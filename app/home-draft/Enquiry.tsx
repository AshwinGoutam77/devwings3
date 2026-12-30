"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { useFormTrap } from "../components/FormTrap";
import { emailProblem } from "@/utils/formGuard";
import d from "./draft.module.css";

/* Same fields, rules and address as the form on the live homepage. */
const SERVICES = [
  ["Product Engineering", "Web Development"], ["Websites & Digital Experience"], ["Ecommerce Development"], ["SEO & Performance Growth"],
  ["AI & Workflow Automation"], ["Technology Consulting"], ["Ongoing Engineering Support"], ["Something Else"],
];
type Errors = Partial<Record<"name" | "email" | "serviceRequired" | "projectBrief", string>>;

export default function Enquiry({ title, intro, promises, page, service = "", children }: { title: string; intro: ReactNode; promises: string[]; page: string; service?: string; children?: ReactNode }) {
  const trap = useFormTrap();
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [message, setMessage] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Errors = {};
    if (v.name.trim().length < 2) next.name = "Name must be at least 2 characters.";
    const mail = emailProblem(v.email);
    if (mail) next.email = mail;
    if (!v.serviceRequired) next.serviceRequired = "Please select a service.";
    if (v.projectBrief.trim().length < 10) next.projectBrief = "Project brief must be at least 10 characters.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, page, ...trap.values() }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      form.reset();
      setMessage(data.message);
      setState("sent");
    } catch (err) {
      setMessage((err as Error).message || "Something went wrong. Please try again later.");
      setState("failed");
    }
  }
  const bad = (k: keyof Errors) => ({ "aria-required": true, "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `draft-${k}` : undefined });
  const note = (k: keyof Errors) => (errors[k] ? <span id={`draft-${k}`} className={d.error}>{errors[k]}</span> : null);

  return (
    <section className={`${d.sec} ${d.dark}`} id="enquiry">
      <div className={`${d.wrap} ${d.enquiry}`}>
        <div>
          <h2>{title}</h2>
          <p className={d.lead} style={{ marginTop: 28 }}>{intro}</p>
          <ul className={d.promises}>
            {promises.map((p) => <li key={p}><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m2.5 9.5 4.3 4.3L15.5 4.6" /></svg>{p}</li>)}
          </ul>
          <div className={d.aside}>{children}</div>
        </div>
        <div className={d.formBox}>
          <form onSubmit={send} noValidate className={d.form}>
            <h3>Tell Us About Your Project</h3>
            {trap.field}
            <label>Name *<input name="name" autoComplete="name" placeholder="Jane Smith" {...bad("name")} />{note("name")}</label>
            <label>Email *<input name="email" type="email" autoComplete="email" placeholder="jane@brand.com" {...bad("email")} />{note("email")}</label>
            <label>Company (optional)<input name="company" autoComplete="organization" placeholder="Acme Inc." /></label>
            <label>What do you need? *
              <select name="serviceRequired" defaultValue={service} {...bad("serviceRequired")}>
                <option value="" disabled>Select service…</option>
                {SERVICES.map(([label, value = label]) => <option key={label} value={value}>{label}</option>)}
              </select>{note("serviceRequired")}
            </label>
            <label className={d.wide}>What are you working on? *<textarea name="projectBrief" rows={4} placeholder="Write your message here…" {...bad("projectBrief")} />{note("projectBrief")}</label>
            <button type="submit" className={`${d.btn} ${d.wide}`} data-kind="main" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send Message"}</button>
            <p role="status" className={`${d.wide} ${state === "failed" ? d.error : ""}`} hidden={state !== "sent" && state !== "failed"}>{message}</p>
            <p className={`${d.wide} ${d.small}`}>Your information will only be used to respond to your enquiry. View our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
