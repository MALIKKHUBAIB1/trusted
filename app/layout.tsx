import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import "./globals.css";
import { Header, Footer, StickyCTA, IntroPreloader, EnquireTab, BackToTop, ScrollProgress } from "@/components/client";

// Headings: Futura (system, if available) with Jost as the closest free geometric Futura alternative.
const display = Jost({ subsets: ["latin"], variable: "--font-jost", weight: ["400", "500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "TrustBuild Estates — Building Trust, Creating Homes", template: "%s | TrustBuild Estates" },
  description: "Residential, commercial, plots and investment opportunities across Chandigarh, Mohali and East Delhi. Verified options, transparent process, end-to-end assistance.",
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    title: "TrustBuild Estates — Building Trust, Creating Homes",
    description: "Homes, commercial spaces and plots across Chandigarh, Mohali and East Delhi.",
    images: ["/logo-poster.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("tb-theme");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();` }} />
      </head>
      <body>
        <ScrollProgress />
        <IntroPreloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCTA />
        <EnquireTab />
        <BackToTop />
      </body>
    </html>
  );
}
