"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  MapPin, BedDouble, Maximize, Building2, Phone, MessageCircle, Menu, X,
  ChevronDown, ChevronLeft, ChevronRight, Search, ArrowUp, Plus, ShieldCheck, BadgeCheck, Handshake, KeyRound, ArrowRight, CheckCircle2, Sun, Moon,
} from "lucide-react";
import { types, SAMPLE_NOTE, type Project } from "@/lib/data";
import { useCms } from "@/components/cms";

/* Scroll lock that actually locks: body overflow alone does not stop
   wheel/touch scrolling here (html has overflow-x: clip, so the viewport
   scroller is the html element) — the page used to scroll behind the
   intro/lightbox. Lock both, restore both. */
export function lockScroll() {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}
export function unlockScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

/* ---------- scroll reveal ---------- */
export function Reveal({ children, className = "", delay = 0, variant = "up" }: {
  children: React.ReactNode; className?: string; delay?: number;
  variant?: "up" | "left" | "right" | "zoom" | "clip";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let done = false;
    let raf = 0;
    const cleanup = () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
    const show = () => { if (!done) { done = true; el.classList.add("in"); cleanup(); } };
    // Reveal once the block's top reaches the lower viewport — OR if it is
    // already above it. The "already above" half is the important one: an
    // anchor jump (pill nav) or a fast fling can carry a block clean past
    // the viewport between IntersectionObserver samples, and with opacity:0
    // it then stayed invisible forever, leaving a huge blank gap where the
    // section's height still was. Checking on scroll catches those.
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) show();
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) show(); },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    check(); // mid-page reload / restored scroll position
    const t = setTimeout(check, 1200); // after the intro unlocks scroll
    return () => { clearTimeout(t); cleanup(); };
  }, []);
  const v = variant === "up" ? "" : `reveal-${variant}`;
  return <div ref={ref} className={`reveal ${v} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------- branded intro preloader (every page load / refresh) ----------
   Prestige-style: gold line-drawn skyline, TB emblem in a glowing
   eclipse ring, letter-by-letter wordmark reveal on pure black. */
const SKYLINE =
  "M4 158 L58 158 L58 104 L78 104 L78 76 L104 76 L104 158 L132 158 L132 58 L146 58 L146 40 L160 40 L160 58 L176 58 L176 158 L206 158 L206 92 L238 92 L238 158 L262 158 L262 34 L278 18 L294 34 L294 158 L322 158 L322 84 L352 84 L352 64 L378 64 L378 158 L404 158 L404 48 L420 48 L420 30 L434 30 L434 48 L452 48 L452 158 L482 158 L482 100 L514 100 L514 158 L540 158 L540 70 L566 70 L566 158 L636 158";
const WINDOWS =
  "M68 116 v30 M90 90 v54 M144 72 v72 M158 72 v72 M220 106 v38 M278 52 v92 M336 98 v46 M364 78 v66 M418 62 v82 M438 62 v82 M496 114 v30 M552 84 v60";

export function IntroPreloader() {
  const [state, setState] = useState<"hidden" | "show" | "out">("hidden");
  const timers = useRef<number[]>([]);
  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch { /* play intro anyway */ }
    setState("show");
    lockScroll();
    timers.current = [
      window.setTimeout(() => setState("out"), 3050),
      window.setTimeout(() => { setState("hidden"); unlockScroll(); }, 3750),
    ];
    return () => { timers.current.forEach(clearTimeout); unlockScroll(); };
  }, []);
  if (state === "hidden") return null;
  const skip = () => {
    timers.current.forEach(clearTimeout);
    setState("out");
    timers.current = [window.setTimeout(() => { setState("hidden"); unlockScroll(); }, 650)];
  };
  const draw = (d: number, dur: number) => ({ "--d": `${d}s`, "--dur": `${dur}s` } as React.CSSProperties);
  return (
    <div className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black ${state === "out" ? "intro-out" : ""}`}
      role="dialog" aria-label="TrustBuild Estates intro">
      <div className="flex flex-col items-center px-6">
        {/* TB emblem inside glowing eclipse ring */}
        <div className="relative h-36 w-36 sm:h-44 sm:w-44">
          <div className="emblem-glow absolute -inset-10 rounded-full" aria-hidden />
          <svg viewBox="0 0 160 160" className="relative h-full w-full" fill="none" aria-hidden>
            <circle cx="80" cy="80" r="62" stroke="rgba(201,162,75,.32)" strokeWidth="1" pathLength={1} className="draw-line" style={draw(0.55, 1.1)} />
            <circle cx="80" cy="80" r="62" stroke="#ecd28a" strokeWidth="2" strokeLinecap="round"
              strokeDasharray="64 326" className="ring-arc" />
            {/* skyline bars rising inside the ring */}
            <path d="M54 86 V64 M68 86 V50 M82 86 V58 M96 86 V70" stroke="#c9a24b" strokeWidth="3.5" strokeLinecap="round"
              pathLength={1} className="draw-line" style={draw(0.85, 0.7)} />
            {/* TB monogram */}
            <path d="M48 98 H74 M61 98 V124" stroke="#ecd28a" strokeWidth="3.5" strokeLinecap="square"
              pathLength={1} className="draw-line" style={draw(1.05, 0.6)} />
            <path d="M86 98 V124 M86 98 H99 C107 98 107 110 99 111 H86 M86 111 H101 C110 111 110 124 101 124 H86"
              stroke="#ecd28a" strokeWidth="3.5" strokeLinecap="square"
              pathLength={1} className="draw-line" style={draw(1.2, 0.7)} />
          </svg>
        </div>

        {/* gold wireframe skyline drawing itself */}
        <svg viewBox="0 0 640 170" className="-mt-3 w-[min(600px,88vw)]" fill="none" aria-hidden>
          <path d={SKYLINE} stroke="#c9a24b" strokeWidth="1.6" strokeLinejoin="round"
            pathLength={1} className="draw-line" style={draw(0.15, 1.5)} />
          <path d={WINDOWS} stroke="rgba(236,210,138,.5)" strokeWidth="1.2" strokeLinecap="round"
            pathLength={1} className="draw-line" style={draw(0.9, 0.9)} />
          <line x1="0" y1="163" x2="640" y2="163" stroke="rgba(201,162,75,.55)" strokeWidth="1"
            pathLength={1} className="draw-line" style={draw(0.3, 1.3)} />
        </svg>

        {/* wordmark, letter by letter */}
        <h2 aria-label="TrustBuild Estates"
          className="mt-7 pl-[0.18em] text-center font-[family-name:var(--font-display)] text-4xl font-bold tracking-[0.18em] text-[#f0dfae] [text-shadow:0_0_28px_rgba(201,162,75,.35)] sm:text-6xl">
          {"TRUSTBUILD".split("").map((ch, i) => (
            <span key={i} aria-hidden className="intro-letter" style={{ animationDelay: `${1.35 + i * 0.055}s` }}>{ch}</span>
          ))}
        </h2>
        <p aria-hidden className="intro-estates mt-3 pl-[0.92em] text-center text-sm font-semibold uppercase text-[#c9a24b] sm:text-base">
          Estates
        </p>
        <div className="intro-rule gold-line mt-6 w-56 sm:w-72" aria-hidden />
        <p className="intro-tagline mt-5 text-center text-[10px] font-bold uppercase tracking-[0.28em] text-[#b8ab90] sm:text-[11px] sm:tracking-[0.45em]">
          Building Trust · Creating Homes
        </p>
      </div>
      <button onClick={skip}
        className="intro-skip absolute bottom-8 right-8 rounded-full border border-[#c9a24b]/50 px-5 py-2 text-sm font-semibold text-[#ecd28a] transition hover:bg-[#c9a24b] hover:text-black">
        Skip Intro
      </button>
    </div>
  );
}

/* ---------- sticky vertical Enquire Now edge tab ---------- */
export function EnquireTab() {
  const pathname = usePathname();
  // Project detail pages already carry the sticky enquiry rail on desktop;
  // the edge tab next to it was redundant and looked clipped against it.
  if (/^\/projects\/.+/.test(pathname || "")) return null;
  return (
    <Link href="/contact" aria-label="Enquire now"
      className="enquire-tab btn-gold no-print fixed right-3 top-1/2 z-40 hidden rounded-xl border border-[#c9a24b]/60 px-2.5 py-5 text-sm font-bold tracking-[0.2em] shadow-[0_10px_30px_rgba(0,0,0,.55)] lg:block">
      ENQUIRE NOW
    </Link>
  );
}

/* ---------- back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let cur = false;
    const f = () => { const v = window.scrollY > 700; if (v !== cur) { cur = v; setShow(v); } };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
      className={`back-top btn-gold no-print fixed bottom-20 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full shadow-[0_12px_30px_rgba(0,0,0,.55)] md:bottom-8 md:right-8 ${show ? "show" : ""}`}>
      <ArrowUp size={20} />
    </button>
  );
}

/* ---------- scrollspy pill sub-nav (home + project detail) ---------- */
export function DetailSubNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-35% 0px -55% 0px" });
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Centre the active pill by scrolling ONLY the pill row. scrollIntoView
    // also scrolls the page, which fought the anchor smooth-scroll: clicking
    // a pill started towards the section, then reversed and stopped far
    // short as scrollspy changed the active pill mid-flight.
    const nav = navRef.current;
    const pill = nav?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    if (!nav || !pill) return;
    const left = pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2;
    if (Math.abs(nav.scrollLeft - left) > 4) nav.scrollTo({ left, behavior: "smooth" });
  }, [active]);
  return (
    <nav aria-label="Project sections"
      className="no-print sticky top-[60px] z-30 mx-auto mt-6 w-full max-w-7xl px-3 py-2 sm:top-[72px] sm:mt-10 sm:px-6">
      <div ref={navRef} className="pill-shell pill-fade no-scrollbar mx-auto flex w-max max-w-full gap-1.5 overflow-x-auto rounded-full p-1.5">
        {items.map(({ id, label }) => (
          <a key={id} href={`#${id}`} data-pill={id}
            className={`pill-link flex min-h-[44px] flex-none items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
              active === id ? "btn-gold" : "border border-[#c9a24b]/35 text-[#d8cdb2] hover:border-[#c9a24b] hover:text-[#ecd28a]"}`}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ---------- animated counter ---------- */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1600);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}


/* ---------- dark / light theme toggle ---------- */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("tb-theme", next); } catch {}
      setTheme(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = e.currentTarget.getBoundingClientRect();
      document.documentElement.style.setProperty("--vt-x", `${r.left + r.width / 2}px`);
      document.documentElement.style.setProperty("--vt-y", `${r.top + r.height / 2}px`);
      doc.startViewTransition(apply);
    } else apply();
  };
  return (
    <button onClick={flip} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
      className={`theme-toggle flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/45 text-[#ecd28a] transition hover:border-[#c9a24b] hover:bg-[#c9a24b]/10 active:scale-95 ${className}`}>
      <span key={theme} className="theme-icon-in flex">{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</span>
    </button>
  );
}

/* ---------- gold scroll progress bar ---------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
      });
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => { window.removeEventListener("scroll", f); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden className="scroll-progress no-print" />;
}

/* ---------- header / footer ---------- */
const NAV = [["Home", "/"], ["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { settings } = useCms();
  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };
  useEffect(() => {
    let cur = false;
    const f = () => { const v = window.scrollY > 24; if (v !== cur) { cur = v; setScrolled(v); } };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${scrolled ? "header-scrolled bg-black/90 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,.6)]" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <Link href="/" onClick={goHome} className="flex items-center gap-3" aria-label="TrustBuild Estates home">
          <Image src="/logo-icon.png" alt="TrustBuild Estates logo" width={120} height={92} className="h-10 w-auto rounded-md object-cover sm:h-14" priority />
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-lg font-bold tracking-wide text-[#ecd28a] sm:text-xl">{settings.brandName}</span>
            <span className="block text-[10px] tracking-[0.45em] text-[#b8ab90]">{settings.tagline}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map(([label, href]) => (
            <Link key={href} href={href} onClick={href === "/" ? goHome : undefined} className="group relative inline-flex min-h-[44px] items-center text-sm font-medium text-[#f5efe3]/85 transition hover:text-[#ecd28a]">
              {label}<span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c9a24b] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/contact" className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold">Free Consultation</Link>
        </nav>
        <span className="flex items-center gap-2 lg:hidden"><ThemeToggle />
        <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#c9a24b]/40 text-[#ecd28a]" aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button></span>
      </div>
      {open && (
        <nav className="mobile-menu menu-in border-t border-[#c9a24b]/20 bg-black/95 px-6 py-4 lg:hidden">
          {NAV.map(([label, href]) => (
            <Link key={href} href={href} onClick={href === "/" ? goHome : () => setOpen(false)} className="flex min-h-[48px] items-center text-base text-[#f5efe3]">{label}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-gold mt-2 block rounded-full px-5 py-3 text-center font-bold">Free Consultation</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { settings } = useCms();
  return (
    <footer className="border-t border-[#c9a24b]/20 bg-[#070605]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src="/logo.png" alt="TrustBuild Estates" width={400} height={330} className="h-24 w-auto rounded-xl object-cover sm:h-28" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b8ab90]">
            {settings.footerDescription}
          </p>
          <p className="mt-3 text-xs text-[#b8ab90]/70">
            {settings.address}
          </p>
        </div>
        <div>
          <h4 className="font-[family-name:var(--font-display)] text-lg text-[#ecd28a]">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#b8ab90]">
            {NAV.map(([l, h]) => <li key={h}><Link className="footer-link" href={h}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-[family-name:var(--font-display)] text-lg text-[#ecd28a]">Property Types</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#b8ab90]">
            {types.map((t) => <li key={t}><Link className="footer-link" href={`/projects?type=${t}`}>{t === "Plot" ? "Plots" : t + "s"}</Link></li>)}
            <li><Link className="footer-link" href="/projects">Investment Options</Link></li>
            <li><Link className="footer-link" href="/services">Our Services</Link></li>
            <li><Link className="footer-link" href="/locations">Locations</Link></li>
            <li><Link className="footer-link" href="/testimonials">Testimonials</Link></li>
            <li><Link className="footer-link" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="footer-link" href="/terms">Terms &amp; Conditions</Link></li>
            <li><Link className="footer-link" href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-[#b8ab90]/70">
        © {new Date().getFullYear()} {settings.brandName} {settings.footerCopyright}
      </div>
    </footer>
  );
}

export function StickyCTA() {
  const { settings } = useCms();
  const phoneHref = settings.phone ? `tel:${settings.phone.replace(/[^+\d]/g, "")}` : "#enquire";
  const whatsappHref = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`
    : "#enquire";
  return (
    <div className="sticky-cta no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#c9a24b]/30 bg-black/92 backdrop-blur md:hidden">
      <a href={phoneHref} className="flex min-h-[52px] items-center justify-center gap-1.5 py-3.5 text-sm font-semibold text-[#ecd28a] active:bg-white/5"><Phone size={16} /> Call</a>
      <Link href="/contact" className="btn-gold flex min-h-[52px] items-center justify-center gap-1.5 py-3.5 text-sm font-bold">Enquire Now</Link>
      <a href={whatsappHref} target={settings.whatsapp ? "_blank" : undefined} rel="noreferrer" className="flex min-h-[52px] items-center justify-center gap-1.5 py-3.5 text-sm font-semibold text-[#ecd28a] active:bg-white/5"><MessageCircle size={16} /> WhatsApp</a>
    </div>
  );
}

/* ---------- project card ---------- */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="card-lift img-zoom group block overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
      <div className="relative h-52 overflow-hidden sm:h-56">
        <Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold tracking-wide text-[#ecd28a] ring-1 ring-[#c9a24b]/50">{p.status}</span>
        <span className="absolute right-3 top-3 rounded-full bg-[#c9a24b] px-3 py-1 text-[11px] font-bold text-black">Sample Listing</span>
        <span className="absolute bottom-3 left-3 flex items-center gap-1 text-sm text-white"><MapPin size={15} className="text-[#ecd28a]" />{p.location}</span>
        <span className="caption-overlay absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold text-[#ecd28a] ring-1 ring-[#c9a24b]/50">View project →</span>
      </div>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a24b]">{p.type} · {p.city}</p>
        <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#f5efe3] transition group-hover:text-[#ecd28a]">{p.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-[#b8ab90]">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/8 pt-4 text-[13px] text-[#d8cdb2]">
          {p.bhk[0] > 0 && <span className="flex items-center gap-1.5"><BedDouble size={15} className="text-[#c9a24b]" />{p.bhk.join(", ")} BHK</span>}
          <span className="flex items-center gap-1.5"><Maximize size={15} className="text-[#c9a24b]" />{p.configurations[0].size}</span>
          <span className="flex items-center gap-1.5"><Building2 size={15} className="text-[#c9a24b]" />{p.totalUnits}</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold text-[#ecd28a]">Price on request</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-[#f5efe3] transition group-hover:gap-2.5 group-hover:text-[#ecd28a]">View Details <ArrowRight size={16} /></span>
        </div>
      </div>
    </Link>
  );
}

/* ---------- hero slider + search ---------- */
const SLIDES = [
  { img: "photo-1613490493576-7fde63acd811", kicker: "Residential", title: "Homes crafted around your life" },
  { img: "photo-1486406146926-c627a92ad1ab", kicker: "Commercial", title: "Spaces where business grows" },
  { img: "photo-1568605114967-8130f3a36994", kicker: "Plots", title: "Land that grows with the city" },
  { img: "photo-1512917774080-9991f1c4c750", kicker: "Investment", title: "Opportunities, evaluated honestly" },
];
const PARTICLES = [
  [8, 72, 3, 0], [16, 38, 2, 1.4], [24, 82, 4, .6], [33, 26, 2, 2.1], [42, 64, 3, .3],
  [52, 18, 2, 1.8], [61, 78, 4, .9], [69, 34, 2, 2.6], [77, 58, 3, .2], [85, 22, 2, 1.2],
  [91, 70, 3, 2.3], [47, 88, 2, 1.6], [12, 54, 2, 2.9], [96, 44, 2, .8],
] as const;
export function Hero() {
  const [i, setI] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  useEffect(() => {
    const el = heroRef.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, el.offsetHeight);
        el.style.setProperty("--hero-shift", `${y * 0.16}px`);
        el.style.setProperty("--hero-fade", `${Math.max(0, 1 - y / (el.offsetHeight * 0.85))}`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const router = useRouter();
  const { settings, projects: cmsProjects } = useCms();
  const cities = [...new Set(cmsProjects.map((project) => project.city))];
  const slides: { kicker: string; title: string; description: string; image: string }[] =
    settings.heroSlides.length
      ? settings.heroSlides
      : SLIDES.map((slide) => ({ ...slide, image: slide.img, description: settings.heroDescription }));
  const activeIndex = i % slides.length;
  const [city, setCity] = useState(""); const [type, setType] = useState(""); const [bhk, setBhk] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5200);
    return () => clearInterval(t);
  }, [slides.length]);
  const search = () => {
    const q = new URLSearchParams();
    if (city) q.set("city", city); if (type) q.set("type", type); if (bhk) q.set("bhk", bhk);
    router.push(`/projects?${q.toString()}`);
  };
  return (
    <section ref={heroRef} className="hero-parallax on-media relative overflow-hidden"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; touchY.current = e.touches[0].clientY; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || touchY.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        const dy = e.changedTouches[0].clientY - touchY.current;
        // Only a clearly horizontal swipe changes the slide; a vertical
        // scroll starting on the hero must not flip slides.
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
          setI((v) => (v + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
        touchX.current = null; touchY.current = null;
      }}>
      <div className="relative min-h-[100svh] sm:h-[92svh] sm:min-h-[620px]">
        {slides.map((s, idx) => (
          <div key={s.kicker} className={`absolute inset-0 transition-opacity duration-[1400ms] ${idx === activeIndex ? "opacity-100" : "opacity-0"}`}>
            <Image src={s.image.startsWith("/") || s.image.startsWith("http") ? s.image : `/images/${s.image}.jpg`} alt="" fill priority={idx === 0}
              sizes="100vw" className={`object-cover ${idx === activeIndex ? "kenburns-active" : ""}`} />
          </div>
        ))}
        <div className="hero-fade absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-[#0a0908]" />
        <div className="pointer-events-none absolute inset-0 z-[5]" aria-hidden>
          {PARTICLES.map(([x, y, s, d], k) => (
            <span key={k} className="gold-particle" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${d}s` }} />
          ))}
        </div>
        <div className="hero-content relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 py-24 sm:h-full sm:min-h-0 sm:px-6 sm:py-16">
          <div className="fade-up flex items-center gap-4">
            <video src="/logo-animation.mp4" poster="/logo-poster.jpg" autoPlay muted loop playsInline
              className="floaty hidden h-28 w-28 rounded-2xl object-cover ring-1 ring-[#c9a24b]/50 sm:block" aria-label="TrustBuild Estates logo animation" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#ecd28a]">{slides.map((slide) => slide.kicker).join(" • ")}</p>
              <p className="mt-2 text-sm text-[#d8cdb2]">{settings.address}</p>
            </div>
          </div>
          <h1 key={activeIndex} className="fade-up d1 mt-6 max-w-3xl font-[family-name:var(--font-display)] text-[2.45rem] font-bold leading-[1.06] sm:text-6xl lg:text-7xl">
            <span className="gold-text">{slides[activeIndex].kicker}</span>
            <span className="mt-2 block text-[#f5efe3]">{slides[activeIndex].title}</span>
          </h1>
          <p className="fade-up d2 mt-4 max-w-xl text-[15px] leading-relaxed text-[#e6dcc4] sm:mt-5 sm:text-lg">
            {slides[activeIndex].description}
          </p>
          <div className="fade-up d3 mt-6 max-w-3xl rounded-2xl border border-[#c9a24b]/35 bg-black/65 p-2.5 backdrop-blur-md sm:mt-8 sm:p-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
              <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="City" className="col-span-2 rounded-xl sm:col-span-1 border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#f5efe3]">
                <option value="">All Locations</option>{cities.map((c) => <option key={c}>{c}</option>)}
              </select>
              <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Property type" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#f5efe3]">
                <option value="">All Types</option>{types.map((t) => <option key={t}>{t}</option>)}
              </select>
              <select value={bhk} onChange={(e) => setBhk(e.target.value)} aria-label="BHK" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#f5efe3]">
                <option value="">Any BHK</option>{[2, 3, 4, 5].map((b) => <option key={b} value={b}>{b} BHK</option>)}
              </select>
              <button onClick={search} className="btn-gold col-span-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold sm:col-span-1"><Search size={18} /> Search</button>
            </div>
          </div>
          <div className="fade-up d4 mt-5 flex items-center gap-4 sm:mt-8">
            <span className="font-[family-name:var(--font-display)] text-lg text-[#ecd28a]">{String(activeIndex + 1).padStart(2, "0")} <span className="text-[#b8ab90]">/ {String(slides.length).padStart(2, "0")}</span></span>
            <div className="flex gap-2">
              {slides.map((s, idx) => (
                <button key={s.kicker} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}: ${s.kicker}`}
                  className="flex h-11 items-center">
                  <span className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${idx === activeIndex ? "w-14 bg-white/25" : "w-5 bg-white/30"}`}>
                    {idx === activeIndex && <span key={activeIndex} className="progress-fill absolute inset-0 rounded-full bg-[#c9a24b]" />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden className="scroll-cue pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#ecd28a] sm:flex">
          <span className="text-[10px] font-bold uppercase tracking-[0.35em]">Scroll</span>
          <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#c9a24b]/60 p-1.5"><span className="h-2 w-1 rounded-full bg-[#ecd28a]" /></span>
        </div>
      </div>
    </section>
  );
}

/* ---------- top picks filter ---------- */
export function TopPicks() {
  const [cat, setCat] = useState("All");
  const { projects: cmsProjects } = useCms();
  const cats = ["All", ...types];
  const list = cmsProjects.filter((p) => cat === "All" || p.type === cat).slice(0, 6);
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeCard, setActiveCard] = useState(0);
  const scrollRaf = useRef(0);
  const updateArrows = () => {
    cancelAnimationFrame(scrollRaf.current);
    scrollRaf.current = requestAnimationFrame(() => {
      const el = track.current; if (!el) return;
      setCanPrev(el.scrollLeft > 8);
      setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
      const card = el.querySelector<HTMLElement>("[data-card]");
      if (card) setActiveCard(Math.min(list.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
    });
  };
  useEffect(() => {
    const el = track.current; if (!el) return;
    el.scrollTo({ left: 0 });
    const t = setTimeout(updateArrows, 60);
    window.addEventListener("resize", updateArrows);
    return () => { clearTimeout(t); window.removeEventListener("resize", updateArrows); };
  }, [cat, list.length]);
  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 24), behavior: "smooth" });
  };
  const arrow = "flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a24b]/45 text-[#ecd28a] transition enabled:hover:bg-[#c9a24b] enabled:hover:text-black disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`flex min-h-[44px] flex-none items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${cat === c ? "btn-gold" : "border border-[#c9a24b]/35 text-[#d8cdb2] hover:border-[#c9a24b] hover:text-[#ecd28a]"}`}>
              {c === "All" ? "All Properties" : c === "Plot" ? "Plots" : c + "s"}
            </button>
          ))}
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label="Previous properties" className={arrow}><ChevronLeft size={20} /></button>
          <button onClick={() => scrollByCard(1)} disabled={!canNext} aria-label="Next properties" className={arrow}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div key={cat} ref={track} onScroll={updateArrows}
        className="no-scrollbar -mx-4 mt-6 flex snap-x snap-proximity gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:mt-8 sm:gap-6 sm:px-6">
        {list.map((p, idx) => (
          <div key={p.slug} data-card className="fade-up w-[82%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            style={{ animationDelay: `${idx * 90}ms` }}>
            <ProjectCard p={p} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-1.5 sm:hidden" aria-hidden>
        {list.map((p, idx) => (
          <span key={p.slug} className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeCard ? "w-7 bg-[#c9a24b]" : "w-1.5 bg-white/25"}`} />
        ))}
      </div>
      <p className="mt-4 text-xs text-[#b8ab90]/80 sm:mt-6">{SAMPLE_NOTE} Prices are on request. Swipe or use the arrows to see more.</p>
    </div>
  );
}

/* ---------- enquiry / callback form ---------- */
export function EnquiryForm({ projectName = "", kind = "Enquiry" }: { projectName?: string; kind?: "Enquiry" | "Callback" | "Consultation" }) {
  const { settings } = useCms();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", time: "" });
  const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^[+\d][\d\s-]{9,14}$/.test(form.phone.trim())) return setErr("Please enter a valid phone number.");
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setErr("Please enter a valid email address.");
    const leads = JSON.parse(localStorage.getItem("trustbuild_leads") || "[]");
    leads.push({ ...form, kind, project: projectName || "General", at: new Date().toISOString() });
    localStorage.setItem("trustbuild_leads", JSON.stringify(leads));
    setErr(""); setDone(true);
  };
  if (done) return (
    <div className="fade-up rounded-2xl border border-[#c9a24b]/40 bg-[#141210] p-8 text-center">
      <CheckCircle2 className="mx-auto text-[#c9a24b]" size={44} />
      <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[#ecd28a]">Thank you, {form.name.split(" ")[0]}!</h3>
      <p className="mt-2 text-sm text-[#b8ab90]">Your {kind.toLowerCase()} request{projectName ? ` for ${projectName}` : ""} has been recorded. Our team will reach out shortly. <span className="block pt-1 text-xs">(Demo mode: saved in this browser; live delivery needs a backend.)</span></p>
    </div>
  );
  const field = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-base sm:py-3 sm:text-sm text-[#f5efe3] placeholder:text-[#b8ab90]/70 transition";
  return (
    <form onSubmit={submit} className="rounded-2xl border border-[#c9a24b]/30 bg-[#141210]/90 p-6 sm:p-8" noValidate>
      <div className="mb-4 flex items-center gap-3"><Image src="/logo-icon.png" alt={settings.brandName} width={80} height={62} className="h-11 w-auto rounded object-cover" /><span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c9a24b]">{settings.brandName}</span></div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">
        {kind === "Callback" ? "Request a Callback" : kind === "Consultation" ? "Book a Free Consultation" : "Enquire Now"}
      </h3>
      {projectName && <p className="mt-1 text-sm text-[#b8ab90]">for <span className="text-[#ecd28a]">{projectName}</span></p>}
      <div className="mt-5 grid gap-3.5">
        <input className={field} placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={field} placeholder="Phone / WhatsApp number *" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className={field} placeholder="Email (optional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        {kind === "Callback" && (
          <select className={field} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} aria-label="Preferred time">
            <option value="">Preferred callback time</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        )}
        <textarea className={field} rows={3} placeholder="What are you looking for? (location, budget, BHK…)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {err && <p className="text-sm text-red-300">{err}</p>}
        <button className="btn-gold glow-pulse rounded-xl px-6 py-3.5 font-bold">{kind === "Callback" ? "Request Callback" : "Submit Enquiry"}</button>
        <p className="text-center text-[11px] text-[#b8ab90]/70">No spam. Your details are used only to respond to this enquiry.</p>
      </div>
    </form>
  );
}

/* ---------- detail-page enquiry rail: Enquire + Callback in ONE compact
   card with a toggle. Two stacked full forms made the sticky rail taller
   than the viewport, so it grew its own (white) internal scrollbar. This
   card fits an 800px-tall viewport under the sticky offset with no
   internal scroll. Same validation, same saved lead shape/messages. */
export function EnquiryRail({ projectName = "" }: { projectName?: string }) {
  const [kind, setKind] = useState<"Enquiry" | "Callback">("Enquiry");
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", time: "" });
  const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^[+\d][\d\s-]{9,14}$/.test(form.phone.trim())) return setErr("Please enter a valid phone number.");
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setErr("Please enter a valid email address.");
    const leads = JSON.parse(localStorage.getItem("trustbuild_leads") || "[]");
    leads.push({ ...form, kind, project: projectName || "General", at: new Date().toISOString() });
    localStorage.setItem("trustbuild_leads", JSON.stringify(leads));
    setErr(""); setDone(true);
  };
  if (done) return (
    <div className="fade-up rounded-2xl border border-[#c9a24b]/40 bg-[#141210] p-6 text-center">
      <CheckCircle2 className="mx-auto text-[#c9a24b]" size={40} />
      <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl text-[#ecd28a]">Thank you, {form.name.split(" ")[0]}!</h3>
      <p className="mt-2 text-sm text-[#b8ab90]">Your {kind.toLowerCase()} request{projectName ? ` for ${projectName}` : ""} has been recorded. Our team will reach out shortly. <span className="block pt-1 text-xs">(Demo mode: saved in this browser; live delivery needs a backend.)</span></p>
    </div>
  );
  const field = "min-h-[44px] w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-base text-[#f5efe3] placeholder:text-[#b8ab90]/70 transition sm:text-sm";
  const tab = (active: boolean) =>
    `flex min-h-[40px] flex-1 items-center justify-center rounded-lg px-3 text-sm font-bold transition ${active ? "btn-gold" : "text-[#b8ab90] hover:text-[#ecd28a]"}`;
  return (
    <form onSubmit={submit} className="rounded-2xl border border-[#c9a24b]/30 bg-[#141210]/90 p-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,.8)]" noValidate>
      <div className="flex items-center gap-2.5">
        <Image src="/logo-icon.png" alt="TrustBuild Estates" width={80} height={62} className="h-8 w-auto rounded object-cover" />
        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#c9a24b]">TrustBuild Estates</span>
      </div>
      <div className="mt-4 flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1" role="tablist" aria-label="Enquiry type">
        <button type="button" role="tab" aria-selected={kind === "Enquiry"} onClick={() => { setKind("Enquiry"); setErr(""); }} className={tab(kind === "Enquiry")}>Enquire</button>
        <button type="button" role="tab" aria-selected={kind === "Callback"} onClick={() => { setKind("Callback"); setErr(""); }} className={tab(kind === "Callback")}>Callback</button>
      </div>
      <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold leading-tight text-[#f5efe3]">
        {kind === "Callback" ? "Request a Callback" : "Enquire Now"}
      </h3>
      {projectName && <p className="mt-0.5 text-[13px] text-[#b8ab90]">for <span className="text-[#ecd28a]">{projectName}</span></p>}
      <div className="mt-3.5 grid gap-2.5">
        <input className={field} placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={field} placeholder="Phone / WhatsApp number *" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className={field} placeholder="Email (optional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        {kind === "Callback" && (
          <select className={field} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} aria-label="Preferred time">
            <option value="">Preferred callback time</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        )}
        <textarea className={field} rows={2} placeholder="What are you looking for? (location, budget, BHK…)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {err && <p className="text-sm text-red-300">{err}</p>}
        <button className="btn-gold glow-pulse min-h-[48px] rounded-lg px-6 py-3 font-bold">{kind === "Callback" ? "Request Callback" : "Submit Enquiry"}</button>
        <p className="text-center text-[11px] leading-snug text-[#b8ab90]/70">No spam. Your details are used only to respond to this enquiry.</p>
      </div>
    </form>
  );
}

/* ---------- FAQ accordion ---------- */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <div key={f.q} className={`accordion-row overflow-hidden rounded-2xl border border-white/10 bg-[#141210] ${open === i ? "open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold sm:px-6 sm:py-5 text-[#f5efe3]">
            {f.q}<span className="accordion-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9a24b]/50 text-[#c9a24b]"><Plus size={17} /></span>
          </button>
          <div className="grid transition-all duration-500" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
            <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:pb-6 text-[#b8ab90]">{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export { KeyRound };
