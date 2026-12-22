import { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Alex_Brush, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORNEL — Fashion & Luxury",
  description: "Contemporary fashion, gemstone jewellery, and luxury accessories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${alexBrush.variable} ${montserrat.variable}`}
    >
      <body className="font-[family-name:var(--font-sans-accent)] bg-white text-neutral-900 antialiased">
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
