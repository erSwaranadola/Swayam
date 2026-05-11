import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Swayam Initiative — Young people building meaningful change together",
  description:
    "A cinematic, youth-led movement for inclusion, leadership, and grassroots impact — immersive journeys, global chapters, lived stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[var(--swayam-surface)] font-[family-name:var(--font-body)] antialiased text-[var(--swayam-ink)]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
