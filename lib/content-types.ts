// Shared, preset-independent building blocks for the content system.
//
// The site is a *template*: its engine (components) is fixed, while everything a
// buyer would change — copy, images, colours, fonts — lives in a "preset".
// Every preset returns the same content tree (see `Content` in presets/larissa),
// so the components never need to know which preset is active.
//
// This module holds the small reusable pieces: the language type, the record
// constructors (work/photo/city), the image-path helper, and the visual Theme /
// PresetMeta / BrandFacts types.

export type Lang = "pt" | "en";

// pick: choose a string by the active language. Used everywhere a label differs
// between PT and EN.
export const p = (lang: Lang, pt: string, en: string) =>
  lang === "pt" ? pt : en;

// Image path helper: F("tatuagens", "IMG_3797") -> "/fotos/tatuagens/IMG_3797.png".
// `cat` is a free-form folder name so each preset can point at its own image set
// under /public/fotos. If a file is missing, <Placeholder> falls back to `tone`.
export const F = (cat: string, file: string) => `/fotos/${cat}/${file}.png`;

// Deterministically map an arbitrary key to one image in a small pool. Lets a
// preset ship just a handful of real photos and reuse them across every slot
// (hero slides, work, lens, …) while keeping the same key → same image, so the
// layout stays varied but stable. Used by the demo presets.
export function pooled(pool: string[], key: string): string {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return pool[h % pool.length];
}

// --- Visual theme -------------------------------------------------------
// A preset's palette + type. Applied as CSS custom properties on <html> (see
// lib/preset.tsx) so the same components re-skin instantly. Colours are plain
// hex strings; fonts are CSS variable references (e.g. "var(--font-manrope)").
export type Theme = {
  base: string; // page background
  ink: string; // primary text
  muted: string; // secondary text
  line: string; // hairlines / borders
  accent: string; // primary accent (booking block, underline, dots)
  accent2: string; // secondary accent (e.g. "upcoming" tag)
  feature: string; // dark feature-band background (Lens / Travels / PhotoStrip)
  featureInk: string; // text colour on the feature band
  fontSans: string; // body font CSS var
  fontDisplay: string; // display/title font CSS var
  // Navbar active-page underline style, chosen to match the display font:
  //   draw  → hand-drawn wavy pen stroke (handwritten faces)
  //   line  → thin precise hairline (refined serifs/grotesks)
  //   bar   → bold solid block (condensed poster caps)
  //   serif → hairline with small end ticks (classic serifs)
  //   cursor→ line + terminal-style block (technical/mono)
  underline: "draw" | "line" | "bar" | "serif" | "cursor";
};

// Map a preset Theme to the CSS custom properties the styles read. Kept here
// (not in the client preset provider) so the server layout can inline the same
// variables on <html> for a flash-free first paint.
export function themeVars(theme: Theme): Record<string, string> {
  return {
    "--color-base": theme.base,
    "--color-ink": theme.ink,
    "--color-muted": theme.muted,
    "--color-line": theme.line,
    "--color-accent": theme.accent,
    "--color-accent-2": theme.accent2,
    "--color-feature": theme.feature,
    "--color-feature-ink": theme.featureInk,
    "--font-sans": theme.fontSans,
    "--font-display": theme.fontDisplay,
  };
}

// Site <head> metadata for a preset.
export type PresetMeta = {
  title: string;
  description: string;
};

// Language-independent brand facts shared across both languages of a preset.
export type BrandFacts = {
  name: string;
  instagram: string;
  instagramUrl: string;
  whatsapp: string;
  whatsappUrl: string;
  email: string;
};

// --- Content record types ----------------------------------------------
export type Work = {
  title: string;
  caption: string;
  tone: string;
  miniTone: string;
  img: string;
  miniImg: string;
};

export type Photo = {
  title: string;
  caption: string;
  category: string;
  tone: string;
  img: string;
};

export type City = {
  type: "past" | "future";
  city: string;
  country: string;
  year: string;
  img: string;
  tone: string;
  note: string;
};

// --- Record constructors ------------------------------------------------
export function work(
  lang: Lang,
  ptTitle: string,
  enTitle: string,
  ptCaption: string,
  enCaption: string,
  tone: string,
  miniTone: string,
  img: string,
  miniImg: string,
): Work {
  return {
    title: lang === "pt" ? ptTitle : enTitle,
    caption: lang === "pt" ? ptCaption : enCaption,
    tone,
    miniTone,
    img,
    miniImg,
  };
}

export function photo(
  lang: Lang,
  ptTitle: string,
  enTitle: string,
  ptCaption: string,
  enCaption: string,
  category: string,
  tone: string,
  img: string,
): Photo {
  return {
    title: lang === "pt" ? ptTitle : enTitle,
    caption: lang === "pt" ? ptCaption : enCaption,
    category,
    tone,
    img,
  };
}

export function city(
  lang: Lang,
  type: "past" | "future",
  ptCity: string,
  enCity: string,
  ptCountry: string,
  enCountry: string,
  year: string,
  img: string,
  tone: string,
  ptNote: string,
  enNote: string,
): City {
  return {
    type,
    city: lang === "pt" ? ptCity : enCity,
    country: lang === "pt" ? ptCountry : enCountry,
    year,
    img,
    tone,
    note: lang === "pt" ? ptNote : enNote,
  };
}
