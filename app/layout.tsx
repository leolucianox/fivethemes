import type { Metadata } from "next";
import {
  Manrope,
  Space_Grotesk,
  Cormorant_Garamond,
  Fraunces,
  Bebas_Neue,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { PresetProvider } from "@/lib/preset";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PresetSwitcher } from "@/components/ui/preset-switcher";
import { defaultPreset } from "@/lib/presets";
import { themeVars } from "@/lib/content-types";

// Body face (default for every preset).
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

// Baby Doll — chunky handwritten display face (Denise Bentulan). Larissa preset.
const babydoll = localFont({
  src: "../fonts/babydoll/BabyDoll.ttf",
  variable: "--font-babydoll",
  display: "swap",
  fallback: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
});

// Display faces used by the other presets. Each is exposed as a CSS variable and
// selected by a preset's theme.fontDisplay — chosen to match each aesthetic:
//   Space Grotesk → devfolio (technical), Cormorant → atelier (refined editorial),
//   Fraunces → fogo (warm organic serif), Bebas Neue → pulse (club poster caps).
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-fraunces",
  display: "swap",
});
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

// Head metadata comes from the build-time default preset.
export const metadata: Metadata = {
  title: defaultPreset.meta.title,
  description: defaultPreset.meta.description,
};

const fontVars = [
  manrope.variable,
  babydoll.variable,
  spaceGrotesk.variable,
  cormorant.variable,
  fraunces.variable,
  bebas.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Inline the default preset's theme on <html> so the first paint is already
  // themed (no flash). The client PresetProvider re-applies on hydration and on
  // every live switch.
  const initialTheme = themeVars(defaultPreset.theme) as React.CSSProperties;

  return (
    // Font variables live on <html> alongside the inlined theme so that
    // --font-display (which references e.g. var(--font-babydoll)) resolves at the
    // same level it's declared — otherwise the reference is invalid on <html> and
    // every title silently falls back to the system sans.
    <html lang="pt-BR" className={fontVars} style={initialTheme}>
      <body>
        <PresetProvider>
          <LanguageProvider>
            <SmoothScroll>{children}</SmoothScroll>
            <PresetSwitcher />
          </LanguageProvider>
        </PresetProvider>
      </body>
    </html>
  );
}
