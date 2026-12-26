import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const title = "PharmSync | Pharmacy Inventory & POS Software";
const description = "Explore PharmSync inventory and POS software with demand forecasts from sales history, suggested stock levels, forecasting alerts and lot-level expiry tracking.";

export const metadata: Metadata = {
  title, description,
  openGraph: { title, description, url: "https://anguschik.github.io/pharmacy-website/", siteName: "PharmSync", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={inter.variable}>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    {children}
    <Footer />
  </body></html>;
}
