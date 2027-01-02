import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ListChecks, Eye, KeyRound } from "lucide-react";
import { Reveal, EnquiryForm } from "@/components/client";
import { PageHead } from "@/components/legal";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Buying assistance, convenient site visits and home-loan & documentation support from TrustBuild Estates — making your property journey simple and stress-free.",
};

const SERVICES = [
  { icon: ListChecks, title: "Buying Assistance", text: "We identify properties that match your requirements — area, lifestyle and budget — whether you want to see what is available near you or need detailed information on specific properties, so you can buy your ideal property with confidence." },
  { icon: Eye, title: "Convenient Site Visits", text: "A few photos can't give you a true feel for a property — you need to visit. We arrange visits to the properties you have shortlisted, so you can assess location and features before you decide." },
  { icon: KeyRound, title: "Home Loan & Documentation Support", text: "Finance and paperwork can be a major hurdle. We explain the paperwork and finance required to buy your home and introduce you to a range of lenders to meet your financing needs." },
];

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Our Services" title={<>Making your property journey <span className="gold-text">simple and stress-free</span></>}
        sub="Finding your perfect property — to live in or as an investment — can be difficult on your own. TrustBuild Estates helps you buy your home, move up the property ladder or find an excellent investment opportunity." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <div className="card-lift h-full rounded-2xl border border-white/10 bg-[#141210] p-7">
              <s.icon className="text-[#c9a24b]" size={30} />
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">{s.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b8ab90]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#f5efe3] sm:text-4xl">Start your property journey <span className="gold-text">today</span></h2>
          <p className="mt-5 leading-relaxed text-[#b8ab90]">
            You've come to the right place. Let us show you the properties we have available that meet your
            criteria, so you can buy with confidence — speak to TrustBuild Estates today and take a step
            closer to your next big investment.
          </p>
          <Link href="/projects" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold">Explore Properties <ArrowRight size={18} /></Link>
        </Reveal>
        <Reveal delay={130}><div id="enquire"><EnquiryForm kind="Consultation" /></div></Reveal>
      </div>
    </div>
  );
}
