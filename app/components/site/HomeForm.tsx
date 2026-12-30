"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Building2, CircleCheck, CircleX, Layers, Mail, MessageCircle, Monitor, Sparkle, TrendingUp, User, X } from "lucide-react";
import { z } from "zod";
import { emailProblem } from "@/utils/formGuard";
import { useFormTrap } from "../FormTrap";
import { Area, Choices, Field } from "./fields";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().superRefine((v, ctx) => {
    const message = emailProblem(v);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
  serviceRequired: z.string().min(1, "Please select a service."),
  projectBrief: z.string().trim().min(10, "Project brief must be at least 10 characters."),
});

const SERVICES = [
  { label: "Product Engineering", value: "Web Development", icon: Layers },
  { label: "Digital Experience Systems", value: "Digital Experience Systems", icon: Monitor },
  { label: "SEO & Performance Growth", value: "SEO & Performance Growth", icon: TrendingUp },
  { label: "AI & Automation Systems", value: "AI & Automation Systems", icon: Sparkle },
];

const EMPTY = { name: "", email: "", company: "", serviceRequired: "", projectBrief: "" };
type Name = keyof typeof EMPTY;

export default function HomeForm({ title }: { title: string }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<string, string[]>>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({ success: true, message: "" });
  const popup = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const trap = useFormTrap();

  const bind = (name: Name) => ({
    name, value: values[name], error: errors[name]?.[0],
    onValue: (v: string) => { setValues((x) => ({ ...x, [name]: v })); setErrors((e) => ({ ...e, [name]: undefined })); },
  });
  const show = (success: boolean, message: string) => { setResult({ success, message }); popup.current?.showModal(); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const checked = schema.safeParse(values);
    if (!checked.success) {
      const found = checked.error.flatten().fieldErrors as Record<string, string[]>;
      setErrors(found);
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(EMPTY).find((k) => found[k])}"]`)?.focus();
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, page: "home", ...trap.values() }) });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Something went wrong.");
      }
      setValues(EMPTY);
      show(true, data.message || "Your message has been sent successfully! We will get back to you soon.");
    } catch (error) {
      show(false, (error instanceof Error && error.message) || "Internal Server Error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form ref={form} id="enquiry" onSubmit={submit} noValidate aria-labelledby="enquiry-title">
      {trap.field}
      <h3 className="f2" id="enquiry-title">{title}</h3>
      <Field {...bind("name")} label="Name" icon={User} required autoComplete="name" placeholder="Jane Smith" />
      <Field {...bind("email")} label="Email" icon={Mail} required type="email" autoComplete="email" placeholder="jane@brand.com" ok={!emailProblem(values.email)} />
      <Field {...bind("company")} label="Company / Brand" icon={Building2} wide autoComplete="organization" placeholder="Acme Inc." />
      <Choices {...bind("serviceRequired")} label="What do you need?" hint="Select service" required options={SERVICES} />
      <Area {...bind("projectBrief")} label="Tell us about your project" icon={MessageCircle} wide required rows={3} placeholder="Write your message here" ok={values.projectBrief.trim().length >= 10} />
      <div className="f2">
        <button className="btn" type="submit" disabled={loading}><span>{loading ? "Sending..." : "Send Message"}</span><i className="dc" aria-hidden="true"><ArrowRight /></i></button>
      </div>
      <dialog ref={popup} className="pop" aria-labelledby="home-form-result">
        <button type="button" className="pcl" onClick={() => popup.current?.close()} aria-label="Close"><X aria-hidden="true" /></button>
        {result.success ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
        <h3 id="home-form-result">{result.success ? "Message Sent!" : "Something Went Wrong"}</h3>
        <p>{result.message}</p>
        <button type="button" className="btn" onClick={() => popup.current?.close()}><span>Close</span></button>
      </dialog>
    </form>
  );
}
