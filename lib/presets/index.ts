// Preset registry — the single place that lists every available "skin" and
// decides which one is active by default.
//
// Swap the whole site by either:
//   • setting NEXT_PUBLIC_PRESET=<id> (build-time / no-flash default), or
//   • picking one in the live switcher (client-side, persisted in localStorage).
//
// To add a new skin: create lib/presets/<id>.ts exporting { meta, theme, brand,
// content }, then add one line to `presets` below.

import type { Preset } from "./types";
import * as larissa from "./larissa";
import * as atelier from "./atelier";
import * as pulse from "./pulse";
import * as fogo from "./fogo";
import * as devfolio from "./devfolio";

function toPreset(
  id: string,
  label: string,
  mod: {
    meta: Preset["meta"];
    theme: Preset["theme"];
    brand: Preset["brand"];
    content: Preset["content"];
  },
): Preset {
  return { id, label, meta: mod.meta, theme: mod.theme, brand: mod.brand, content: mod.content };
}

// Order here is the order shown in the live switcher.
export const presets: Preset[] = [
  toPreset("larissa", "Larissa · Tattoo & Ocean", larissa),
  toPreset("atelier", "Atelier · Architecture", atelier),
  toPreset("pulse", "Pulse · DJ / Music", pulse),
  toPreset("fogo", "Fogo · Chef / Restaurant", fogo),
  toPreset("devfolio", "Devfolio · Web Developer", devfolio),
];

export const presetMap: Record<string, Preset> = Object.fromEntries(
  presets.map((pr) => [pr.id, pr]),
);

// Build-time default. Falls back to the first preset if the env id is unknown.
const ENV_ID = process.env.NEXT_PUBLIC_PRESET;
export const defaultPreset: Preset =
  (ENV_ID && presetMap[ENV_ID]) || presets[0];

export function getPreset(id: string | null | undefined): Preset {
  return (id && presetMap[id]) || defaultPreset;
}

export type { Preset } from "./types";
