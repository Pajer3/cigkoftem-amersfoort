import type { Metadata } from "next";
import { Anton, Sansita, Allura, Inter } from "next/font/google";
import "./globals.css";

import LenisProvider from "@/components/LenisProvider";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CartProvider from "@/components/CartProvider";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sansita = Sansita({
  variable: "--font-sansita",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"),
  ),
  title: "wit lof — Gezonde gerechten, bezorgd op de fiets · Amersfoort",
  description:
    "Verse maaltijden met liefde bereid. Online bestellen, razendsnel thuisbezorgd op de elektrische fiets. Kamp 5, Amersfoort.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="nl"
      className={`${anton.variable} ${sansita.variable} ${allura.variable} ${inter.variable}`}
    >
      <body className="bg-creme text-koffie">
        <CartProvider>
          <LenisProvider>
            <Nav />
            <main>{children}</main>
            <Footer />
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  );
}
