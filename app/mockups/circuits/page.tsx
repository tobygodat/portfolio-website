import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { site } from "@/content/site";
import { CircuitsMonograph } from "./CircuitsMonograph";
import "./circuits.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--cir-font-serif",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--cir-font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--cir-font-mono",
});

export const metadata: Metadata = {
  title: `${site.name} — Transformer Circuits Monograph`,
  description:
    "Mechanistic interpretability monograph portfolio for Toby Godat: interactive attribution graph, systems artifacts, CoT faithfulness notes, and philosophical theses.",
  alternates: { canonical: "/mockups/circuits" },
};

export default function CircuitsMockupPage() {
  const fontClassName = `${sourceSerif.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`;
  return <CircuitsMonograph fontClassName={fontClassName} />;
}
