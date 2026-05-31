import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "Arief Nur Misuari — Embedded Systems & IoT Engineer",
    template: "%s · Arief Nur Misuari",
  },
  description: site.tagline,
  keywords: [
    "Embedded Systems Engineer",
    "Firmware Engineer",
    "IoT",
    "ESP32",
    "STM32",
    "nRF52",
    "FreeRTOS",
    "Zephyr",
    "PCB Design",
    "KiCad",
    "Arief Nur Misuari",
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  openGraph: {
    type: "website",
    title: "Arief Nur Misuari — Embedded Systems & IoT Engineer",
    description: site.tagline,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arief Nur Misuari — Embedded Systems & IoT Engineer",
    description: site.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
