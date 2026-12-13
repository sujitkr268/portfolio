import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AosProvider from "@/components/AosProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Sujit Kumar | Full-Stack & Applied AI Engineer",
  description:
    "Developer portfolio of Sujit Kumar (SUJIT.DEV / @sujitkr268) — Full-Stack & Applied AI Engineer building fast, reactive web applications and intelligent agentic pipelines from Durgapur, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#08090A] text-[#F7F8F8] antialiased selection:bg-[#5E6AD2]/30 selection:text-[#F7F8F8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#5E6AD2] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-motion-lab-grid"
        />
        <SmoothScroll>
          <AosProvider>{children}</AosProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
