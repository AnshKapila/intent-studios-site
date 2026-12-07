"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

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
  { value: "website-design", label: "Website Design & Build" },
  { value: "product-design", label: "Product & App Design" },
  { value: "brand-identity", label: "Brand Identity" },
  { value: "content-social", label: "Content & Social" },
  { value: "other", label: "Other" },
];

const TIMELINE_OPTIONS: ChoiceOption[] = [
  { value: "1-month", label: "1 month" },
  { value: "2-3-months", label: "2–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "not-sure", label: "Not sure yet" },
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
      <legend className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(option.value)}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F24E1E] ${
                isSelected
                  ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]"
                  : "border-[#111111]/15 bg-[#F7F4F1] text-[#52504C] hover:border-[#111111]/35 hover:text-[#111111] dark:border-white/15 dark:bg-[#1F1E1C] dark:text-[#A3A09A] dark:hover:border-white/35 dark:hover:text-white"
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
      nextErrors.email = "Enter a valid email address so we can reply.";
    }
    if (!brief.trim() || brief.trim().length < 15) {
      nextErrors.brief =
        "Share at least a short sentence about what you want to build or improve.";
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.brief) {
      briefRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="space-y-4 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 text-[#111111] dark:text-white">
          <CheckCircle2 className="h-6 w-6 text-[#F24E1E]" aria-hidden="true" />
          <h3 className="type-h3">Brief received — we are on it.</h3>
        </div>
        <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
          Thank you, {name}. We review every enquiry personally and reply within
          one business day.
        </p>
        <div className="pt-2">
          <Link
            href="/work/"
            className="text-[14px] font-semibold text-[#F24E1E] underline underline-offset-4 hover:text-[#D94114]"
          >
            Explore recent work while you wait
          </Link>
        </div>
      </div>
    );
  }

  const inputClassName =
    "min-h-11 w-full rounded-[12px] border border-[#111111]/14 dark:border-white/14 bg-[#F7F4F1] dark:bg-[#181817] px-4 py-2.5 text-[15px] text-[#111111] dark:text-white placeholder:text-[#7C756D] dark:placeholder:text-[#7A7772] transition-colors focus:border-[#F24E1E] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="type-p3 block text-[#52504C] dark:text-[#A3A09A]"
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
            <p
              id="contact-name-error"
              role="alert"
              className="pt-1 text-[13px] text-[#D94114]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="type-p3 block text-[#52504C] dark:text-[#A3A09A]"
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
            <p
              id="contact-email-error"
              role="alert"
              className="pt-1 text-[13px] text-[#D94114]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-company"
          className="type-p3 block text-[#52504C] dark:text-[#A3A09A]"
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

      <div className="space-y-5 border-t border-[#111111]/10 dark:border-white/10 pt-5">
        <ChoiceGroup
          label="Services needed (select all that apply)"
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

        <div className="space-y-1.5">
          <label
            htmlFor="contact-brief"
            className="type-p3 block text-[#52504C] dark:text-[#A3A09A]"
          >
            Project details <span className="text-[#F24E1E]">*</span>
          </label>
          <textarea
            ref={briefRef}
            id="contact-brief"
            name="brief"
            rows={4}
            required
            value={brief}
            onChange={(event) => setBrief(event.target.value)}
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "contact-brief-error" : undefined}
            placeholder="What are you building, and what would you like to improve?"
            className={`${inputClassName} resize-y`}
          />
          {errors.brief && (
            <p
              id="contact-brief-error"
              role="alert"
              className="pt-1 text-[13px] text-[#D94114]"
            >
              {errors.brief}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          showArrow
          className="w-full"
        >
          Send project brief
        </Button>
        <p className="type-p3 text-center text-[#7C756D] dark:text-[#A3A09A]">
          Only your name, email, and project details are required. We reply
          within one business day.
        </p>
      </div>
    </form>
  );
}
