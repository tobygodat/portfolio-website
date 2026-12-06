import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { site } from "@/content/site";
import { DialecticMonograph } from "./DialecticMonograph";
import "./dialectic.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dia-display",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dia-serif",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-dia-mono",
});

export const metadata: Metadata = {
  title: `${site.name} — Nocturne Dialectic Monograph`,
  description:
    "Nocturnal philosophical salon and classical critical-edition portfolio mockup for Toby Godat (CS + Math @ Georgia Tech, AI safety, systems, and mechanistic interpretability).",
};

export default function DialecticMockupPage() {
  const fontClassName = `${cormorant.variable} ${newsreader.variable} ${plexMono.variable}`;
  return <DialecticMonograph fontClassName={fontClassName} />;
}
