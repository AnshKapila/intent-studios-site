"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { getSubServicesByParent } from "@/data/sub-services";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { INTENT_EASE } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedHubs, setExpandedHubs] = useState<Record<string, boolean>>({});
  const [isAtTop, setIsAtTop] = useState(true);
  const [isOverDark, setIsOverDark] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const lastScrollYRef = useRef(0);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [servicesOpen]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const updateNavSurface = () => {
      const y = window.scrollY;
      setIsAtTop(y < 24);

      const delta = y - lastScrollYRef.current;
      if (y <= 120) {
        setIsHidden(false);
        lastScrollYRef.current = y;
      } else if (delta > 14) {
        setIsHidden(true);
        setServicesOpen(false);
        lastScrollYRef.current = y;
      } else if (delta < -14) {
        setIsHidden(false);
        lastScrollYRef.current = y;
      }

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]'
      );
      let overDark = false;
      const probeY = 36;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          overDark = true;
        }
      });
      setIsOverDark(overDark);
    };

    updateNavSurface();
    window.addEventListener("scroll", updateNavSurface, { passive: true });
    window.addEventListener("resize", updateNavSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavSurface);
      window.removeEventListener("resize", updateNavSurface);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const toggleHub = (slug: string) => {
    setExpandedHubs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const forceDark = isOverDark && !menuOpen;
  const transparentTop = isAtTop && !menuOpen && !servicesOpen;
  const hideNav = isHidden && !menuOpen && !servicesOpen;

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: hideNav ? "-100%" : "0%",
          opacity: hideNav ? 0.96 : 1,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.48, ease: INTENT_EASE }
        }
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[72px] will-change-transform transition-[background-color,border-color,backdrop-filter] duration-300",
          transparentTop
            ? "bg-transparent border-b border-transparent"
            : forceDark
              ? "bg-[#111111]/88 backdrop-blur-xl border-b border-white/10"
              : "bg-white/88 backdrop-blur-xl border-b border-[#111111]/10"
        )}
      >
        <div className="intent-container flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
            aria-label="Intent Studios — Home"
          >
            <BrandLogo size="md" tone={forceDark ? "light" : "dark"} />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {SITE.navLinks.map((item) => {
              const isActive = pathname.startsWith(item.href.replace(/\/$/, ""));

              if (item.href === "/services/") {
                return (
                  <div
                    key={item.href}
                    ref={servicesDropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-[44px] items-center text-[15px] font-medium whitespace-nowrap",
                        "transition-colors duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                        forceDark
                          ? isActive
                            ? "text-white"
                            : "text-white/75 hover:text-white"
                          : isActive
                            ? "text-[#111111]"
                            : "text-[#52504C] hover:text-[#111111]"
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute inset-x-0 bottom-1.5 h-[2px] bg-[#F24E1E]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>

                    {/* Small Dropdown Trigger Button for Services */}
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      aria-label="Toggle services menu"
                      className={cn(
                        "ml-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150",
                        forceDark
                          ? "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30 hover:text-white"
                          : "border-[#111111]/12 bg-[#111111]/[0.04] text-[#52504C] hover:border-[#111111]/25 hover:text-[#111111]"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180 text-[#F24E1E]"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Compact Services Accordion Dropdown */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 8, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: 6, scale: 0.98 }
                          }
                          transition={{ duration: 0.24, ease: INTENT_EASE }}
                          className="absolute left-0 top-full z-50 pt-2.5 w-[350px]"
                        >
                          <div
                            className={cn(
                              "overflow-hidden rounded-[16px] border p-2.5 shadow-[0_24px_60px_-16px_rgba(17,17,17,0.22)] backdrop-blur-2xl",
                              forceDark
                                ? "border-white/14 bg-[#181817]/95 text-white"
                                : "border-[#111111]/12 bg-white/95 text-[#111111]"
                            )}
                          >
                            <div className="divide-y divide-[#111111]/8">
                              {SERVICES.map((service) => {
                                const isHubOpen = Boolean(
                                  expandedHubs[service.slug]
                                );
                                const subs = getSubServicesByParent(
                                  service.slug
                                );

                                return (
                                  <div key={service.slug} className="py-1 first:pt-0 last:pb-0">
                                    <button
                                      type="button"
                                      aria-expanded={isHubOpen}
                                      onClick={() => toggleHub(service.slug)}
                                      className={cn(
                                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors",
                                        forceDark
                                          ? "hover:bg-white/[0.06]"
                                          : "hover:bg-[#F7F4F1]"
                                      )}
                                    >
                                      <span className="flex items-center gap-2.5 min-w-0">
                                        <span className="tabular-nums text-[11.5px] font-semibold text-[#F24E1E]">
                                          {service.index}
                                        </span>
                                        <span className="text-[14px] font-medium truncate">
                                          {service.shortName}
                                        </span>
                                      </span>
                                      <ChevronDown
                                        className={cn(
                                          "h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                          isHubOpen
                                            ? "rotate-180 text-[#F24E1E]"
                                            : forceDark
                                              ? "text-white/55"
                                              : "text-[#7C756D]"
                                        )}
                                        aria-hidden="true"
                                      />
                                    </button>

                                    {/* Independent Accordion Slider for This Service */}
                                    <AnimatePresence initial={false}>
                                      {isHubOpen && (
                                        <motion.div
                                          initial={
                                            prefersReducedMotion
                                              ? false
                                              : { height: 0, opacity: 0 }
                                          }
                                          animate={{
                                            height: "auto",
                                            opacity: 1,
                                          }}
                                          exit={
                                            prefersReducedMotion
                                              ? undefined
                                              : { height: 0, opacity: 0 }
                                          }
                                          transition={{
                                            duration: 0.3,
                                            ease: INTENT_EASE,
                                          }}
                                          className="overflow-hidden"
                                        >
                                          <div className="space-y-0.5 px-3 pb-2.5 pt-1">
                                            <Link
                                              href={service.href}
                                              onClick={() =>
                                                setServicesOpen(false)
                                              }
                                              className="flex items-center justify-between rounded-[8px] px-2.5 py-1.5 text-[12.5px] font-semibold text-[#F24E1E] transition-colors hover:bg-[#F24E1E]/10"
                                            >
                                              <span>
                                                {service.shortName} overview
                                              </span>
                                              <ArrowRight
                                                className="h-3 w-3"
                                                aria-hidden="true"
                                              />
                                            </Link>

                                            {subs.map((sub) => (
                                              <Link
                                                key={sub.href}
                                                href={sub.href}
                                                onClick={() =>
                                                  setServicesOpen(false)
                                                }
                                                className={cn(
                                                  "block rounded-[8px] px-2.5 py-1.5 text-[12.5px] transition-colors",
                                                  forceDark
                                                    ? "text-white/75 hover:bg-white/[0.06] hover:text-white"
                                                    : "text-[#52504C] hover:bg-[#F7F4F1] hover:text-[#111111]"
                                                )}
                                              >
                                                {sub.name}
                                              </Link>
                                            ))}
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-[44px] items-center text-[15px] font-medium whitespace-nowrap",
                    "transition-colors duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                    forceDark
                      ? isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                      : isActive
                        ? "text-[#111111]"
                        : "text-[#52504C] hover:text-[#111111]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-1.5 h-[2px] bg-[#F24E1E]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href={SITE.primaryCta.href}
              variant="primary"
              size="md"
              showArrow
            >
              {SITE.primaryCta.label}
            </Button>
          </div>

          {/* Tablet / Mobile CTA + Menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="hidden sm:block">
              <Button href={SITE.primaryCta.href} variant="primary" size="md">
                Book a call
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={cn(
                "inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border bg-transparent cursor-pointer transition-[background-color,border-color,color] duration-150",
                forceDark
                  ? "border-white/20 text-white hover:bg-white/[0.08]"
                  : "border-[#111111]/15 text-[#111111] hover:bg-[#111111]/[0.04]"
              )}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer — outside <header> so fixed positioning spans full viewport */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: INTENT_EASE }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto overscroll-contain bg-white border-t border-[#111111]/10"
          >
            <div className="intent-container py-8 flex flex-col justify-between min-h-full">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {SITE.navLinks.map((item) => {
                  const isActive = pathname.startsWith(
                    item.href.replace(/\/$/, "")
                  );
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex h-[56px] items-center justify-between border-b border-[#111111]/10 text-xl font-medium tracking-[-0.02em]",
                        isActive ? "text-[#F24E1E]" : "text-[#111111]"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#7C756D]">→</span>
                    </Link>
                  );
                })}
                <Link
                  href="/who-we-help/"
                  className="flex h-[52px] items-center border-b border-[#111111]/10 text-base text-[#52504C] hover:text-[#111111]"
                >
                  Who We Help
                </Link>
                <Link
                  href="/intent-circle/"
                  className="flex h-[52px] items-center text-base text-[#52504C] hover:text-[#111111]"
                >
                  Intent Circle
                </Link>
              </nav>

              <div className="mt-8 border-t border-[#111111]/10 pt-6">
                <Button
                  href={SITE.primaryCta.href}
                  variant="primary"
                  size="lg"
                  showArrow
                  className="w-full"
                >
                  {SITE.primaryCta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
