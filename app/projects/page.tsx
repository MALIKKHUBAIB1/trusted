import type { Metadata } from "next";
import Listing from "@/components/listing";
import { SAMPLE_NOTE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects & Properties",
  description: "Sample residential, commercial and plot listings across Greater Noida, YEIDA and Noida by TrustBuild Estates. Price on request.",
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">Our Portfolio</p>
      <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-[#f5efe3] sm:text-6xl">
        Projects & <span className="gold-text">Properties</span>
      </h1>
      <p className="fade-up d2 mt-4 max-w-2xl leading-relaxed text-[#b8ab90]">
        Residential, commercial and plot opportunities across Greater Noida, YEIDA and Noida. {SAMPLE_NOTE}
      </p>
      <div className="gold-line rule-draw mt-7 w-40" />
      <div className="mt-10"><Listing /></div>
    </section>
  );
}
