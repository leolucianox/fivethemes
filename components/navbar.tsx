"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "@/components/brand";
import { RollText } from "@/components/ui/roll-text";
import { LangToggle } from "@/components/ui/lang-toggle";
import { useContent } from "@/lib/i18n";
import { usePreset } from "@/lib/preset";
import { cn } from "@/lib/cn";
import type { Theme } from "@/lib/content-types";

/**
 * Active-page underline. The shape is chosen per preset (theme.underline) to
 * match its display font — a hand-drawn stroke for the handwritten face, a crisp
 * hairline for serifs, a bold bar for condensed caps, a terminal block for the
 * technical face, etc. Always drawn in the accent colour; sizing uses `em` so it
 * scales with the link.
 */
function ActiveMark({
  variant,
  strokeWidth = 2.5,
  className,
}: {
  variant: Theme["underline"];
  strokeWidth?: number;
  className?: string;
}) {
  const accent = "var(--color-accent)";
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 10"
      preserveAspectRatio="none"
      fill="none"
      className={cn(
        "pointer-events-none absolute left-0 top-full h-[0.34em] w-full overflow-visible",
        className,
      )}
    >
      {variant === "draw" && (
        <path
          d="M1.5 6 C 22 2.5, 44 8, 66 5 C 88 2, 105 7.5, 118.5 4.5"
          stroke={accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}

      {variant === "line" && (
        <line
          x1="1" y1="6" x2="119" y2="6"
          stroke={accent}
          strokeWidth={Math.max(strokeWidth - 0.7, 1.3)}
          vectorEffect="non-scaling-stroke"
        />
      )}

      {variant === "bar" && (
        <rect x="0" y="3.5" width="120" height="4.5" fill={accent} />
      )}

      {variant === "serif" && (
        <path
          d="M1 6 H119 M1 2.5 V9.5 M119 2.5 V9.5"
          stroke={accent}
          strokeWidth={Math.max(strokeWidth - 0.8, 1.2)}
          vectorEffect="non-scaling-stroke"
        />
      )}

      {variant === "cursor" && (
        <>
          <line
            x1="1" y1="6.5" x2="104" y2="6.5"
            stroke={accent}
            strokeWidth={Math.max(strokeWidth - 0.5, 1.4)}
            vectorEffect="non-scaling-stroke"
          />
          <rect x="109" y="1.5" width="9" height="9" fill={accent}>
            <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="1.1s" repeatCount="indefinite" />
          </rect>
        </>
      )}
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // hidden: tucked above the viewport. Slides up out of view on scroll-down and
  // slides back down into the page on scroll-up — a plain rise/fall, no backdrop.
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { nav } = useContent();
  const { preset } = usePreset();
  const underline = preset.theme.underline;

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false); // always visible near the very top
      } else if (y > lastY.current + 4) {
        setHidden(true); // scrolling down → slides up out of view
      } else if (y < lastY.current - 4) {
        setHidden(false); // scrolling up → slides back down into view
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When the mobile menu is open the bar must stay in view.
  const tucked = hidden && !open;

  return (
    <>
    <header
      className={cn(
        // Solid site-coloured background so the bar reads over any section as it
        // slides in; blends seamlessly with the page at the top.
        "fixed inset-x-0 top-0 z-50 bg-base transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        tucked ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="mx-auto flex max-w-[1680px] items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <a href="/" aria-label="Larissa Wand — início" className="shrink-0">
          <Wordmark />
        </a>

        {/* Desktop menu — larger type, wider spacing */}
        <nav className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-10 text-[13px] font-semibold uppercase tracking-[0.14em]">
            {nav.map((item) => (
              <li key={item.label} className="group">
                <a href={item.href} className="leading-none">
                  <span className="relative inline-block">
                    <RollText text={item.label} duration="duration-[450ms]" />
                    {pathname === item.href && <ActiveMark variant={underline} className="mt-[3px]" />}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <span className="h-4 w-px bg-ink/20" />

          <LangToggle />
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(true)}
          className="text-[12px] font-semibold uppercase tracking-[0.12em] lg:hidden"
        >
          Menu
        </button>
      </div>
    </header>

      {/* Mobile overlay — rendered as a sibling of the header (not inside it)
          so its `fixed inset-0` covers the viewport. A `fixed` element nested in
          the header would be clipped to the header's box because the header uses
          a transform for its hide/reveal animation. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-base px-5 py-5 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Wordmark />
              <button
                onClick={() => setOpen(false)}
                className="text-[12px] font-semibold uppercase tracking-[0.12em]"
              >
                Close
              </button>
            </div>

            <ul className="mt-16 flex flex-col gap-1">
              {nav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                >
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    whileTap={{ scale: 0.96, opacity: 0.6 }}
                    className="title-large block py-1 text-[clamp(2rem,11vw,3.5rem)]"
                  >
                    <span className="relative inline-block">
                      {item.label}
                      {pathname === item.href && (
                        <ActiveMark variant={underline} strokeWidth={4} className="-mt-[0.08em]" />
                      )}
                    </span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-4 border-t border-ink/10 pt-6">
              <LangToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
