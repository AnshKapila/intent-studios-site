"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

interface ChoiceOption {
  value: string;
  label: string;
}

const SERVICE_OPTIONS: ChoiceOption[] = [
  { value: "website-design", label: "Website" },
  { value: "brand-identity", label: "Brand identity" },
  { value: "product-design", label: "Product & app" },
  { value: "content-social", label: "Content & social" },
  { value: "other", label: "Other" },
];

const TIMELINE_OPTIONS: ChoiceOption[] = [
  { value: "1-month", label: "1 month" },
  { value: "2-3-months", label: "2–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "not-sure", label: "Not sure yet" },
];

const BUDGET_OPTIONS: ChoiceOption[] = [
  { value: "under-5k", label: "Under $5k" },
  { value: "5-10k", label: "$5–10k" },
  { value: "10-25k", label: "$10–25k" },
  { value: "25k-plus", label: "$25k+" },
  { value: "discuss", label: "Let's discuss" },
];

function ChoiceGroup({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: ChoiceOption[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="space-y-2.5">
      <legend className="text-sm font-medium text-[#111111]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(option.value)}
              className={`min-h-9 border px-3 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F24E1E] ${
                isSelected
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-[#111111]/20 text-[#52504C] hover:border-[#111111]/50 hover:text-[#111111]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function toggleChoice(
  setSelected: React.Dispatch<React.SetStateAction<string[]>>,
  value: string
) {
  setSelected((current) =>
    current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string[]>([]);
  const [budget, setBudget] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Enter your name so we know who we are speaking with.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid work email address so we can reply.";
    }
    if (!brief.trim() || brief.trim().length < 15) {
      nextErrors.brief = "Share at least a short sentence about what you want to build or improve.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.brief) briefRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="space-y-8" aria-live="polite">
        <div className="space-y-5 bg-white p-6 text-[#111111] sm:p-8">
          <div className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F24E1E]/10 text-[#F24E1E]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-2">
              <h2 className="text-xl font-medium">
                Thanks, {name}. Your request is ready.
              </h2>
              <p className="text-sm leading-relaxed text-[#52504C]">
                This preview does not send your details yet. Connect a form endpoint in
                ContactForm.tsx to enable delivery.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/thank-you/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#F24E1E]"
            >
              Continue
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="min-h-11 text-sm text-[#52504C] underline underline-offset-4 hover:text-[#111111]"
            >
              Edit request
            </button>
          </div>
        </div>

      </div>
    );
  }

  const inputClassName =
    "min-h-10 w-full border-0 border-b border-[#111111]/20 bg-transparent px-0 py-2 text-sm text-[#111111] placeholder:text-[#77716B] focus:border-[#F24E1E] focus:outline-none focus:ring-0";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-7 border border-white/80 bg-white/75 p-5 text-[#111111] shadow-[0_24px_70px_rgba(74,54,39,0.08)] backdrop-blur-xl sm:p-8"
    >
      <div className="space-y-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#77716B]">
          01 / About you
        </p>
        <div className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="contact-name"
              className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[#52504C]"
            >
              Your name <span className="text-[#F24E1E]">*</span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your full name"
              className={inputClassName}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="pt-1 text-xs text-[#D94114]">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-email"
              className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[#52504C]"
            >
              Your email <span className="text-[#F24E1E]">*</span>
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@company.com"
              className={inputClassName}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="pt-1 text-xs text-[#D94114]">
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-company"
              className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[#52504C]"
            >
              Company or website
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Optional"
              className={inputClassName}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t border-[#111111]/10 pt-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#77716B]">
          02 / Your project
        </p>

        <div className="space-y-1">
          <label
            htmlFor="contact-brief"
            className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[#52504C]"
          >
            Project details <span className="text-[#F24E1E]">*</span>
          </label>
          <textarea
            ref={briefRef}
            id="contact-brief"
            name="brief"
            rows={2}
            required
            value={brief}
            onChange={(event) => setBrief(event.target.value)}
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "contact-brief-error" : undefined}
            placeholder="What are you building, and what would you like to change?"
            className={`${inputClassName} min-h-14 resize-y`}
          />
          {errors.brief && (
            <p id="contact-brief-error" role="alert" className="pt-1 text-xs text-[#D94114]">
              {errors.brief}
            </p>
          )}
        </div>

        <div className="space-y-4 pt-1">
          <ChoiceGroup
            label="Service (optional)"
            options={SERVICE_OPTIONS}
            selected={services}
            onToggle={(value) => toggleChoice(setServices, value)}
          />
          <ChoiceGroup
            label="Expected timeline (optional)"
            options={TIMELINE_OPTIONS}
            selected={timeline}
            onToggle={(value) => toggleChoice(setTimeline, value)}
          />
          <ChoiceGroup
            label="Budget (optional)"
            options={BUDGET_OPTIONS}
            selected={budget}
            onToggle={(value) => toggleChoice(setBudget, value)}
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-[#111111]/10 pt-4">
        <p className="text-[11px] leading-relaxed text-[#625C56]">
          Only your name, email and project details are required. Your details are used
          only to respond to this inquiry.
        </p>
        <button
          type="submit"
          className="group flex min-h-24 w-full flex-col items-stretch justify-between rounded-full bg-[#111111] p-4 text-left text-white transition-colors hover:bg-[#F24E1E] sm:p-5"
        >
          <span className="text-xl font-medium tracking-[-0.04em] sm:text-2xl">
            Let’s make something memorable.
          </span>
          <span className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.08em]">
            Send request
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </form>
  );
}
