import type { Metadata } from "next";
import { Chakra_Petch } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth/SmoothScrollProvider";

/**
 * Chakra Petch — the single site-wide typeface (self-hosted via next/font).
 * Each role picks its own voice:
 *   300 light — editorial paragraphs
 *   400       — body copy
 *   500       — large list items (toolkit)
 *   600       — labels, sub-heads, display headlines
 *   700       — wordmarks, numerals, the hero
 * Only the upright cuts of those five are loaded here; the sole italic on the
 * site is the 600 label voice, fetched separately so no unused slanted weight ships.
 */
const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-chakra",
  display: "swap",
});

/** 600 italic only — eyebrow/meta annotations (applied via `.label-caps.italic`). */
const chakraItalic = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  variable: "--font-chakra-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ILHAM — Ilham Morsalin",
  description:
    "Ilham Morsalin, Computer Science student building software, interactive experiences, and intelligent systems.",
  openGraph: {
    title: "ILHAM — Ilham Morsalin",
    description:
      "Computer Science student building software, interactive experiences, and intelligent systems.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${chakra.variable} ${chakraItalic.variable} antialiased`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
