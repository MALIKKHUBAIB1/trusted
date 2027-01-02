"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Reveal, Counter, EnquiryForm } from "@/components/client";
import { TRUST_POINTS } from "@/components/trust";
import { useCms } from "@/components/cms";

export default function About() {
  const { settings, projects: cmsProjects } = useCms();
  const cmsCities = [...new Set(cmsProjects.map((project) => project.city))];
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">{settings.aboutKicker}</p>
          <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-[#f5efe3] sm:text-6xl">
            {settings.aboutTitle}
          </h1>
          <p className="fade-up d2 mt-6 leading-relaxed text-[#b8ab90]">
            {settings.aboutDescription}
          </p>
          <ul className="fade-up d3 mt-7 space-y-3">
            {settings.aboutBullets.split("\n").filter(Boolean).map((x) => (
              <li key={x} className="flex gap-3 text-[#e6dcc4]"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={19} />{x}</li>
            ))}
          </ul>
          <div className="fade-up d4 mt-9 grid grid-cols-3 gap-6 border-t border-white/10 pt-7">
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={cmsProjects.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Sample listings</p></div>
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={cmsCities.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Regions served</p></div>
            <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={4} /></p><p className="mt-1 text-xs text-[#b8ab90]">Property categories</p></div>
          </div>
        </div>
        <Reveal>
          <div className="relative">
            <video src="/logo-animation.mp4" poster="/logo-poster.jpg" autoPlay muted loop playsInline
              className="mx-auto aspect-square w-full max-w-md rounded-3xl object-cover ring-1 ring-[#c9a24b]/40" aria-label="TrustBuild Estates logo animation" />
            <div className="img-zoom relative mx-auto -mt-10 w-4/5 overflow-hidden rounded-3xl border border-[#c9a24b]/30 shadow-2xl">
              <Image src={settings.aboutImage} alt="Premium interior" width={1000} height={640} className="h-56 w-full object-cover" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-8 rounded-3xl border border-[#c9a24b]/20 bg-[#100e0b] p-8 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
        {settings.trustPoints.map((t, i) => {
          const Icon = TRUST_POINTS[i % TRUST_POINTS.length].icon;
          return (
          <Reveal key={t.title} delay={i * 110}>
            <span className="group inline-block"><Icon className="hover-icon text-[#c9a24b]" size={30} /></span>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{t.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#b8ab90]">{t.text}</p>
          </Reveal>
          );
        })}
      </div>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#f5efe3] sm:text-4xl">{settings.aboutApproachTitle}</h2>
          <p className="mt-5 leading-relaxed text-[#b8ab90]">{settings.aboutApproachDescription}</p>
          <Link href="/projects" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold">Explore Projects <ArrowRight size={18} /></Link>
          <p className="mt-5 leading-relaxed text-[#b8ab90]">{settings.aboutNote}</p>
        </Reveal>
        <Reveal delay={130}><div id="enquire"><EnquiryForm kind="Consultation" /></div></Reveal>
      </div>
    </div>
  );
}
