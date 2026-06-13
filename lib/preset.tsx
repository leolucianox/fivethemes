"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { defaultPreset, getPreset, presets, type Preset } from "@/lib/presets";
import { themeVars, type Theme } from "@/lib/content-types";

type PresetState = {
  preset: Preset;
  presetId: string;
  setPreset: (id: string) => void;
  presets: Preset[];
};

const PresetContext = createContext<PresetState | null>(null);

const STORAGE_KEY = "lw-preset";

// When the live switcher is disabled (production), ignore any previously stored
// choice so the deploy always honours NEXT_PUBLIC_PRESET / the default.
const SWITCHER_ENABLED = process.env.NEXT_PUBLIC_SHOW_SWITCHER !== "false";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const vars = themeVars(theme);
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
}

export function PresetProvider({ children }: { children: React.ReactNode }) {
  // Start from the build-time default so SSR and first paint agree.
  const [presetId, setPresetId] = useState<string>(defaultPreset.id);

  // Restore a previously chosen preset (live switcher) on mount — only while the
  // switcher is enabled, so production deploys stay pinned to their default.
  useEffect(() => {
    if (!SWITCHER_ENABLED) return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved !== presetId && getPreset(saved).id === saved) {
      setPresetId(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const preset = useMemo(() => getPreset(presetId), [presetId]);

  // Apply colours + fonts and persist the choice whenever the preset changes.
  useEffect(() => {
    applyTheme(preset.theme);
    window.localStorage.setItem(STORAGE_KEY, preset.id);
    document.title = preset.meta.title;
  }, [preset]);

  const setPreset = useCallback((id: string) => setPresetId(id), []);

  const value = useMemo<PresetState>(
    () => ({ preset, presetId: preset.id, setPreset, presets }),
    [preset, setPreset],
  );

  return (
    <PresetContext.Provider value={value}>{children}</PresetContext.Provider>
  );
}

export function usePreset() {
  const ctx = useContext(PresetContext);
  if (!ctx) throw new Error("usePreset must be used within a PresetProvider");
  return ctx;
}
