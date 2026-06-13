"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePreset } from "@/lib/preset";
import { cn } from "@/lib/cn";

/**
 * Live demo theme switcher — cycles the whole site (content + colours + fonts)
 * between the available presets. This is the "sell-itself" piece: a buyer can
 * preview every skin in one tab.
 *
 * Hidden in production by setting NEXT_PUBLIC_SHOW_SWITCHER="false". Visible
 * otherwise. Remove the <PresetSwitcher /> from app/layout.tsx to drop it
 * entirely.
 */
const ENABLED = process.env.NEXT_PUBLIC_SHOW_SWITCHER !== "false";

export function PresetSwitcher() {
  const { preset, presets, setPreset } = usePreset();
  const [open, setOpen] = useState(false);

  if (!ENABLED) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[60] print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 w-[260px] overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-1.5 shadow-2xl backdrop-blur-md"
          >
            <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/40">
              Demo · escolha um tema
            </p>
            <ul className="flex flex-col">
              {presets.map((pr) => {
                const active = pr.id === preset.id;
                return (
                  <li key={pr.id}>
                    <button
                      onClick={() => setPreset(pr.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                        active ? "bg-black text-white" : "text-black/80 hover:bg-black/5",
                      )}
                    >
                      <span
                        className="size-4 shrink-0 rounded-full border border-black/10"
                        style={{
                          background: `linear-gradient(135deg, ${pr.theme.accent} 0 50%, ${pr.theme.feature} 50% 100%)`,
                        }}
                      />
                      <span className="text-[12px] font-semibold leading-tight">
                        {pr.label}
                      </span>
                      {active && (
                        <span className="ml-auto text-[9px] uppercase tracking-[0.12em] opacity-70">
                          ativo
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-full border border-black/10 bg-white/95 py-2.5 pl-2.5 pr-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-black shadow-xl backdrop-blur-md transition-transform hover:scale-[1.03]"
        aria-label="Trocar tema da demo"
      >
        <span
          className="size-5 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${preset.theme.accent} 0 50%, ${preset.theme.feature} 50% 100%)`,
          }}
        />
        Temas
        <span className={cn("text-[8px] transition-transform", open && "rotate-180")}>
          ▲
        </span>
      </button>
    </div>
  );
}
