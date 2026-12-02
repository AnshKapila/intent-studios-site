"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ChevronDown, Plus, X } from "lucide-react";
import { SERVICES, type ServiceSlug } from "@/data/services";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ServiceContactFormProps {
  defaultServiceSlug?: ServiceSlug;
}

/**
 * Cobalt-inspired 2-column end-of-page Contact Band adapted to Intent Studios DESIGN.md:
 * - No Budget field
 * - Interactive multi-service dropdown allowing users to choose & add multiple services
 * - Pre-selects the current service page automatically when provided
 */
export function ServiceContactForm({
  defaultServiceSlug,
}: ServiceContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>(
    defaultServiceSlug ? [defaultServiceSlug] : ["website-design"]
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, [dropdownOpen]);

  const toggleService = (slug: ServiceSlug) => {
    setSelectedServices((prev) =>
      prev.includes(slug)
        ? prev.length > 1
          ? prev.filter((s) => s !== slug)
          : prev
        : [...prev, slug]
    );
  };

  const removeService = (slug: ServiceSlug) => {
    setSelectedServices((prev) =>
      prev.length > 1 ? prev.filter((s) => s !== slug) : prev
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="service-contact"
      aria-labelledby="service-contact-heading"
      className="relative overflow-hidden bg-[#F24E1E] py-16 lg:py-24 text-white"
    >
      <div className="intent-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column (6 cols): Cobalt-style large display heading + direct studio details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="type-p3 inline-flex items-center gap-3 text-white/90">
                <span className="h-[1px] w-6 bg-white/80" aria-hidden="true" />
                Start a project
              </span>
              <h2
                id="service-contact-heading"
                className="type-h1 text-white max-w-[520px]"
              >
                Tell us about{" "}
                <span className="font-editorial font-normal">your project.</span>
              </h2>
              <p className="type-p1 max-w-[460px] text-white/85">
                Share what you are building and which services you need. We will
                reply within 24 hours with an honest fit check and a clear next
                step.
              </p>
            </div>

            <div className="grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-2">
              <div className="space-y-1">
                <span className="type-p3 text-white/75">Direct email</span>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="block text-[18px] font-medium text-white hover:underline underline-offset-4"
                >
                  {SITE.contact.email}
                </a>
              </div>
              <div className="space-y-1">
                <span className="type-p3 text-white/75">Studio base</span>
                <p className="text-[18px] font-medium text-white">
                  {SITE.contact.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Elevated White / Dark Form Card (No Budget · Multi-Service Dropdown) */}
          <div className="lg:col-span-6">
            <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/12 bg-white dark:bg-[#111111] p-6 sm:p-8 text-[#111111] dark:text-white shadow-[0_24px_60px_-20px_rgba(17,17,17,0.3)]">
              {submitted ? (
                <div className="space-y-5 py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F24E1E]/15 text-[#F24E1E]">
                    <Check className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="type-h3 text-[#111111] dark:text-white">
                      Message received.
                    </h3>
                    <p className="type-p2 mx-auto max-w-md text-[#52504C] dark:text-[#A3A09A]">
                      Thanks, {name}. We’ve noted your interest in{" "}
                      <span className="font-medium text-[#111111] dark:text-white">
                        {selectedServices
                          .map(
                            (slug) =>
                              SERVICES.find((s) => s.slug === slug)?.name ?? slug
                          )
                          .join(", ")}
                      </span>{" "}
                      and will follow up at {email} shortly.
                    </p>
                  </div>
                  <div className="pt-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setCompany("");
                        setMessage("");
                      }}
                    >
                      Send another inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Email Row */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="svc-name"
                        className="block text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]"
                      >
                        Name *
                      </label>
                      <input
                        id="svc-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="h-[48px] w-full rounded-[8px] border border-[#111111]/12 dark:border-white/15 bg-[#F7F4F1] dark:bg-[#1F1E1C] px-3.5 text-[15px] text-[#111111] dark:text-white placeholder:text-[#7C756D] dark:placeholder:text-[#7A7772] focus:border-[#F24E1E] focus:bg-white dark:focus:bg-[#181817] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="svc-email"
                        className="block text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]"
                      >
                        Email *
                      </label>
                      <input
                        id="svc-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="h-[48px] w-full rounded-[8px] border border-[#111111]/12 dark:border-white/15 bg-[#F7F4F1] dark:bg-[#1F1E1C] px-3.5 text-[15px] text-[#111111] dark:text-white placeholder:text-[#7C756D] dark:placeholder:text-[#7A7772] focus:border-[#F24E1E] focus:bg-white dark:focus:bg-[#181817] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="svc-company"
                      className="block text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="svc-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="h-[48px] w-full rounded-[8px] border border-[#111111]/12 dark:border-white/15 bg-[#F7F4F1] dark:bg-[#1F1E1C] px-3.5 text-[15px] text-[#111111] dark:text-white placeholder:text-[#7C756D] dark:placeholder:text-[#7A7772] focus:border-[#F24E1E] focus:bg-white dark:focus:bg-[#181817] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Multi-Service Dropdown (replaces Budget) */}
                  <div ref={dropdownRef} className="relative space-y-1.5">
                    <label className="block text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]">
                      Services needed (select one or add multiple)
                    </label>

                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="listbox"
                      onClick={() => setDropdownOpen((o) => !o)}
                      className={cn(
                        "flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] border px-3 py-2 text-left transition-colors",
                        dropdownOpen
                          ? "border-[#F24E1E] bg-white dark:bg-[#181817]"
                          : "border-[#111111]/12 dark:border-white/15 bg-[#F7F4F1] dark:bg-[#1F1E1C] hover:border-[#111111]/25 dark:hover:border-white/25"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        {selectedServices.map((slug) => {
                          const svc = SERVICES.find((s) => s.slug === slug);
                          if (!svc) return null;
                          return (
                            <span
                              key={slug}
                              className="inline-flex items-center gap-1 rounded-[8px] bg-[#111111] dark:bg-white px-2.5 py-1 text-[12px] font-medium text-white dark:text-[#111111]"
                            >
                              <span>{svc.name}</span>
                              {selectedServices.length > 1 && (
                                <span
                                  role="button"
                                  tabIndex={0}
                                  aria-label={`Remove ${svc.name}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeService(slug);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.stopPropagation();
                                      removeService(slug);
                                    }
                                  }}
                                  className="ml-0.5 rounded-full p-0.5 hover:bg-white/20 dark:hover:bg-black/15"
                                >
                                  <X className="h-3 w-3" />
                                </span>
                              )}
                            </span>
                          );
                        })}

                        {selectedServices.length < SERVICES.length && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-1 text-[12px] font-medium text-[#7C756D] dark:text-[#A3A09A]">
                            <Plus className="h-3 w-3 text-[#F24E1E]" />
                            Add service
                          </span>
                        )}
                      </div>

                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-[#52504C] dark:text-[#A3A09A] transition-transform duration-200",
                          dropdownOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {dropdownOpen && (
                      <div
                        role="listbox"
                        aria-multiselectable="true"
                        className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-[12px] border border-[#111111]/12 dark:border-white/15 bg-white dark:bg-[#181817] p-1.5 shadow-[0_16px_40px_rgba(17,17,17,0.16)]"
                      >
                        {SERVICES.map((svc) => {
                          const isSelected = selectedServices.includes(svc.slug);
                          return (
                            <button
                              key={svc.slug}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => toggleService(svc.slug)}
                              className={cn(
                                "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left text-[14px] transition-colors",
                                isSelected
                                  ? "bg-[#F7F4F1] dark:bg-[#262523] font-medium text-[#111111] dark:text-white"
                                  : "text-[#52504C] dark:text-[#A3A09A] hover:bg-[#F7F4F1]/70 dark:hover:bg-white/[0.05] hover:text-[#111111] dark:hover:text-white"
                              )}
                            >
                              <span>{svc.name}</span>
                              <span
                                className={cn(
                                  "flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors",
                                  isSelected
                                    ? "border-[#F24E1E] bg-[#F24E1E] text-white"
                                    : "border-[#111111]/20 dark:border-white/20"
                                )}
                              >
                                {isSelected && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* About your project */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="svc-message"
                      className="block text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]"
                    >
                      About your project
                    </label>
                    <textarea
                      id="svc-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are you building, and when do you need it?"
                      className="w-full rounded-[8px] border border-[#111111]/12 dark:border-white/15 bg-[#F7F4F1] dark:bg-[#1F1E1C] p-3.5 text-[15px] text-[#111111] dark:text-white placeholder:text-[#7C756D] dark:placeholder:text-[#7A7772] focus:border-[#F24E1E] focus:bg-white dark:focus:bg-[#181817] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      showArrow
                      className="w-full"
                    >
                      Send message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
