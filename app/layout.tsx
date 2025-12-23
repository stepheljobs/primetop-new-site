import type { Metadata } from "next";
import { Space_Grotesk, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

// Premium display font for headlines - geometric, bold, distinctive
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Modern, friendly sans-serif for body - not the usual Inter/Roboto
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Primetop | Construction Management Software",
  description:
    "Built by Construction Owners, for Construction Professionals. One platform for bidding, project management, and analytics.",
  keywords: [
    "construction management",
    "project management",
    "construction software",
    "bidding",
    "estimation",
    "field operations",
  ],
  openGraph: {
    title: "Primetop | Construction Management Software",
    description: "Built by Construction Owners, for Construction Professionals",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${outfit.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* Noise texture overlay for premium feel */}
        <div className="noise-overlay" aria-hidden="true" />

        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
