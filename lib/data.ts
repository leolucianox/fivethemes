// Backwards-compatible facade over the preset system.
//
// Historically all content lived here. It now lives in lib/presets/* (one file
// per "skin"). This module re-exports the active preset's pieces so existing
// imports — `getContent`, `brand`, and the `Work`/`City`/`Photo`/`Lang` types —
// keep working unchanged. New code should prefer `useContent()` (which is
// preset-aware and reactive to the live switcher).

import { defaultPreset } from "@/lib/presets";

export type { Lang, Work, Photo, City } from "@/lib/content-types";
export type { Content } from "@/lib/presets/larissa";

// Default-preset brand facts (used for SSR/metadata). The live, preset-aware
// brand is available through useContent().brand.
export const brand = defaultPreset.brand;

// Default-preset content. Components should use useContent() instead, which
// resolves the *active* preset; this remains for any direct/SSR use.
export function getContent(lang: import("@/lib/content-types").Lang) {
  return defaultPreset.content(lang);
}
