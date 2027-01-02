import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/client";
import { PageHead } from "@/components/legal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Locations",
  description: "Explore properties in Chandigarh, Mohali and East Delhi with TrustBuild Estates — find the right property in your preferred neighbourhood.",
};

const AREAS = [
  { name: "Chandigarh", title: "Explore properties in Chandigarh", text: "A planned city with wide roads, sectors, parks and amenities. If you are looking for a house or flat to live in — or an investment — take a look at the range of properties available here." },
  { name: "Mohali", title: "Discover opportunities in Mohali", text: "Planned sectors, IT parks and wide avenues next to Chandigarh, with plots, villas, apartments and commercial options — increasingly attractive to buyers and investors." },
  { name: "East Delhi", title: "Find your ideal property in East Delhi", text: "Established housing, shops, schools and metro connectivity across the Yamuna. Consider what type of house or flat you would like to buy, and see what is available." },
];

export default function Locations() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Explore Our Locations" title={<>Find the right property in your <span className="gold-text">preferred neighbourhood</span></>}
        sub="Browse properties in our key locations — Chandigarh, Mohali and East Delhi — and consider what it would be like to live in each one, whether you want a family house, a city apartment or an investment property." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {AREAS.map((a, i) => (
          <Reveal key={a.name} delay={i * 120}>
            <div className="card-lift flex h-full flex-col rounded-2xl border border-white/10 bg-[#141210] p-7">
              <MapPin className="text-[#c9a24b]" size={30} />
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">{a.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#b8ab90]">{a.text}</p>
              <Link href={`/projects?city=${encodeURIComponent(a.name)}`} className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#ecd28a]">
                {projects.filter((p) => p.city === a.name).length} sample listings <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14">
        <div className="rounded-3xl border border-[#c9a24b]/30 bg-[#100e0b] px-6 py-10 text-center">
          <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">Ready to find your perfect property?</p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#b8ab90]">Explore Chandigarh, Mohali and East Delhi listings today. Start your search with TrustBuild Estates and take the next step towards your real-estate goals.</p>
          <Link href="/projects" className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold">Browse Listings <ArrowRight size={18} /></Link>
        </div>
      </Reveal>
    </div>
  );
}
