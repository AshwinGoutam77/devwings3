"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Upload, CheckCircle2, AlertCircle, Loader2, X, Briefcase, Sparkles } from "lucide-react";
import { z } from "zod";
import { CustomSelect } from "../custom-select";
import { ActionButton } from "../ui/Button";
import { useFormTrap } from "../FormTrap";
import { emailProblem, phoneProblem } from "@/utils/formGuard";
import { JOBS } from "../../careers/jobs";

export type ApplicationMode = "standard" | "general";

export interface CareerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPosition?: string;
  /** Pass "general" when the user's role isn't listed to hide role & extra fields */
  mode?: ApplicationMode;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "image/jpg",
];

const POSITION_OPTIONS = JOBS.map((job) => job.title);

const EXPERIENCE_OPTIONS = [
  { label: "Fresh Graduate / Entry", value: "Fresh Graduate / Entry" },
  { label: "1 - 3 Years", value: "1-3 Years" },
  { label: "3 - 5 Years", value: "3-5 Years" },
  { label: "5+ Years", value: "5+ Years" },
];

const baseSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required."),
  email: z.string().superRefine((value, ctx) => {
    const message = emailProblem(value);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
  phone: z.string().superRefine((value, ctx) => {
    const message = phoneProblem(value, true);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
});

const standardCareerSchema = baseSchema.extend({
  position: z.string().trim().min(1, "Position is required."),
  experience: z.string().trim().min(1, "Years of experience is required."),
  portfolioUrl: z.string().trim().url("Please enter a valid URL."),
  coverLetter: z.string().trim().min(1, "Cover letter is required."),
});

const generalCareerSchema = baseSchema.extend({
  position: z.string().optional(),
  experience: z.string().optional(),
  portfolioUrl: z.string().trim().url("Please enter a valid URL.").optional().or(z.literal("")),
  coverLetter: z.string().optional(),
});

export default function CareerApplicationForm({
  isOpen,
  onClose,
  selectedPosition = "",
  mode = "standard",
}: CareerApplicationModalProps) {
  const trap = useFormTrap();
  const [mounted, setMounted] = useState(false);
  const [applicationMode, setApplicationMode] = useState<ApplicationMode>(mode);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: selectedPosition,
    experience: "",
    portfolioUrl: "",
    coverLetter: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [successPopupOpen, setSuccessPopupOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setApplicationMode(mode);
  }, [mode, isOpen]);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, position: selectedPosition }));
  }, [selectedPosition]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Prevent background scrolling when modal or success popup is open
  useEffect(() => {
    if (isOpen || successPopupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, successPopupOpen]);

  const isGeneralMode = applicationMode === "general";

  const handleCloseSuccessPopup = () => {
    setSuccessPopupOpen(false);
    onClose();
  };

  if (!mounted || (!isOpen && !successPopupOpen)) return null;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];

      if (!ACCEPTED_FILE_TYPES.includes(selectedFile.type)) {
        setFieldErrors((prev) => ({
          ...prev,
          resume: "Invalid file format. Only PDF, DOC, DOCX, and images are allowed.",
        }));
        setFile(null);
        return;
      }

      if (selectedFile.size > MAX_FILE_SIZE) {
        setFieldErrors((prev) => ({
          ...prev,
          resume: "File size exceeds the 5MB limit.",
        }));
        setFile(null);
        return;
      }

      setFieldErrors((prev) => ({ ...prev, resume: "" }));
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setFieldErrors({});

    const activeSchema = isGeneralMode ? generalCareerSchema : standardCareerSchema;
    const result = activeSchema.safeParse(formData);

    let hasFileError = false;
    if (!file) {
      setFieldErrors((prev) => ({ ...prev, resume: "Resume / CV file is required." }));
      hasFileError = true;
    }

    if (!result.success || hasFileError) {
      const formattedErrors: Record<string, string> = {};
      if (!result.success) {
        result.error.issues.forEach((err) => {
          if (err.path[0]) {
            formattedErrors[err.path[0] as string] = err.message;
          }
        });
      }
      setFieldErrors((prev) => ({ ...prev, ...formattedErrors }));
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("applicationType", applicationMode);
      data.append("fullName", formData.fullName.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("position", isGeneralMode ? "" : formData.position.trim());
      data.append("experience", isGeneralMode ? "" : formData.experience.trim());
      data.append("portfolioUrl", isGeneralMode ? "" : formData.portfolioUrl.trim());
      data.append("coverLetter", isGeneralMode ? "" : formData.coverLetter.trim());

      Object.entries(trap.values()).forEach(([key, value]) => data.append(key, String(value)));

      if (file) {
        data.append("resume", file);
      }

      const response = await fetch("/api/careers", {
        method: "POST",
        body: data,
      });

      const responseResult = await response.json();

      if (responseResult.success) {
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          position: selectedPosition,
          experience: "",
          portfolioUrl: "",
          coverLetter: "",
        });
        setFile(null);

        onClose();
        setSuccessPopupOpen(true);

        setTimeout(() => {
          setSuccessPopupOpen(false);
        }, 3000);
      } else {
        setError(responseResult.message || "Failed to submit application.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const allPositions = Array.from(
    new Set([formData.position, ...POSITION_OPTIONS].filter(Boolean))
  );

  const inputBaseClass =
    "w-full min-w-0 h-12 px-4 rounded-xl border border-gray-300 bg-white text-ink placeholder:text-gray-500 focus:border-primary focus:ring-[3px] focus:ring-primary/15 outline-none text-[15px] transition-[border-color,box-shadow]";

  const modalContent = (
    <>
      {isOpen && !successPopupOpen && (
        <div
          style={{ zIndex: 99999 }}
          role="dialog"
          aria-modal="true"
          aria-label={isGeneralMode ? "Share your resume" : "Apply for a role"}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
        >
          {/* Flex-col container with max-h-[90vh] and overflow-hidden */}
          <div
            className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl transition-all ${isGeneralMode ? "max-w-lg" : "max-w-3xl"
              }`}
          >
            {/* 1. FIXED HEADER (Cross icon stays pinned at top-right) */}
            <div className="relative shrink-0 border-b border-gray-100 bg-white px-6 pb-4 pt-6 sm:px-8 sm:pt-8">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-5 top-5 z-10 rounded-full p-2 text-gray-400 transition hover:bg-primary/10 hover:text-primary cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center">
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-primary">
                  {isGeneralMode ? (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      General Application
                    </>
                  ) : (
                    <>
                      <Briefcase className="h-3.5 w-3.5" />
                      Careers
                    </>
                  )}
                </span>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {isGeneralMode ? "Share Your Resume" : "Join Our Team"}
                </h2>
              </div>
            </div>

            {/* Form wraps both the scrollable body and fixed footer so type="submit" works */}
            <form onSubmit={handleSubmit} noValidate className="relative flex min-h-0 flex-1 flex-col">
              {trap.field}
              {/* 2. SCROLLABLE FORM BODY */}
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-8 no-scrollbar">
                {error && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 gap-5 ${isGeneralMode ? "md:grid-cols-1" : "md:grid-cols-2"
                    }`}
                >
                  <div className="min-w-0">
                    <label htmlFor="career-fullName" className="mb-1.5 block text-sm font-medium text-gray-800">
                      Full Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="career-fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Aarav Sharma"
                      className={inputBaseClass}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-[13px] font-medium text-red-600">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="career-email" className="mb-1.5 block text-sm font-medium text-gray-800">
                      Email Address <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="career-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="aarav@example.com"
                      className={inputBaseClass}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-[13px] font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 ${isGeneralMode ? "md:grid-cols-1" : "md:grid-cols-2"
                    }`}
                >
                  <div className="min-w-0">
                    <label htmlFor="career-phone" className="mb-1.5 block text-sm font-medium text-gray-800">
                      Phone Number <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="tel"
                      id="career-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      maxLength={20}
                      autoComplete="tel"
                      className={inputBaseClass}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-[13px] font-medium text-red-600">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  {!isGeneralMode && (
                    <div className="min-w-0">
                      <label className="mb-1.5 block text-sm font-medium text-gray-800">
                        Position Applying For <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <CustomSelect
                        name="position"
                        ariaLabel="Position applying for"
                        placeholder="Select a position"
                        triggerClassName="h-12! rounded-xl! text-[15px]!"
                        value={formData.position}
                        onValueChange={(value) => {
                          setFormData((prev) => ({
                            ...prev,
                            position: value,
                          }));

                          if (fieldErrors.position) {
                            setFieldErrors((prev) => ({
                              ...prev,
                              position: "",
                            }));
                          }
                        }}
                        options={allPositions.map((role) => ({
                          label: role,
                          value: role,
                        }))}
                      />
                      {fieldErrors.position && (
                        <p className="mt-1 text-[13px] font-medium text-red-600">
                          {fieldErrors.position}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {!isGeneralMode && (
                  <>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="min-w-0">
                        <label className="mb-1.5 block text-sm font-medium text-gray-800">
                          Years of Experience <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <CustomSelect
                          name="experience"
                          ariaLabel="Years of experience"
                          placeholder="Select your experience"
                          triggerClassName="h-12! rounded-xl! text-[15px]!"
                          value={formData.experience}
                          onValueChange={(value) => {
                            setFormData((prev) => ({
                              ...prev,
                              experience: value,
                            }));

                            if (fieldErrors.experience) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                experience: "",
                              }));
                            }
                          }}
                          options={EXPERIENCE_OPTIONS}
                        />
                        {fieldErrors.experience && (
                          <p className="mt-1 text-[13px] font-medium text-red-600">
                            {fieldErrors.experience}
                          </p>
                        )}
                      </div>

                      <div className="min-w-0">
                        <label htmlFor="career-portfolioUrl" className="mb-1.5 block text-sm font-medium text-gray-800">
                          Portfolio or LinkedIn URL <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="url"
                          id="career-portfolioUrl"
                      name="portfolioUrl"
                          value={formData.portfolioUrl}
                          onChange={handleInputChange}
                          placeholder="https://linkedin.com/in/username"
                          className={inputBaseClass}
                        />
                        {fieldErrors.portfolioUrl && (
                          <p className="mt-1 text-[13px] font-medium text-red-600">
                            {fieldErrors.portfolioUrl}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <label htmlFor="career-coverLetter" className="mb-1.5 block text-sm font-medium text-gray-800">
                        Cover Letter / Introduction <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="career-coverLetter"
                      name="coverLetter"
                        rows={3}
                        value={formData.coverLetter}
                        onChange={handleInputChange}
                        placeholder="Tell us a bit about yourself and why you want to join..."
                        className={`${inputBaseClass} h-auto! py-3 resize-none`}
                      />
                      {fieldErrors.coverLetter && (
                        <p className="mt-1 text-[13px] font-medium text-red-600">
                          {fieldErrors.coverLetter}
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div className="min-w-0">
                  <label className="mb-1.5 block text-sm font-medium text-gray-800">
                    Upload Resume / CV (PDF, DOC, DOCX, Images - Max 5MB){" "}
                    <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <div className="relative rounded-2xl border-2 border-dashed border-primary/35 bg-primary/5 p-6 text-center transition hover:shadow-[0_18px_40px_-22px_rgba(16,36,26,0.35)] hover:bg-primary/10">
                    <input
                      type="file"
                      aria-label="Upload your resume or CV"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Upload className="h-5 w-5" />
                    </div>
                    {file ? (
                      <p className="truncate text-sm font-semibold text-primary">
                        Selected File: {file.name}
                      </p>
                    ) : (
                      <>
                        <p className="text-sm font-semibold text-gray-900">
                          Click to upload or drag and drop
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          PDF, DOCX, or Image formats allowed (up to 5 MB)
                        </p>
                      </>
                    )}
                  </div>
                  {fieldErrors.resume && (
                    <p className="mt-1 text-[13px] font-medium text-red-600">
                      {fieldErrors.resume}
                    </p>
                  )}
                </div>
              </div>

              {/* 3. FIXED FOOTER (Submit button stays pinned at bottom) */}
              <div className="shrink-0 border-t border-gray-100 bg-white px-6 py-4 sm:px-8">
                <ActionButton
                  type="submit"
                  disabled={loading}
                  isArrow={false}
                  className="flex w-full items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting Application...
                    </span>
                  ) : (
                    "Submit Application"
                  )}
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {successPopupOpen && (
        <div
          style={{ zIndex: 99999 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-x-hidden bg-black/45 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-primary/20 bg-white p-6 text-center shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={handleCloseSuccessPopup}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-primary/10 hover:text-primary"
              aria-label="Close success popup"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
              <CheckCircle2 className="h-9 w-9 text-primary" />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-primary">
              Application Submitted!
            </h3>
            <p className="mb-6 text-sm text-gray-600 sm:text-base">
              Thank you for applying. Our hiring team will review your application and reach out
              soon.
            </p>
            <ActionButton
              type="button"
              onClick={handleCloseSuccessPopup}
              isArrow={false}
              className="w-full"
            >
              Done
            </ActionButton>
          </div>
        </div>
      )}
    </>
  );
  return createPortal(modalContent, document.body);
}