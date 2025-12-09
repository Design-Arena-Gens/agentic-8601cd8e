import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AquaPulse Pro | Intelligent Industrial Water Pumps",
  description:
    "AquaPulse Pro is the smart water pump platform engineered for reliable industrial performance, remote monitoring, and energy optimization.",
  metadataBase: new URL("https://agentic-8601cd8e.vercel.app"),
  openGraph: {
    title: "AquaPulse Pro | Intelligent Industrial Water Pumps",
    description:
      "Engineered for precision flow control, remote monitoring, and 24/7 reliability. Discover the future of industrial water management.",
    url: "https://agentic-8601cd8e.vercel.app",
    siteName: "AquaPulse Pro",
    images: [
      {
        url: "https://images.unsplash.com/photo-1586861203921-3f07b90c02d7?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Industrial water pump system with control panel",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AquaPulse Pro | Intelligent Industrial Water Pumps",
    description:
      "Remote diagnostics, predictive maintenance, and 99.98% uptime to keep critical systems running.",
    images: [
      "https://images.unsplash.com/photo-1586861203921-3f07b90c02d7?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  keywords: [
    "industrial water pump",
    "smart pump",
    "remote monitoring",
    "energy efficient pumping",
    "AquaPulse Pro",
    "water management solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
