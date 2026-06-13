"use client";

import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";

/**
 * Text wordmark for the active brand. A tight, letter-spaced set with a small
 * accent dot — distinctive without needing a logo file. Reads the brand name
 * from the active preset so it re-skins with everything else.
 */
export function Wordmark({ className }: { className?: string }) {
  const { brand } = useContent();
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-[0.15em] text-[15px] font-extrabold uppercase leading-none tracking-[0.28em] md:text-[16px]",
        className,
      )}
    >
      {brand.name}
      <span className="text-[var(--color-accent)]">.</span>
    </span>
  );
}
