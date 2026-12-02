"use client";

import type { ServiceToolLogo, ToolIconKey } from "@/data/service-tools";
import { cn } from "@/lib/utils";

function ToolIconSvg({
  icon,
  color,
}: {
  icon: ToolIconKey;
  color: string;
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {icon === "shopify" && (
        <>
          <path
            d="M17.5 6.5L19 19.5L13 21L5 19L6.6 7.5C6.6 7.5 8.5 7 9.5 6.8C9.8 5 11 3.5 12.6 3.5C13.6 3.5 14.3 4.1 14.7 4.9C15.5 5 17.5 6.5 17.5 6.5Z"
            fill={color}
          />
          <path
            d="M11.2 10.6C10.5 10.6 10 11 10 11.6C10 12.6 12.6 12.6 12.6 14.4C12.6 15.5 11.7 16.2 10.4 16.2C9.6 16.2 8.9 15.9 8.5 15.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      )}
      {icon === "framer" && (
        <path
          d="M5 3H19V9H12L19 15H12V21L5 15V9H12L5 3Z"
          fill={color}
        />
      )}
      {icon === "figma" && (
        <>
          <path d="M9 3H12V9H9C7.34 9 6 7.66 6 6C6 4.34 7.34 3 9 3Z" fill={color} />
          <path d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z" fill={color} fillOpacity="0.7" />
          <path d="M9 9H12V15H9C7.34 15 6 13.66 6 12C6 10.34 7.34 9 9 9Z" fill={color} fillOpacity="0.85" />
          <circle cx="15" cy="12" r="3" fill={color} fillOpacity="0.55" />
          <path d="M9 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 9 15Z" fill={color} fillOpacity="0.65" />
        </>
      )}
      {icon === "nextjs" && (
        <>
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.1" />
          <path
            d="M8.5 15.5V8.5L16 17.5M15.5 8.5V13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {icon === "webflow" && (
        <path
          d="M20 7L16.4 17H13.2L14.7 12.2H14.6C13.4 14.5 11.4 16.2 8.7 17H5.5L8.9 7H11.9L10.3 11.9H10.4C11.7 9.9 13.4 7.8 15.9 7H20Z"
          fill={color}
        />
      )}
      {icon === "react" && (
        <>
          <circle cx="12" cy="12" r="2.2" fill={color} />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke={color} strokeWidth="1.7" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke={color}
            strokeWidth="1.7"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke={color}
            strokeWidth="1.7"
          />
        </>
      )}
      {icon === "vercel" && <path d="M12 4L21 19H3L12 4Z" fill={color} />}
      {icon === "tailwind" && (
        <path
          d="M7.5 10C8.3 7.5 10 6.5 12.2 6.5C15.2 6.5 15.8 8.7 17.3 9C18.3 9.2 19.2 8.8 20 7.9C19.2 10.4 17.5 11.4 15.3 11.4C12.3 11.4 11.7 9.2 10.2 8.9C9.2 8.7 8.3 9.1 7.5 10ZM4 15.6C4.8 13.1 6.5 12.1 8.7 12.1C11.7 12.1 12.3 14.3 13.8 14.6C14.8 14.8 15.7 14.4 16.5 13.5C15.7 16 14 17 11.8 17C8.8 17 8.2 14.8 6.7 14.5C5.7 14.3 4.8 14.7 4 15.6Z"
          fill={color}
        />
      )}
      {icon === "linear" && (
        <>
          <circle cx="12" cy="12" r="9" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
          <path d="M6.5 13.5L10.5 17.5M5.8 10.2L13.8 18.2M8.2 7.5L16.5 15.8" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {icon === "typescript" && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill={color} />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            TS
          </text>
        </>
      )}
      {icon === "storybook" && (
        <>
          <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" fill={color} />
          <path
            d="M14.5 9.2C14.5 8.1 13.4 7.5 12.1 7.5C10.8 7.5 9.8 8.2 9.8 9.3C9.8 11.4 14.6 11.1 14.6 14C14.6 15.4 13.5 16.4 12 16.4C10.5 16.4 9.4 15.5 9.3 14.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      {icon === "notion" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" stroke={color} strokeWidth="2" />
          <path d="M8.5 15.5V8.5L15.5 15.5V8.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {icon === "maze" && (
        <path
          d="M4 16L8.5 8L12 13.5L15.5 8L20 16"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {(icon === "illustrator" ||
        icon === "indesign" ||
        icon === "photoshop" ||
        icon === "aftereffects" ||
        icon === "premiere" ||
        icon === "lightroom") && (
        <>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.5"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.9"
          />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill={color}
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {icon === "illustrator"
              ? "Ai"
              : icon === "indesign"
              ? "Id"
              : icon === "photoshop"
              ? "Ps"
              : icon === "aftereffects"
              ? "Ae"
              : icon === "premiere"
              ? "Pr"
              : "Lr"}
          </text>
        </>
      )}
      {icon === "typography" && (
        <path
          d="M5 18L10.5 6H13.5L19 18M7.5 14H16.5"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {icon === "packaging" && (
        <>
          <path
            d="M12 3.5L19.5 7.5V16.5L12 20.5L4.5 16.5V7.5L12 3.5Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M4.5 7.5L12 11.5L19.5 7.5M12 11.5V20.5" stroke={color} strokeWidth="1.8" />
        </>
      )}
      {icon === "guidelines" && (
        <>
          <rect x="4" y="4" width="7" height="7" rx="1.5" fill={color} />
          <rect x="13" y="4" width="7" height="7" rx="1.5" fill={color} fillOpacity="0.4" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" fill={color} fillOpacity="0.4" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" fill={color} />
        </>
      )}
      {icon === "midjourney" && (
        <path
          d="M4 17C7 15 9.5 11.5 11.5 6C13.5 10.5 15.5 13.5 19.5 15.5C15.5 16 12.5 17 9 18.5C7 17.8 5.5 17.3 4 17Z"
          fill={color}
        />
      )}
      {icon === "runway" && (
        <>
          <rect x="4" y="5" width="16" height="14" rx="3" stroke={color} strokeWidth="2" />
          <path d="M10 9.5L15.5 12L10 14.5V9.5Z" fill={color} />
        </>
      )}
      {icon === "davinci" && (
        <>
          <circle cx="12" cy="7.5" r="3.2" fill={color} />
          <circle cx="8" cy="14.5" r="3.2" fill={color} fillOpacity="0.7" />
          <circle cx="16" cy="14.5" r="3.2" fill={color} fillOpacity="0.45" />
        </>
      )}
    </svg>
  );
}

/**
 * Bare logo item matching the homepage Taffy marquee 1:1:
 * - Zero card/box/pill background around the logo itself
 * - 44px top padding reserved for floating glossy dark tooltip pill ABOVE the item
 * - Rest: grayscale + opacity 0.45 -> Hover: full brand color + opacity 1 + glossy pill above
 * - Supports icon + word ("both"), icon-only ("icon"), word-only ("word"), or custom logoSrc
 */
function BareToolLogoItem({ item }: { item: ServiceToolLogo }) {
  const mode = item.display ?? "both";
  const showIcon = !item.logoSrc && Boolean(item.icon) && mode !== "word";
  const showLabel = !item.logoSrc && Boolean(item.label) && mode !== "icon";

  return (
    <li
      tabIndex={0}
      className="group/logo relative flex w-[200px] shrink-0 flex-col items-center pt-[44px] cursor-default select-none focus-visible:outline-2 focus-visible:outline-[#F24E1E] rounded-[12px]"
    >
      {/* Floating Glossy Dark Tooltip Pill — directly ABOVE the item */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[-60px] right-[-60px] z-20 flex h-[32px] items-center justify-center overflow-visible"
      >
        <div
          className={cn(
            "inline-flex h-[32px] items-center gap-[7px] rounded-full border border-[#0A0A0A] pl-[4px] pr-[12px]",
            "opacity-0 translate-y-[14px] scale-[0.96]",
            "transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover/logo:opacity-100 group-hover/logo:translate-y-[8px] group-hover/logo:scale-100",
            "group-focus-visible/logo:opacity-100 group-focus-visible/logo:translate-y-[8px] group-focus-visible/logo:scale-100"
          )}
          style={{
            background: "linear-gradient(rgb(44, 44, 44) 0%, rgb(21, 21, 21) 100%)",
            boxShadow:
              "rgba(255, 255, 255, 0.16) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.25) 0px 1px 2px 0px, rgba(0, 0, 0, 0.4) 0px 8px 16px -8px",
          }}
        >
          <span
            className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full"
            style={{
              background: "linear-gradient(#FF7043 0%, #F24E1E 100%)",
              boxShadow: "rgba(255, 255, 255, 0.18) 0px 1px 0px 0px inset",
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1.5L9 8.5H1L5 1.5Z" fill="#FFFFFF" />
            </svg>
          </span>
          <span className="whitespace-nowrap text-[13px] font-medium leading-none tracking-[-0.01em] text-white">
            {item.tooltip}
          </span>
        </div>
      </div>

      {/* Bare transparent hit plate (200px × 72px, zero border/background) */}
      <div className="flex h-[72px] w-[200px] items-center justify-center px-[20px]">
        <div
          className={cn(
            "flex h-[32px] w-[160px] items-center justify-center gap-2.5",
            "grayscale opacity-[0.45]",
            "transition-[filter,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover/logo:grayscale-0 group-hover/logo:opacity-100",
            "group-focus-visible/logo:grayscale-0 group-focus-visible/logo:opacity-100"
          )}
        >
          {item.logoSrc ? (
            <img
              src={item.logoSrc}
              alt={item.label ?? item.tooltip}
              width={160}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-[32px] w-auto max-w-[160px] object-contain"
            />
          ) : (
            <>
              {showIcon && item.icon && (
                <ToolIconSvg icon={item.icon} color={item.accentColor} />
              )}
              {showLabel && (
                <span className="text-[17px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#F5F5F5] whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </li>
  );
}

interface ServiceLogoMarqueeProps {
  items: ServiceToolLogo[];
  ariaLabel?: string;
}

/**
 * Single-line tool & craft marquee placed immediately after the hero on every service page.
 * Uses the exact same animation, monochrome-to-color hover reveal, glossy tooltip pill,
 * and edge fade masks as the homepage LogoMarqueeSection, in a single horizontal row.
 */
export function ServiceLogoMarquee({
  items,
  ariaLabel = "Tools and platforms we work with",
}: ServiceLogoMarqueeProps) {
  const loopItems = [...items, ...items];

  return (
    <section
      aria-label={ariaLabel}
      className="relative overflow-x-clip bg-white dark:bg-[#111111] px-6 pt-2 pb-14 sm:px-8 lg:px-12 lg:pb-20 transition-colors duration-200"
    >
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center">
        <div
          className="group/row relative flex h-[116px] w-full overflow-x-clip"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
          }}
        >
          <ul className="m-0 flex w-max list-none items-end gap-[16px] p-0 will-change-transform animate-marquee-left group-hover/row:[animation-play-state:paused]">
            {loopItems.map((item, idx) => (
              <BareToolLogoItem key={`${item.id}-${idx}`} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
