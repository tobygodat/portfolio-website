import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { SublimeClient } from "./SublimeClient";
import "./sublime.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-sub-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sub-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-sub-mono",
});

export const metadata: Metadata = {
  title: "Toby Godat — Edition I: Der Wanderer",
  description:
    "Romantic Sublime × Anthropic Editorial portfolio mockup for Toby Godat (CS + Math @ Georgia Tech | Part-Time SWE @ WWT).",
};

export default function SublimeMockupPage() {
  return (
    <div
      data-mockup-bleed="sublime"
      className={`sub-root ${newsreader.variable} ${jakarta.variable} ${plexMono.variable}`}
      id="sub-top"
    >
      <SublimeClient />
    </div>
  );
}
