import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Reveal, Counter, EnquiryForm } from "@/components/client";
import { TRUST_POINTS } from "@/components/trust";
import { projects, cities, aboutImage } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "TrustBuild Estates — a real-estate consultancy for Greater Noida, YEIDA and Noida. Building Trust, Creating Homes.",
};

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">About TrustBuild Estates</p>
          <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-[#f5efe3] sm:text-6xl">
            Building Trust,<br /><span className="gold-text">Creating Homes</span>
          </h1>
          <p className="fade-up d2 mt-6 leading-relaxed text-[#b8ab90]">
            TrustBuild Estates is a property consultancy focused on Greater Noida, the YEIDA region and Noida.
            We help families, businesses and investors navigate residential, commercial and plot opportunities with
            verified information and a transparent process — because a property decision is too important for guesswork.
          </p>
          <ul className="fade-up d3 mt-7 space-y-3">
            {["Verified, authority-approved options", "Transparent pricing and documentation", "Local, on-ground market expertise", "End-to-end support till registry & handover"].map((x) => (
              <li key={x} className="flex gap-3 text-[#e6dcc4]"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={19} />{x}</li>
            ))}
          </ul>
          <div className="fade-up d4 mt-9 grid grid-cols-3 gap-6 border-t border-white/10 pt-7">
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={projects.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Sample listings</p></div>
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={cities.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Regions served</p></div>
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={4} /></p><p className="mt-1 text-xs text-[#b8ab90]">Property categories</p></div>
          </div>
        </div>
        <Reveal>
          <div className="relative">
            <video src="/logo-animation.mp4" poster="/logo-poster.jpg" autoPlay muted loop playsInline
              className="mx-auto aspect-square w-full max-w-md rounded-3xl object-cover ring-1 ring-[#c9a24b]/40" aria-label="TrustBuild Estates logo animation" />
            <div className="img-zoom group relative mx-auto -mt-10 w-4/5 overflow-hidden rounded-3xl border border-[#c9a24b]/30 shadow-2xl">
              <Image src={aboutImage} alt="Premium interior" width={1000} height={640} className="h-56 w-full object-cover" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-8 rounded-3xl border border-[#c9a24b]/20 bg-[#100e0b] p-8 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
        {TRUST_POINTS.map((t, i) => (
          <Reveal key={t.title} delay={i * 110}>
            <span className="group inline-block"><t.icon className="hover-icon text-[#c9a24b]" size={30} /></span>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{t.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#b8ab90]">{t.text}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#f5efe3] sm:text-4xl">Our approach is simple: <span className="gold-text">documents first, decisions second</span></h2>
          <p className="mt-5 leading-relaxed text-[#b8ab90]">
            Every recommendation starts with approvals, title and total cost — not brochures. We show you the
            trade-offs of each option, arrange guided site visits, and stay with you through negotiation,
            loan assistance, documentation and handover. And we never promise returns: property is a long-term
            decision, and our job is to make it an informed one.
          </p>
          <Link href="/projects" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold">Explore Projects <ArrowRight size={18} /></Link>
          <p className="mt-5 text-xs text-[#b8ab90]/80">Company registration, office address and team profiles will be published here at launch.</p>
        </Reveal>
        <Reveal delay={130}><div id="enquire"><EnquiryForm kind="Consultation" /></div></Reveal>
      </div>
    </div>
  );
}
