"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import {
  User,
  Mail,
  MessageCircle,
  CalendarClock,
  ShieldCheck,
  Building2,
  CheckCircle2,
  XCircle,
  Loader2,
  X,
  Speech,
} from "lucide-react";
import { ActionButton } from "../components/ui/Button"; 
import { CustomSelect } from "../components/custom-select";
import { Title } from "./motion";
import s from "./home9.module.css";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  serviceRequired: z.string().min(1, "Please select a service."),
  projectBrief: z

    .string()
    .trim()
    .min(10, "Project brief must be at least 10 characters."),
});

const SERVICE_OPTIONS = [
  { label: "Product Engineering", value: "Web Development" },
  { label: "Websites & Digital Experience", value: "Websites & Digital Experience" },
  { label: "Ecommerce Development", value: "Ecommerce Development" },
  { label: "SEO & Performance Growth", value: "SEO & Performance Growth" },
  { label: "AI & Workflow Automation", value: "AI & Workflow Automation" },
  { label: "Technology Consulting", value: "Technology Consulting" },
  { label: "Ongoing Engineering Support", value: "Ongoing Engineering Support" },
  { label: "Something Else", value: "Something Else" },
];

const TRUST_POINTS = [
  { icon: CalendarClock, text: "Replies within 24 hours" },
  { icon: ShieldCheck, text: "Free 30-min assessment, no commitment" },
  { icon: Speech, text: "Speak directly with a senior engineer" },
];

const inputBase =
  "w-full min-w-0 rounded-xl border border-transparent bg-white text-[15px] text-[#0f1f14] outline-0 transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#8b958e] focus:border-lime-bg focus:ring-2 focus:ring-lime-bg/60";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    serviceRequired: "",
    projectBrief: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);

  const [popup, setPopup] = useState<{
    isOpen: boolean;
    success: boolean;
    message: string;
  }>({
    isOpen: false,
    success: false,
    message: "",
  });


  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (fieldErrors[e.target.name]) {
      setFieldErrors({ ...fieldErrors, [e.target.name]: [] });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});

    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors = result.error.flatten().fieldErrors;
      setFieldErrors(formattedErrors as Record<string, string[]>);
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        page: "home",
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        throw new Error(data.message || "Something went wrong.");
      }

      setLoading(false);
      setPopup({
        isOpen: true,
        success: true,
        message:
          data.message ||
          "Your message has been sent successfully! We will get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        serviceRequired: "",
        projectBrief: "",
      });
    } catch (error) {
      setLoading(false);
      setPopup({
        isOpen: true,
        success: false,
        message:
          (error instanceof Error && error.message) || "Internal Server Error. Please try again later.",
      });
    }
  };

  return (
    <section className={`${s.section} ${s.stone}`}>
      <div className={`${s.wrap} ${s.contact}`}>
          <div>
            <p className={s.note}>Start a Conversation</p>
            <Title>Have a Challenge Worth Solving?</Title>
            <p className={s.lead}>
              Whether it&apos;s a new product, an existing platform or an opportunity to put AI to work, tell us what you&apos;re trying to achieve.
            </p>
            <ul className={s.promises}>
              {TRUST_POINTS.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <Icon aria-hidden="true" strokeWidth={1.8} />
                  {text}
                </li>
              ))}
            </ul>
            <a href="mailto:info@devwings.com" className={s.mail}>info@devwings.com</a>
          </div>

          <div className="relative w-full min-w-0">
            <div className={s.form}>
              <h3>Tell Us About Your Project</h3>
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-name"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Name <span className="text-[#ffb199]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.name && (
                      <span className="text-sm text-[#ffb199]">
                        {fieldErrors.name[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-email"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Email <span className="text-[#ffb199]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@brand.com"
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <span className="text-sm text-[#ffb199]">
                        {fieldErrors.email[0]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-company"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Company / Brand Name
                    </label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Inc."
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.company && (
                      <span className="text-sm text-[#ffb199]">
                        {fieldErrors.company[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-service"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Service Required <span className="text-[#ffb199]">*</span>
                    </label>
                    <CustomSelect
                      name="serviceRequired"
                      ariaLabel="Service Required"
                      value={formData.serviceRequired}
                      onValueChange={(value) => {
                        setFormData((prev) => ({
                          ...prev,
                          serviceRequired: value,
                        }));
                        if (fieldErrors.serviceRequired) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            serviceRequired: [],
                          }));
                        }
                      }}
                      placeholder="Select service..."
                      options={SERVICE_OPTIONS}
                      className="[&_button]:h-12 [&_button]:rounded-xl [&_button]:border-transparent [&_button]:bg-white"
                    />
                    {fieldErrors.serviceRequired && (
                      <span className="text-sm text-[#ffb199]">
                        {fieldErrors.serviceRequired[0]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label
                    htmlFor="ca-message"
                    className="font-display text-sm font-semibold text-white"
                  >
                    What are you working on? <span className="text-[#ffb199]">*</span>
                  </label>
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#7c8780]" />
                    <textarea
                      id="ca-message"
                      name="projectBrief"
                      value={formData.projectBrief}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className={`${inputBase} min-h-28 resize-none py-3 pl-10 pr-3.5`}
                    />
                  </div>
                  {fieldErrors.projectBrief && (
                    <span className="text-sm text-[#ffb199]">
                      {fieldErrors.projectBrief[0]}
                    </span>
                  )}
                </div>

                <ActionButton
                  disabled={loading}
                  className="  flex items-center justify-center gap-2 !py-4 text-lg"
                  isArrow={!loading}
                  type="submit"

                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </div>
                  ) : (
                    <span>Send Message</span>
                  )}
                </ActionButton>
              </form>
            </div>
          </div>
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {popup.isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 text-center text-[#0f1f14] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPopup({ ...popup, isOpen: false })}
                aria-label="Close message"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full">
                {popup.success ? (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f8d2] text-[#2e6f14]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                    <XCircle className="h-8 w-8" />
                  </div>
                )}
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#0f1f14]">
                {popup.success ? "Message Sent!" : "Something Went Wrong"}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                {popup.message}
              </p>

              <ActionButton
                type="button"
                isArrow={false}
                className="w-full"
                onClick={() => setPopup({ ...popup, isOpen: false })}
              >
                Close
              </ActionButton>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}