"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface ProblemMessage {
  id: string;
  align: "left" | "right";
  initials: string;
  /** Optional Pixar-style caricature avatar image path once uploaded */
  avatarSrc?: string;
  avatarBg: string;
  avatarText: string;
  role: string;
  topic: string;
  quotePrefix: string;
  highlight: string;
  highlightBg: string;
  quoteSuffix: string;
  reactions: {
    id: string;
    symbol: string;
    count: number;
  }[];
}

const PROBLEM_MESSAGES: ProblemMessage[] = [
  {
    id: "website-conversion",
    align: "left",
    initials: "B2",
    avatarSrc: "/images/avatars/businessman.jpg",
    avatarBg: "#E4EDF4",
    avatarText: "#151F28",
    role: "Founder, B2B SaaS",
    topic: "Website & Conversion",
    quotePrefix: "“People only get what we do once they get on a call. Our site looks fine, ",
    highlight: "it just doesn’t turn visitors into booked demos.",
    highlightBg: "#E4EDF4",
    quoteSuffix: "”",
    reactions: [
      { id: "r1", symbol: "+", count: 14 },
      { id: "r2", symbol: "↑", count: 6 },
    ],
  },
  {
    id: "funnel-architecture",
    align: "right",
    initials: "D2",
    avatarSrc: "/images/avatars/corporate-leader.jpg",
    avatarBg: "#FCE6D4",
    avatarText: "#281C14",
    role: "Growth Lead, D2C Brand",
    topic: "Funnel Architecture",
    quotePrefix: "“We’re paying for traffic that lands, scrolls five seconds, and bounces. ",
    highlight: "There’s no clear story guiding them from click to checkout.",
    highlightBg: "#FCE6D4",
    quoteSuffix: "”",
    reactions: [
      { id: "r3", symbol: "+", count: 11 },
      { id: "r4", symbol: "↑", count: 8 },
    ],
  },
  {
    id: "product-app",
    align: "left",
    initials: "PA",
    avatarSrc: "/images/avatars/doctor.jpg",
    avatarBg: "#E5EFE9",
    avatarText: "#16221C",
    role: "Product Lead, Wellness App",
    topic: "Product & App Design",
    quotePrefix: "“Users sign up, poke around onboarding, and ",
    highlight: "drop off before they ever see what the product can do.",
    highlightBg: "#E5EFE9",
    quoteSuffix: "”",
    reactions: [
      { id: "r5", symbol: "+", count: 12 },
      { id: "r6", symbol: "↑", count: 5 },
    ],
  },
  {
    id: "brand-identity",
    align: "right",
    initials: "BR",
    avatarSrc: "/images/avatars/architect.jpg",
    avatarBg: "#EAE6F5",
    avatarText: "#1E1A2A",
    role: "Co-founder, Consumer Brand",
    topic: "Brand Identity",
    quotePrefix: "“Put us next to five competitors and you couldn’t tell us apart. Our logo, site, and decks ",
    highlight: "feel like three completely different companies.",
    highlightBg: "#EAE6F5",
    quoteSuffix: "”",
    reactions: [
      { id: "r7", symbol: "+", count: 10 },
      { id: "r8", symbol: "↑", count: 7 },
    ],
  },
  {
    id: "ai-content",
    align: "left",
    initials: "AI",
    avatarSrc: "/images/avatars/corporate-leader.jpg",
    avatarBg: "#FCE6D4",
    avatarText: "#281C14",
    role: "Marketing Head, Fitness Brand",
    topic: "AI Content & Visuals",
    quotePrefix: "“Studio shoots take six weeks and five figures — but ",
    highlight: "generic AI visuals look synthetic and hurt our credibility.",
    highlightBg: "#FCE6D4",
    quoteSuffix: "”",
    reactions: [
      { id: "r9", symbol: "+", count: 13 },
      { id: "r10", symbol: "↑", count: 6 },
    ],
  },
  {
    id: "social-content",
    align: "right",
    initials: "SM",
    avatarSrc: "/images/avatars/businessman.jpg",
    avatarBg: "#E5EFE9",
    avatarText: "#16221C",
    role: "Founder, Coaching & Media",
    topic: "Social & Content Systems",
    quotePrefix: "“We post every week, yet ",
    highlight: "nothing connects our social attention back to our actual offer.",
    highlightBg: "#E5EFE9",
    quoteSuffix: "”",
    reactions: [
      { id: "r11", symbol: "+", count: 9 },
      { id: "r12", symbol: "↑", count: 5 },
    ],
  },
  {
    id: "studio-execution",
    align: "left",
    initials: "EX",
    avatarSrc: "/images/avatars/architect.jpg",
    avatarBg: "#E4EDF4",
    avatarText: "#151F28",
    role: "COO, Series A Startup",
    topic: "Design Studio vs. Agencies",
    quotePrefix: "“Freelancers need constant hand-holding and agencies take three months to ship a page. We need ",
    highlight: "senior craft and strategy at startup speed.",
    highlightBg: "#E4EDF4",
    quoteSuffix: "”",
    reactions: [
      { id: "r13", symbol: "+", count: 15 },
      { id: "r14", symbol: "↑", count: 9 },
    ],
  },
];

function MessageRow({
  item,
  likedMap,
  onToggleReaction,
}: {
  item: ProblemMessage;
  likedMap: Record<string, boolean>;
  onToggleReaction: (reactionId: string) => void;
}) {
  const isRight = item.align === "right";

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isRight ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Minimalist circular avatar (ready for Pixar-style caricature photos via avatarSrc) */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: item.avatarBg, color: item.avatarText }}
        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#111111]/12 dark:border-white/15 text-[11px] font-semibold tracking-[-0.02em] shadow-sm select-none"
      >
        {item.avatarSrc ? (
          <img
            src={item.avatarSrc}
            alt=""
            width={44}
            height={44}
            className="h-full w-full object-cover"
          />
        ) : (
          item.initials
        )}
      </div>

      {/* Frosted Glass Mask Bubble + Gradient Text Accent + Reaction bar */}
      <div
        className={cn(
          "flex max-w-[500px] flex-col",
          isRight ? "items-end" : "items-start"
        )}
      >
        <div className="relative w-full overflow-hidden rounded-[16px] border border-white/80 dark:border-white/14 bg-white/55 dark:bg-white/[0.06] backdrop-blur-2xl px-5 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_14px_34px_-14px_rgba(17,17,17,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_34px_-14px_rgba(0,0,0,0.5)] transition-[border-color,background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#F24E1E]/30 hover:bg-white/75 dark:hover:border-white/24 dark:hover:bg-white/[0.09]">
          {/* Internal glass specular sheen + subtle warm gradient mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-85 dark:opacity-55"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.12) 48%, rgba(255,209,194,0.22) 100%)",
            }}
          />

          <div className="relative z-10">
            {/* Top metadata line */}
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] leading-none tracking-[-0.01em]">
              <span className="font-medium text-[#52504C] dark:text-[#A3A09A]">
                {item.role}
              </span>
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 bg-[#111111]/60 dark:bg-white/50"
              />
              <span className="font-semibold text-[#111111] dark:text-white">
                {item.topic}
              </span>
            </div>

            {/* Quote with gradient-tinted glass highlight & brand gradient text */}
            <p className="mt-2.5 text-[15px] font-medium leading-[1.5] tracking-[-0.012em] text-[#111111]/90 dark:text-white/90">
              {item.quotePrefix}
              <span
                className="inline rounded-[6px] px-1.5 py-0.5 font-semibold"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${item.highlightBg}CC 0%, rgba(255,209,194,0.45) 100%)`,
                }}
              >
                <span className="bg-gradient-to-r from-[#111111] via-[#7A270B] to-[#F24E1E] dark:from-white dark:via-[#FFD1C2] dark:to-[#F24E1E] bg-clip-text text-transparent">
                  {item.highlight}
                </span>
              </span>
              {item.quoteSuffix}
            </p>
          </div>
        </div>

        {/* Interactive reaction pills */}
        <div className="mt-2 flex items-center gap-1.5">
          {item.reactions.map((r) => {
            const active = Boolean(likedMap[r.id]);
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleReaction(r.id)}
                className={cn(
                  "inline-flex h-[28px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium tabular-nums transition-all duration-150",
                  active
                    ? "border-[#111111] bg-[#111111] text-white dark:border-[#F24E1E] dark:bg-[#F24E1E] dark:text-white"
                    : "border-[#111111]/12 dark:border-white/15 bg-white dark:bg-[#111111] text-[#52504C] dark:text-[#A0A0A0] hover:border-[#111111]/35 dark:hover:border-white/35 hover:text-[#111111] dark:hover:text-white"
                )}
              >
                <span className="text-[12px] leading-none">
                  {r.symbol === "+" ? (
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    r.symbol
                  )}
                </span>
                <span>{r.count + (active ? 1 : 0)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StudioReplyRow({
  headline,
  ctaLabel = "Here’s how we fix it ↓",
}: {
  headline: string;
  ctaLabel?: string;
}) {
  return (
    <div className="flex flex-row-reverse items-start gap-3">
      {/* Official Intent Studios Aperture Mark (crisp white + orange dot on #111111 badge) */}
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F24E1E]/35 bg-[#111111] p-2.5 shadow-[0_6px_18px_-4px_rgba(242,78,30,0.35)]"
      >
        <svg
          viewBox="0 0 181 181"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <path d="M170.091 90.361C170.091 109.776 163.007 128.524 150.168 143.088C137.328 157.651 119.616 167.029 100.354 169.463" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M121.183 121.175C114.011 128.347 104.563 132.793 94.4651 133.748C84.3675 134.702 74.2531 132.106 65.8644 126.405" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M90.361 170.091C70.9459 170.091 52.1979 163.007 37.6344 150.168C23.0709 137.328 13.6928 119.616 11.2594 100.354" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M59.5434 121.175C52.3715 114.003 47.9253 104.555 46.9708 94.4573C46.0163 84.3597 48.6133 74.2453 54.3142 65.8566" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M90.361 10.6307C109.776 10.6307 128.524 17.715 143.088 30.5544C157.651 43.3939 167.029 61.1061 169.463 80.3681" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M121.183 59.5356C128.355 66.7075 132.801 76.1561 133.756 86.2537C134.71 96.3513 132.113 106.466 126.412 114.854" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M10.6307 90.361C10.6307 70.9459 17.715 52.1979 30.5544 37.6344C43.3939 23.0709 61.1061 13.6928 80.3681 11.2594" stroke="#FFFFFF" strokeWidth="21.2614" />
          <path d="M59.5434 59.5356C66.7153 52.3637 76.1639 47.9175 86.2615 46.963C96.3591 46.0085 106.473 48.6054 114.862 54.3064" stroke="#FFFFFF" strokeWidth="21.2614" />
          <circle cx="90.3808" cy="90.3632" r="18" fill="#F24E1E" />
        </svg>
      </div>

      {/* Distinct Warm-Peach Highlighted Frosted Glass Card (clearly separated from client bubbles) */}
      <div className="relative w-full max-w-[390px] overflow-hidden rounded-[16px] border border-[#F24E1E]/32 dark:border-[#F24E1E]/40 bg-gradient-to-br from-[#FFF5F0]/92 via-[#FFE9DF]/85 to-[#FFD1C2]/72 dark:from-[#2C1810]/90 dark:via-[#23140E]/90 dark:to-[#1B110C]/92 backdrop-blur-2xl px-5 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_14px_34px_-14px_rgba(242,78,30,0.22)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75 dark:opacity-45"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(242,78,30,0.08) 100%)",
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A3211] dark:text-[#FFD1C2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F24E1E]" aria-hidden="true" />
            Intent Studios
          </div>
          <p className="mt-2 text-[16px] sm:text-[17px] font-semibold leading-[1.35] tracking-[-0.02em] bg-gradient-to-r from-[#111111] via-[#7A270B] to-[#F24E1E] dark:from-white dark:via-[#FFD1C2] dark:to-[#F24E1E] bg-clip-text text-transparent">
            {headline}
          </p>
          <a
            href="#services-deck"
            className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#111111] dark:text-white underline decoration-[#F24E1E]/60 underline-offset-4 transition-colors hover:text-[#F24E1E] hover:decoration-[#F24E1E]"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

const THREAD_REPLIES: Record<number, { headline: string; ctaLabel?: string }> = {
  // Appears after 2 client messages
  1: {
    headline: "We fix the story first — so visitors know why to buy in 3 seconds.",
    ctaLabel: "See Website & Funnel Design ↓",
  },
  // Appears after 1 client message
  2: {
    headline: "Onboarding shouldn’t lose users. We map every screen to real clarity.",
    ctaLabel: "Explore Product UI/UX ↓",
  },
  // Appears after 3 client messages
  5: {
    headline: "One cohesive studio system across brand, web, product & AI visuals.",
    ctaLabel: "See Branding & AI Content ↓",
  },
  // Appears after 1 client message at the end of the pass
  6: {
    headline: "We hear this every week — senior craft without agency bloat.",
    ctaLabel: "Here’s how we fix it ↓",
  },
};

export function ProblemBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  // Track user manual wheel/touch interaction so auto-scroll yields immediately
  const manualInteractionTimeoutRef = useRef<number | null>(null);
  const isUserScrollingRef = useRef(false);

  const toggleReaction = (id: string) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Observe whether the section is in the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Video-style smooth downward auto-scroll when in view + seamless infinite loop
  useEffect(() => {
    if (!isInView || isHovered) return;
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 34; // Calm, readable video-like scroll cadence

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const scroller = scrollerRef.current;
      const firstSet = firstSetRef.current;

      if (scroller && firstSet && !isUserScrollingRef.current) {
        const loopHeight = firstSet.offsetHeight;
        if (loopHeight > 0) {
          scroller.scrollTop += speedPxPerSec * dt;
          if (scroller.scrollTop >= loopHeight) {
            scroller.scrollTop -= loopHeight;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, isHovered]);

  // Keep seamless wrapping when the user manually scrolls up or down
  const handleManualScroll = () => {
    const scroller = scrollerRef.current;
    const firstSet = firstSetRef.current;
    if (!scroller || !firstSet) return;

    const loopHeight = firstSet.offsetHeight;
    if (loopHeight <= 0) return;

    if (scroller.scrollTop >= loopHeight * 1.5) {
      scroller.scrollTop -= loopHeight;
    }
  };

  const pauseBrieflyForUserInput = () => {
    isUserScrollingRef.current = true;
    if (manualInteractionTimeoutRef.current) {
      window.clearTimeout(manualInteractionTimeoutRef.current);
    }
    manualInteractionTimeoutRef.current = window.setTimeout(() => {
      isUserScrollingRef.current = false;
    }, 1800);
  };

  useEffect(() => {
    return () => {
      if (manualInteractionTimeoutRef.current) {
        window.clearTimeout(manualInteractionTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="problem-section-heading"
      className="relative border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#181817] text-[#111111] dark:text-white py-16 lg:py-0 lg:h-[100svh] lg:max-h-[100svh] lg:flex lg:items-center transition-colors duration-200"
    >
      <div className="intent-container w-full">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Editorial Header */}
          <ScrollReveal className="lg:col-span-5 flex flex-col items-start">
            <h2
              id="problem-section-heading"
              className="type-h2 max-w-[440px] text-[#111111] dark:text-white"
            >
              Hard to trust
              <br />
              is hard to{" "}
              <span className="font-editorial font-normal">buy.</span>
            </h2>

            <p className="type-p2 mt-5 max-w-[430px] text-[#52504C] dark:text-[#A3A09A]">
              Buyers judge in seconds. If your website, app, brand identity, or
              content doesn’t signal quality on sight, most never make it to a
              conversation.
            </p>

            <div className="mt-8">
              <Button href="#services-deck" variant="tertiary" showArrow>
                See how we solve all four
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Column (7 cols): Video-style auto-scrolling + manually scrollable problem thread */}
          <div
            className="lg:col-span-7 relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Rich multi-stop ambient gradient behind the frosted glass dialogue cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[28px] blur-[52px] opacity-85 dark:opacity-35"
              style={{
                background:
                  "radial-gradient(45% 42% at 22% 24%, rgba(242, 78, 30, 0.22) 0%, rgba(255, 209, 194, 0.45) 45%, transparent 100%), radial-gradient(45% 45% at 78% 45%, rgba(158, 199, 227, 0.42) 0%, transparent 100%), radial-gradient(50% 45% at 45% 82%, rgba(234, 230, 245, 0.72) 0%, rgba(252, 230, 212, 0.45) 55%, transparent 100%)",
              }}
            />
            {/* Top fade mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-white via-white/85 dark:from-[#181817] dark:via-[#181817]/85 to-transparent"
            />
            {/* Bottom fade mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-white via-white/90 dark:from-[#181817] dark:via-[#181817]/90 to-transparent"
            />

            <div
              ref={scrollerRef}
              onScroll={handleManualScroll}
              onWheel={pauseBrieflyForUserInput}
              onTouchStart={pauseBrieflyForUserInput}
              aria-label="Common client challenges across websites, funnels, products, branding, AI visuals, and social media"
              className="relative h-[540px] lg:h-[min(78svh,700px)] overflow-y-auto overscroll-contain pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {/* First pass (with Intent Studios replies interleaved at 2, 1, 3, 1 message gaps) */}
              <div ref={firstSetRef} className="space-y-5 pt-8 pb-5">
                {PROBLEM_MESSAGES.map((item, idx) => (
                  <div key={item.id} className="space-y-5">
                    <MessageRow
                      item={item}
                      likedMap={likedMap}
                      onToggleReaction={toggleReaction}
                    />
                    {THREAD_REPLIES[idx] && (
                      <StudioReplyRow
                        headline={THREAD_REPLIES[idx].headline}
                        ctaLabel={THREAD_REPLIES[idx].ctaLabel}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Seamless duplicate pass for continuous video-style downward scroll */}
              <div aria-hidden="true" className="space-y-5 pb-12">
                {PROBLEM_MESSAGES.map((item, idx) => (
                  <div key={`dup-${item.id}`} className="space-y-5">
                    <MessageRow
                      item={item}
                      likedMap={likedMap}
                      onToggleReaction={toggleReaction}
                    />
                    {THREAD_REPLIES[idx] && (
                      <StudioReplyRow
                        headline={THREAD_REPLIES[idx].headline}
                        ctaLabel={THREAD_REPLIES[idx].ctaLabel}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
