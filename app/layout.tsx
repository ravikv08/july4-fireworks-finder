import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0a1a4f",
};

export const metadata: Metadata = {
  title: "USA July 4th Fireworks Finder — America's 250th | Search by ZIP",
  description:
    "Celebrate America's 250th birthday (1776–2026). Find July 4th fireworks near you — search by ZIP for exact launch locations, Google Maps directions, crowd levels, and the top 3 best-view spots for each show.",
  openGraph: {
    title: "🇺🇸 USA July 4th Fireworks Finder — America's 250th Birthday",
    description:
      "1776–2026. Search by ZIP for July 4th fireworks near you — exact locations, directions, crowd data, and best-view spots.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
