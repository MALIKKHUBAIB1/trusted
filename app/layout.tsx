import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer, StickyCTA, IntroPreloader, EnquireTab, BackToTop } from "@/components/client";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700", "800"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "TrustBuild Estates — Building Trust, Creating Homes", template: "%s | TrustBuild Estates" },
  description: "Residential, commercial, plots and investment opportunities across Greater Noida, YEIDA and Noida. Verified options, transparent process, end-to-end assistance.",
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    title: "TrustBuild Estates — Building Trust, Creating Homes",
    description: "Homes, commercial spaces and plots across Greater Noida, YEIDA and Noida.",
    images: ["/logo-poster.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <IntroPreloader />
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyCTA />
        <EnquireTab />
        <BackToTop />
      </body>
    </html>
  );
}
