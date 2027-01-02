"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, Play, Download, Calculator, Expand, Plus } from "lucide-react";
import type { Project } from "@/lib/data";
import { lockScroll, unlockScroll } from "@/components/client";

/* Modals must render in a portal on <body>: their triggers sit inside
   .fade-up / .reveal-clip blocks whose retained transform/clip-path makes
   them the containing block for position:fixed descendants, so an inline
   "fixed inset-0" overlay was sized/offset to that block instead of the
   viewport (tour image shifted/cropped, header visible behind). */
function ModalPortal({ children }: { children: ReactNode }) {
  return createPortal(children, document.body);
}

export function Gallery({ p }: { p: Project }) {
  const [open, setOpen] = useState(-1);
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  useEffect(() => {
    if (open < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((v) => (v + 1) % p.gallery.length);
      if (e.key === "ArrowLeft") setOpen((v) => (v - 1 + p.gallery.length) % p.gallery.length);
    };
    lockScroll();
    window.addEventListener("keydown", onKey);
    return () => { unlockScroll(); window.removeEventListener("keydown", onKey); };
  }, [open, p.gallery.length]);
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <button onClick={() => setOpen(0)} className="img-zoom group relative h-64 overflow-hidden rounded-3xl active:scale-[.99] sm:col-span-2 sm:h-[460px]">
          <Image src={p.gallery[0]} alt={p.name} fill sizes="(max-width:768px) 100vw, 66vw" className="kenburns object-cover" priority />
          <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-[#ecd28a]"><Expand size={14} /> View Gallery</span>
          <span className="caption-overlay absolute bottom-4 left-4 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-[#f5efe3] ring-1 ring-[#c9a24b]/40">{p.name} · Sample imagery</span>
        </button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          {p.gallery.slice(1, 3).map((g, i) => (
            <button key={g} onClick={() => setOpen(i + 1)} className="img-zoom group relative h-32 overflow-hidden rounded-3xl active:scale-[.98] sm:h-[224px]">
              <Image src={g} alt={`${p.name} view ${i + 2}`} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover" />
              <span className="caption-overlay absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-[#ecd28a]">View {i + 2}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {p.gallery.map((g, i) => (
          <button key={g + i} onClick={() => setOpen(i)} className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition hover:ring-[#c9a24b]">
            <Image src={g} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>
      {open >= 0 && (
        <ModalPortal>
        <div className="overlay-in fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-4" onClick={() => setOpen(-1)} role="dialog" aria-modal="true" aria-label="Gallery"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; touchY.current = e.touches[0].clientY; }}
          onTouchEnd={(e) => {
            if (touchX.current === null || touchY.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            const dy = e.changedTouches[0].clientY - touchY.current;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5)
              setOpen((open + (dx < 0 ? 1 : p.gallery.length - 1)) % p.gallery.length);
            touchX.current = null; touchY.current = null;
          }}>
          <button onClick={() => setOpen(-1)} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/50 bg-black/60 text-[#ecd28a]" aria-label="Close"><X /></button>
          <button className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a24b]/50 bg-black/60 text-[#ecd28a] sm:left-6" aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + p.gallery.length) % p.gallery.length); }}><ChevronLeft /></button>
          <div key={open} className="lightbox-in relative h-[72svh] max-h-[calc(100svh-2rem)] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={p.gallery[open]} alt={p.name} fill sizes="100vw" className="rounded-2xl object-contain" />
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-4 py-1.5 text-xs text-[#e6dcc4]">{open + 1} / {p.gallery.length} · Sample imagery · Swipe</p>
          </div>
          <button className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a24b]/50 bg-black/60 text-[#ecd28a] sm:right-6" aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % p.gallery.length); }}><ChevronRight /></button>
        </div>
        </ModalPortal>
      )}
    </div>
  );
}

export function VirtualTour({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    lockScroll();
    window.addEventListener("keydown", onKey);
    return () => { unlockScroll(); window.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-gold flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold sm:flex-none sm:px-6 sm:text-base"><Play size={18} /> Virtual Tour</button>
      {open && (
        <ModalPortal>
        <div className="overlay-in fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Virtual tour">
          <div className="modal-pop relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button autoFocus onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/50 bg-black/60 text-[#ecd28a] transition hover:bg-[#c9a24b] hover:text-black" aria-label="Close"><X /></button>
            <div className="relative h-[60svh] overflow-hidden rounded-3xl ring-1 ring-[#c9a24b]/25 sm:h-[68svh]">
              <Image src={p.gallery[1] || p.image} alt="Sample virtual tour" fill sizes="100vw" className="pan360 object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-[#ecd28a]">SAMPLE VIRTUAL TOUR</span>
            </div>
            <p className="mt-4 text-center text-sm text-[#b8ab90]">This is a sample panoramic preview. A real 360° tour will be embedded here for live projects.</p>
          </div>
        </div>
        </ModalPortal>
      )}
    </>
  );
}

export function BrochureButton({ p }: { p: Project }) {
  return (
    <Link href={`/brochure/${p.slug}`} target="_blank" className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#c9a24b]/60 px-4 py-3 text-sm font-bold text-[#ecd28a] transition hover:bg-[#c9a24b]/10 active:scale-[.98] sm:flex-none sm:px-6 sm:text-base">
      <Download size={18} /> Download Brochure
    </Link>
  );
}

function PlanCard({ p, c }: { p: Project; c: Project["configurations"][number] }) {
  const rooms = c.bhk === 0
    ? [["Plot Area", "60%"], ["Green / Setback", "25%"], ["Parking Court", "15%"]]
    : [["Living / Dining", "34%"], ["Bedrooms", `${Math.min(42, 14 + c.bhk * 7)}%`], ["Kitchen", "10%"], ["Balconies", "9%"], ["Baths & Utility", "9%"]];
  return (
    <div className="grid h-full gap-5 rounded-3xl border border-white/10 bg-[#100e0b] p-5 sm:grid-cols-2 sm:gap-6 sm:p-8">
      <svg viewBox="0 0 400 300" className="w-full self-center rounded-2xl bg-[#171410]" role="img" aria-label="Schematic sample floor plan">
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
                <div className="bar-grow h-full rounded-full bg-gradient-to-r from-[#9a7a2e] to-[#ecd28a]" style={{ width: v }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-[#b8ab90]/80">{p.name} · Sample plan</p>
      </div>
    </div>
  );
}

export function FloorPlans({ p }: { p: Project }) {
  const filters = ["All", ...Array.from(new Set(p.configurations.map((c) => (c.bhk > 0 ? `${c.bhk} BHK` : c.type))))];
  const [filter, setFilter] = useState("All");
  const list = p.configurations.filter((c) => filter === "All" || (c.bhk > 0 ? `${c.bhk} BHK` : c.type) === filter);
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const scrollRaf = useRef(0);
  const update = () => {
    cancelAnimationFrame(scrollRaf.current);
    scrollRaf.current = requestAnimationFrame(() => {
      const el = track.current; if (!el) return;
      setCanPrev(el.scrollLeft > 8); setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
    });
  };
  useEffect(() => { track.current?.scrollTo({ left: 0 }); const t = setTimeout(update, 60);
    window.addEventListener("resize", update); return () => { clearTimeout(t); window.removeEventListener("resize", update); }; }, [filter]);
  const move = (dir: 1 | -1) => { const el = track.current; if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-plan]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 520) + 24), behavior: "smooth" }); };
  const arrow = "flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/45 text-[#ecd28a] transition enabled:hover:bg-[#c9a24b] enabled:hover:text-black disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`pill-link flex min-h-[44px] flex-none items-center rounded-full px-5 py-2.5 text-sm font-semibold active:scale-95 ${filter === f ? "btn-gold" : "border border-[#c9a24b]/35 text-[#d8cdb2] hover:border-[#c9a24b] hover:text-[#ecd28a]"}`}>
              {f === "All" ? "All Plans" : f}
            </button>
          ))}
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous plan" className={arrow}><ChevronLeft size={20} /></button>
          <button onClick={() => move(1)} disabled={!canNext} aria-label="Next plan" className={arrow}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div key={filter} ref={track} onScroll={update}
        className="no-scrollbar -mx-4 mt-6 flex snap-x snap-proximity gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:gap-6 sm:px-6">
        {list.map((c, i) => (
          <div key={i} data-plan className="fade-up w-[88%] shrink-0 snap-start lg:w-[calc(50%-12px)]" style={{ animationDelay: `${i * 100}ms` }}>
            <PlanCard p={p} c={c} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- specifications accordion (Prestige-style +/- rows) ---------- */
export function SpecsAccordion({ p }: { p: Project }) {
  const rows: [string, string[]][] = [
    ["Configurations", p.configurations.map((c) => `${c.type}${c.bhk > 0 ? ` · ${c.bhk} BHK` : ""} — ${c.size} · ${c.price}`)],
    ["Amenities", p.amenities],
    ["Connectivity", p.connectivity.map((c) => `${c.place} — ${c.distance}`)],
    ["Highlights", p.highlights],
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#100e0b]">
      {rows.map(([title, items], i) => (
        <div key={title} className={`accordion-row ${i > 0 ? "border-t border-white/8" : ""} ${open === i ? "open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
            className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5">
            <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{title}</span>
            <span className="accordion-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9a24b]/50 text-[#c9a24b]"><Plus size={17} /></span>
          </button>
          <div className="grid transition-all duration-500" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
            <div className="overflow-hidden">
              <ul className="grid gap-x-8 gap-y-2.5 px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-[#d8cdb2] sm:grid-cols-2">
                {items.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a24b]" />{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      ))}
      <p className="border-t border-white/8 px-5 py-4 sm:px-6 text-xs text-[#b8ab90]/80">Sample specifications — final details as per approved project documents.</p>
    </div>
  );
}

/* ---------- walkthrough video poster + modal ---------- */
export function Walkthrough({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    lockScroll();
    window.addEventListener("keydown", onKey);
    return () => { unlockScroll(); window.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Play sample walkthrough"
        className="img-zoom group relative block h-60 w-full overflow-hidden rounded-3xl border border-[#c9a24b]/25 text-left active:scale-[.99] sm:h-96">
        <Image src={p.gallery[1] || p.image} alt={`${p.name} walkthrough poster`} fill sizes="(max-width:1024px) 100vw, 66vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
        <span className="absolute left-5 top-5 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-[#ecd28a] ring-1 ring-[#c9a24b]/40">SAMPLE WALKTHROUGH</span>
        <span className="play-btn absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c9a24b] text-black shadow-[0_18px_44px_rgba(0,0,0,.6)]">
          <Play size={30} className="ml-1" fill="currentColor" />
        </span>
        <span className="caption-overlay absolute bottom-5 left-5 font-[family-name:var(--font-display)] text-xl font-bold text-white">Watch the walkthrough</span>
      </button>
      {open && (
        <ModalPortal>
        <div className="overlay-in fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Walkthrough video">
          <div className="modal-pop relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button autoFocus onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/50 bg-black/60 text-[#ecd28a] transition hover:bg-[#c9a24b] hover:text-black" aria-label="Close"><X /></button>
            <div className="relative h-[60svh] overflow-hidden rounded-3xl ring-1 ring-[#c9a24b]/25 sm:h-[68svh]">
              <Image src={p.gallery[1] || p.image} alt="Sample walkthrough" fill sizes="100vw" className="pan360 object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-[#ecd28a]">SAMPLE WALKTHROUGH</span>
            </div>
            <p className="mt-4 text-center text-sm text-[#b8ab90]">Sample panoramic preview — a real walkthrough video will play here for live projects.</p>
          </div>
        </div>
        </ModalPortal>
      )}
    </>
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
    <div className="rounded-3xl border border-[#c9a24b]/30 bg-[#100e0b] p-5 sm:p-8">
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
