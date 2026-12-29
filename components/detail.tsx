"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, Play, Download, Calculator, Expand } from "lucide-react";
import type { Project } from "@/lib/data";

export function Gallery({ p }: { p: Project }) {
  const [open, setOpen] = useState(-1);
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <button onClick={() => setOpen(0)} className="img-zoom relative h-72 overflow-hidden rounded-3xl sm:col-span-2 sm:h-[460px]">
          <Image src={p.gallery[0]} alt={p.name} fill sizes="(max-width:768px) 100vw, 66vw" className="kenburns object-cover" priority />
          <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-[#ecd28a]"><Expand size={14} /> View Gallery</span>
        </button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          {p.gallery.slice(1, 3).map((g, i) => (
            <button key={g} onClick={() => setOpen(i + 1)} className="img-zoom relative h-36 overflow-hidden rounded-3xl sm:h-[224px]">
              <Image src={g} alt={`${p.name} view ${i + 2}`} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
        {p.gallery.map((g, i) => (
          <button key={g + i} onClick={() => setOpen(i)} className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition hover:ring-[#c9a24b]">
            <Image src={g} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>
      {open >= 0 && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/94 p-4" onClick={() => setOpen(-1)}>
          <button className="absolute right-5 top-5 rounded-full border border-[#c9a24b]/50 p-2.5 text-[#ecd28a]" aria-label="Close"><X /></button>
          <button className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#c9a24b]/50 p-2.5 text-[#ecd28a] sm:left-6" aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + p.gallery.length) % p.gallery.length); }}><ChevronLeft /></button>
          <div className="relative h-[76vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={p.gallery[open]} alt={p.name} fill sizes="100vw" className="rounded-2xl object-contain" />
            <p className="absolute -bottom-9 left-0 text-sm text-[#b8ab90]">{open + 1} / {p.gallery.length} · Sample imagery</p>
          </div>
          <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#c9a24b]/50 p-2.5 text-[#ecd28a] sm:right-6" aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % p.gallery.length); }}><ChevronRight /></button>
        </div>
      )}
    </div>
  );
}

export function VirtualTour({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-gold flex items-center gap-2 rounded-full px-6 py-3 font-bold"><Play size={18} /> Virtual Tour</button>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/94 p-4" onClick={() => setOpen(false)}>
          <button className="absolute right-5 top-5 rounded-full border border-[#c9a24b]/50 p-2.5 text-[#ecd28a]" aria-label="Close"><X /></button>
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[62vh] overflow-hidden rounded-3xl">
              <Image src={p.gallery[1] || p.image} alt="Sample virtual tour" fill sizes="100vw" className="pan360 object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-[#ecd28a]">SAMPLE VIRTUAL TOUR</span>
            </div>
            <p className="mt-4 text-center text-sm text-[#b8ab90]">This is a sample panoramic preview. A real 360° tour will be embedded here for live projects.</p>
          </div>
        </div>
      )}
    </>
  );
}

export function BrochureButton({ p }: { p: Project }) {
  return (
    <Link href={`/brochure/${p.slug}`} target="_blank" className="flex items-center gap-2 rounded-full border border-[#c9a24b]/60 px-6 py-3 font-bold text-[#ecd28a] transition hover:bg-[#c9a24b]/10">
      <Download size={18} /> Download Brochure
    </Link>
  );
}

export function FloorPlans({ p }: { p: Project }) {
  const [tab, setTab] = useState(0);
  const c = p.configurations[tab];
  const rooms = c.bhk === 0
    ? [["Plot Area", "60%"], ["Green / Setback", "25%"], ["Parking Court", "15%"]]
    : [["Living / Dining", "34%"], ["Bedrooms", `${Math.min(42, 14 + c.bhk * 7)}%`], ["Kitchen", "10%"], ["Balconies", "9%"], ["Baths & Utility", "9%"]];
  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {p.configurations.map((x, i) => (
          <button key={i} onClick={() => setTab(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === i ? "btn-gold" : "border border-[#c9a24b]/35 text-[#d8cdb2] hover:text-[#ecd28a]"}`}>
            {x.bhk > 0 ? `${x.bhk} BHK` : x.type}
          </button>
        ))}
      </div>
      <div key={tab} className="fade-up mt-6 grid gap-6 rounded-3xl border border-white/10 bg-[#100e0b] p-6 sm:grid-cols-2 sm:p-8">
        {/* schematic plan — drawn, not copied */}
        <svg viewBox="0 0 400 300" className="w-full rounded-2xl bg-[#171410]" role="img" aria-label="Schematic sample floor plan">
          <rect x="18" y="18" width="364" height="264" fill="none" stroke="#c9a24b" strokeWidth="3" />
          <rect x="18" y="18" width="200" height="150" fill="#c9a24b22" stroke="#c9a24b" />
          <rect x="218" y="18" width="164" height="110" fill="#ffffff10" stroke="#b8ab90" />
          <rect x="218" y="128" width="164" height="92" fill="#c9a24b18" stroke="#b8ab90" />
          <rect x="18" y="168" width="120" height="114" fill="#ffffff08" stroke="#b8ab90" />
          <rect x="138" y="168" width="80" height="114" fill="#c9a24b14" stroke="#b8ab90" />
          <rect x="218" y="220" width="164" height="62" fill="#ffffff08" stroke="#b8ab90" />
          <text x="118" y="98" fill="#ecd28a" fontSize="15" textAnchor="middle" fontFamily="Georgia">Living / Dining</text>
          <text x="300" y="78" fill="#f5efe3" fontSize="14" textAnchor="middle" fontFamily="Georgia">{c.bhk > 0 ? "Master Bedroom" : "Build Area"}</text>
          <text x="300" y="178" fill="#f5efe3" fontSize="14" textAnchor="middle" fontFamily="Georgia">{c.bhk > 1 ? "Bedroom 2" : "Open Court"}</text>
          <text x="78" y="230" fill="#f5efe3" fontSize="13" textAnchor="middle" fontFamily="Georgia">Kitchen</text>
          <text x="178" y="230" fill="#f5efe3" fontSize="12" textAnchor="middle" fontFamily="Georgia">Bath</text>
          <text x="300" y="256" fill="#ecd28a" fontSize="13" textAnchor="middle" fontFamily="Georgia">Balcony / Deck</text>
        </svg>
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">
            {c.bhk > 0 ? `${c.bhk} BHK ${c.type}` : c.type} <span className="text-base font-normal text-[#b8ab90]">— sample layout</span>
          </h3>
          <p className="mt-2 text-sm text-[#b8ab90]">Size: {c.size} · {c.price}. Schematic only — actual floor plans will be published with real project documents.</p>
          <ul className="mt-5 space-y-3">
            {rooms.map(([r, v]) => (
              <li key={r}>
                <div className="flex justify-between text-sm"><span className="text-[#e6dcc4]">{r}</span><span className="text-[#ecd28a]">{v}</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#9a7a2e] to-[#ecd28a] transition-all duration-700" style={{ width: v }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function EmiCalculator() {
  const [amount, setAmount] = useState(7500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const emi = useMemo(() => {
    const r = rate / 1200, n = years * 12;
    if (!amount || !r || !n) return 0;
    return Math.round((amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [amount, rate, years]);
  const inr = (v: number) => "₹" + v.toLocaleString("en-IN");
  const row = (label: string, val: string, min: number, max: number, step: number, v: number, set: (n: number) => void) => (
    <div>
      <div className="flex justify-between text-sm"><span className="text-[#d8cdb2]">{label}</span><strong className="text-[#ecd28a]">{val}</strong></div>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))}
        className="mt-2.5 w-full accent-[#c9a24b]" aria-label={label} />
    </div>
  );
  return (
    <div className="rounded-3xl border border-[#c9a24b]/30 bg-[#100e0b] p-6 sm:p-8">
      <h3 className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">
        <Calculator className="text-[#c9a24b]" /> EMI Calculator
      </h3>
      <div className="mt-6 space-y-6">
        {row("Loan amount", inr(amount), 500000, 50000000, 100000, amount, setAmount)}
        {row("Interest rate (p.a.)", `${rate}%`, 5, 15, 0.1, rate, setRate)}
        {row("Tenure", `${years} years`, 1, 30, 1, years, setYears)}
      </div>
      <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#c9a24b]/25 to-transparent p-6 text-center ring-1 ring-[#c9a24b]/40">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b8ab90]">Estimated monthly EMI</p>
        <p className="gold-text mt-2 font-[family-name:var(--font-display)] text-4xl font-bold sm:text-5xl">{inr(emi)}</p>
        <p className="mt-2 text-xs text-[#b8ab90]">Total payable {inr(emi * years * 12)} over {years} years · Indicative only, not a loan offer.</p>
      </div>
    </div>
  );
}
