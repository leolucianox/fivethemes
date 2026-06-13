// The Preset contract. A preset is a complete, swappable "skin" for the template:
// it bundles head metadata, the visual theme (colours + fonts) and the full
// bilingual content tree. The components read whichever preset is active; nothing
// else needs to change to repurpose the whole site.

import type { Lang, Theme, PresetMeta, BrandFacts } from "@/lib/content-types";
import type { Content } from "./larissa";

export type Preset = {
  id: string; // url/storage key, e.g. "larissa"
  label: string; // human label shown in the live switcher
  meta: PresetMeta;
  theme: Theme;
  brand: BrandFacts;
  content: (lang: Lang) => Content;
};

// Re-export the canonical content shape so other presets can annotate against it.
export type { Content } from "./larissa";
