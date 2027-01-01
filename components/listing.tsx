"use client";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { types, statuses } from "@/lib/data";
import { ProjectCard, Reveal } from "./client";
import { useCms } from "./cms";

export default function Listing() {
  const { projects: cmsProjects } = useCms();
  const cities = [...new Set(cmsProjects.map((project) => project.city))];
  const [q, setQ] = useState(""); const [city, setCity] = useState(""); const [type, setType] = useState("");
  const [bhk, setBhk] = useState(""); const [status, setStatus] = useState(""); const [sort, setSort] = useState("featured");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setCity(p.get("city") || ""); setType(p.get("type") || ""); setBhk(p.get("bhk") || "");
  }, []);
  const list = useMemo(() => {
    let r = cmsProjects.filter((p) =>
      (!city || p.city === city) && (!type || p.type === type) && (!status || p.status === status) &&
      (!bhk || p.bhk.includes(Number(bhk))) &&
      (!q || `${p.name} ${p.location} ${p.city} ${p.type}`.toLowerCase().includes(q.toLowerCase())));
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "city") r = [...r].sort((a, b) => a.city.localeCompare(b.city));
    if (sort === "featured") r = [...r].sort((a, b) => Number(b.featured || false) - Number(a.featured || false));
    return r;
  }, [q, city, type, bhk, status, sort, cmsProjects]);
  const sel = "min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141210] px-3.5 py-3 text-base text-[#f5efe3] sm:px-4 sm:text-sm";
  return (
    <div>
      <div className="fade-up d3 rounded-3xl border border-[#c9a24b]/30 bg-[#100e0b] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-[#c9a24b]"><SlidersHorizontal size={16} /> Filter Properties</div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 xl:grid-cols-6">
          <label className="relative col-span-2 xl:col-span-2">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#b8ab90]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search project or location…" className={`${sel} w-full pl-10`} />
          </label>
          <select aria-label="City" className={sel} value={city} onChange={(e) => setCity(e.target.value)}><option value="">All Locations</option>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          <select aria-label="Type" className={sel} value={type} onChange={(e) => setType(e.target.value)}><option value="">All Types</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
          <select aria-label="BHK" className={sel} value={bhk} onChange={(e) => setBhk(e.target.value)}><option value="">Any BHK</option>{[2, 3, 4, 5].map((b) => <option key={b} value={b}>{b} BHK</option>)}</select>
          <select aria-label="Status" className={sel} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Any Status</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <div className="no-scrollbar -mx-4 mt-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {["", ...types].map((t) => (
            <button key={t || "all"} onClick={() => setType(t)}
              className={`pill-link flex min-h-[44px] flex-none items-center rounded-full px-5 py-2.5 text-sm font-semibold active:scale-95 ${type === t ? "btn-gold" : "border border-[#c9a24b]/35 text-[#d8cdb2] hover:border-[#c9a24b] hover:text-[#ecd28a]"}`}>
              {t === "" ? "All Properties" : t === "Plot" ? "Plots" : t + "s"}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#b8ab90]"><strong className="text-[#ecd28a]">{list.length}</strong> sample {list.length === 1 ? "property" : "properties"} found</p>
          <select aria-label="Sort" className={sel} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Featured first</option><option value="name">Sort: Name A–Z</option><option value="city">Sort: Location</option>
          </select>
        </div>
      </div>
      {list.length === 0 ? (
        <div className="fade-up mt-14 rounded-3xl border border-dashed border-[#c9a24b]/40 px-6 py-16 text-center">
          <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">No sample properties match those filters</p>
          <button onClick={() => { setQ(""); setCity(""); setType(""); setBhk(""); setStatus(""); }} className="btn-gold mt-5 rounded-full px-6 py-3 font-bold">Clear all filters</button>
        </div>
      ) : (
        <div key={`${q}|${city}|${type}|${bhk}|${status}|${sort}`} className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {list.map((p, i) => (
            <div key={p.slug} className="fade-up" style={{ animationDelay: `${(i % 6) * 90}ms` }}><ProjectCard p={p} /></div>
          ))}
        </div>
      )}
    </div>
  );
}
