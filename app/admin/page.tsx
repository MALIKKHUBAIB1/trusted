"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Users, Building2, Settings, LogOut, Search, Trash2, Plus, Save,
  Phone, Mail, MapPin, ExternalLink, Download, Pencil, X,
} from "lucide-react";
import { projects as defaultProjects, type Project, type ProjectType, type ProjectStatus } from "@/lib/data";
import {
  CMS_PROJECTS_KEY, CMS_SETTINGS_KEY, DEFAULT_SETTINGS, type CmsSettings,
} from "@/components/cms";

type Tab = "dashboard" | "leads" | "projects" | "content" | "settings";
type Lead = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  kind?: string;
  project?: string;
  time?: string;
  at?: string;
};

const emptyProject: Project = {
  slug: "", name: "", city: "", location: "", type: "Apartment", status: "Ongoing",
  bhk: [2, 3], developmentSize: "", totalUnits: "", image: "/images/photo-1600585154340-be6161a56a0c.jpg",
  gallery: [], tagline: "", overview: "", highlights: [], configurations: [],
  amenities: [], connectivity: [], featured: false,
};

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [settings, setSettings] = useState<CmsSettings>(DEFAULT_SETTINGS);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadSearch, setLeadSearch] = useState("");
  const [editing, setEditing] = useState<Project | null>(null);
  const [saved, setSaved] = useState("");

  useEffect(() => {
    try {
      const storedProjects = localStorage.getItem(CMS_PROJECTS_KEY);
      const storedSettings = localStorage.getItem(CMS_SETTINGS_KEY);
      const storedLeads = localStorage.getItem("trustbuild_leads");
      if (storedProjects) setProjects(JSON.parse(storedProjects));
      if (storedSettings) {
        const parsed = JSON.parse(storedSettings);
        const merged = { ...DEFAULT_SETTINGS, ...parsed };
        if (!parsed.heroSlides) {
          merged.heroSlides[0] = {
            ...merged.heroSlides[0],
            kicker: merged.heroKicker,
            title: merged.heroTitle,
            description: merged.heroDescription,
          };
        }
        setSettings(merged);
      }
      if (storedLeads) setLeads(JSON.parse(storedLeads).reverse());
    } catch {
      setProjects(defaultProjects);
    }
  }, []);

  const filteredLeads = useMemo(() => {
    const q = leadSearch.toLowerCase();
    return leads.filter((lead) => [lead.name, lead.phone, lead.email, lead.project, lead.message, lead.kind]
      .some((value) => (value || "").toLowerCase().includes(q)));
  }, [leads, leadSearch]);

  const notifySaved = (message: string) => {
    setSaved(message);
    window.dispatchEvent(new Event("trustbuild-cms-updated"));
    window.setTimeout(() => setSaved(""), 2200);
  };

  const saveProjects = (next: Project[]) => {
    setProjects(next);
    localStorage.setItem(CMS_PROJECTS_KEY, JSON.stringify(next));
    notifySaved("Projects updated");
  };

  const saveSettings = () => {
    const normalized = { ...settings, heroSlides: [...settings.heroSlides] };
    normalized.heroKicker = normalized.heroSlides[0]?.kicker ?? settings.heroKicker;
    normalized.heroTitle = normalized.heroSlides[0]?.title ?? settings.heroTitle;
    normalized.heroDescription = normalized.heroSlides[0]?.description ?? settings.heroDescription;
    localStorage.setItem(CMS_SETTINGS_KEY, JSON.stringify(normalized));
    setSettings(normalized);
    notifySaved("Website settings updated");
  };

  const deleteLead = (index: number) => {
    const target = filteredLeads[index];
    if (!target) return;
    const next = leads.filter((lead) => lead !== target);
    const chronological = [...next].reverse();
    setLeads(next);
    localStorage.setItem("trustbuild_leads", JSON.stringify(chronological));
  };

  const exportLeads = () => {
    const headers = ["Name", "Phone", "Email", "Kind", "Project", "Message", "Time", "Date"];
    const rows = filteredLeads.map((l) => [l.name, l.phone, l.email, l.kind, l.project, l.message, l.time, l.at]);
    const csv = [headers, ...rows].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "trustbuild-leads.csv"; a.click(); URL.revokeObjectURL(url);
  };

  const saveProject = () => {
    if (!editing || !editing.name.trim() || !editing.slug.trim()) return;
    const next = projects.some((p) => p.slug === editing.slug)
      ? projects.map((p) => p.slug === editing.slug ? editing : p)
      : [...projects, editing];
    saveProjects(next);
    setEditing(null);
  };

  const nav = [
    ["dashboard", LayoutDashboard, "Overview"],
    ["leads", Users, "Leads"],
    ["projects", Building2, "Projects"],
    ["content", Pencil, "Website Content"],
    ["settings", Settings, "Settings"],
  ] as const;

  return (
    <div className="fixed inset-0 z-[100] grid grid-cols-1 grid-rows-[64px_minmax(0,1fr)] overflow-hidden bg-[#090807] text-[#f5efe3] md:grid-cols-[240px_1fr] md:grid-rows-1">
      <aside className="flex border-b border-white/10 bg-[#100e0b] md:flex-col md:border-b-0 md:border-r">
        <div className="flex h-16 items-center px-5 md:h-20">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[#ecd28a]">TRUSTBUILD</p>
            <p className="text-[9px] tracking-[0.35em] text-[#b8ab90]">ADMIN PANEL</p>
          </div>
        </div>
        <nav className="flex flex-1 gap-1 overflow-x-auto px-2 md:flex-col md:overflow-visible md:p-3">
          {nav.map(([id, Icon, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`flex min-w-[44px] items-center gap-3 rounded-xl px-3 py-3 text-sm transition md:w-full ${tab === id ? "bg-[#c9a24b] text-black font-bold" : "text-[#b8ab90] hover:bg-white/5 hover:text-[#ecd28a]"}`}>
              <Icon size={18} /><span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </nav>
        <a href="/" className="hidden items-center gap-2 p-5 text-sm text-[#b8ab90] hover:text-[#ecd28a] md:flex"><LogOut size={17} /> View Website</a>
      </aside>

      <main className="min-w-0 overflow-y-auto">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#090807]/95 px-4 backdrop-blur md:h-20 md:px-8">
          <div>
            <p className="text-xs text-[#b8ab90]">TrustBuild Estates</p>
            <h1 className="font-[family-name:var(--font-display)] text-xl font-bold md:text-2xl">
              {tab === "dashboard" ? "Dashboard" : nav.find((n) => n[0] === tab)?.[2]}
            </h1>
          </div>
          {saved && <p className="rounded-full bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300">{saved}</p>}
          <a href="/" className="rounded-lg border border-[#c9a24b]/30 p-2 text-[#ecd28a] md:hidden" aria-label="View website"><ExternalLink size={18} /></a>
        </header>

        <div className="p-4 md:p-8">
          {tab === "dashboard" && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Total Leads", leads.length, Users],
                  ["Active Projects", projects.length, Building2],
                  ["Enquiries", leads.filter((l) => l.kind !== "Callback").length, Mail],
                  ["Callback Requests", leads.filter((l) => l.kind === "Callback").length, Phone],
                ].map(([label, value, Icon]: any) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-[#141210] p-5">
                    <div className="flex items-center justify-between"><p className="text-sm text-[#b8ab90]">{label}</p><Icon size={20} className="text-[#c9a24b]" /></div>
                    <p className="mt-4 text-3xl font-bold">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#141210]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <h2 className="font-bold">Recent Leads</h2><button onClick={() => setTab("leads")} className="text-sm text-[#c9a24b]">View all</button>
                </div>
                {leads.length === 0 ? <p className="p-8 text-center text-sm text-[#b8ab90]">No leads received yet.</p> :
                  leads.slice(0, 6).map((lead, i) => (
                    <div key={i} className="grid gap-2 border-b border-white/5 px-5 py-4 sm:grid-cols-[1fr_180px_140px] sm:items-center">
                      <div><p className="font-semibold">{lead.name || "Unknown"}</p><p className="text-xs text-[#b8ab90]">{lead.project || "General enquiry"}</p></div>
                      <p className="text-sm">{lead.phone}</p><p className="text-xs text-[#b8ab90]">{lead.at ? new Date(lead.at).toLocaleString() : ""}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {tab === "leads" && (
            <div>
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-md flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b8ab90]" size={17} />
                  <input value={leadSearch} onChange={(e) => setLeadSearch(e.target.value)} placeholder="Search leads..." className="w-full rounded-xl border border-white/10 bg-[#141210] py-3 pl-10 pr-4 text-sm" />
                </div>
                <button onClick={exportLeads} className="flex items-center justify-center gap-2 rounded-xl bg-[#c9a24b] px-4 py-3 text-sm font-bold text-black"><Download size={17} /> Export CSV</button>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                {filteredLeads.length === 0 ? <p className="p-10 text-center text-sm text-[#b8ab90]">No leads found.</p> :
                  filteredLeads.map((lead, i) => (
                    <div key={i} className="grid gap-3 border-b border-white/5 p-5 lg:grid-cols-[180px_180px_150px_1fr_44px] lg:items-start">
                      <div><p className="font-bold">{lead.name}</p><p className="mt-1 text-xs text-[#c9a24b]">{lead.kind}</p></div>
                      <div className="text-sm"><p>{lead.phone}</p><p className="mt-1 text-[#b8ab90]">{lead.email || "-"}</p></div>
                      <p className="text-sm text-[#b8ab90]">{lead.project || "General"}</p>
                      <p className="text-sm leading-relaxed text-[#d8cdb2]">{lead.message || "-"}</p>
                      <button onClick={() => deleteLead(i)} className="text-[#b8ab90] hover:text-red-300" aria-label="Delete lead"><Trash2 size={17} /></button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {tab === "projects" && (
            <div>
              <div className="mb-5 flex justify-end">
                <button onClick={() => setEditing({ ...emptyProject, slug: `project-${Date.now()}` })} className="flex items-center gap-2 rounded-xl bg-[#c9a24b] px-4 py-3 text-sm font-bold text-black"><Plus size={18} /> Add Project</button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {projects.map((project) => (
                  <div key={project.slug} className="overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                    <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(transparent,rgba(0,0,0,.7)),url(${project.image})` }} />
                    <div className="p-5">
                      <p className="text-xs text-[#c9a24b]">{project.type} · {project.city}</p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold">{project.name}</h3>
                      <div className="mt-4 flex gap-2">
                        <button onClick={() => setEditing(JSON.parse(JSON.stringify(project)))} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-sm"><Pencil size={15} /> Edit</button>
                        <button onClick={() => { if (confirm(`Delete ${project.name}?`)) saveProjects(projects.filter((p) => p.slug !== project.slug)); }} className="rounded-lg border border-red-400/20 px-3 text-red-300"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "content" && (
            <div className="grid max-w-4xl gap-5">
              <Field label="Hero category" value={settings.heroKicker} onChange={(v) => setSettings({ ...settings, heroKicker: v, heroSlides: settings.heroSlides.map((s, i) => i === 0 ? { ...s, kicker: v } : s) })} />
              <Field label="Hero title" value={settings.heroTitle} onChange={(v) => setSettings({ ...settings, heroTitle: v, heroSlides: settings.heroSlides.map((s, i) => i === 0 ? { ...s, title: v } : s) })} />
              <TextArea label="Hero description" value={settings.heroDescription} onChange={(v) => setSettings({ ...settings, heroDescription: v, heroSlides: settings.heroSlides.map((s, i) => i === 0 ? { ...s, description: v } : s) })} />
              <Field label="About section kicker" value={settings.aboutKicker} onChange={(v) => setSettings({ ...settings, aboutKicker: v })} />
              <Field label="About section title" value={settings.aboutTitle} onChange={(v) => setSettings({ ...settings, aboutTitle: v })} />
              <TextArea label="About description" value={settings.aboutDescription} onChange={(v) => setSettings({ ...settings, aboutDescription: v })} />
              <TextArea label="About bullet points (one per line)" value={settings.aboutBullets} onChange={(v) => setSettings({ ...settings, aboutBullets: v })} />
              <Field label="Growth corridor kicker" value={settings.growthKicker} onChange={(v) => setSettings({ ...settings, growthKicker: v })} />
              <Field label="Growth corridor title" value={settings.growthTitle} onChange={(v) => setSettings({ ...settings, growthTitle: v })} />
              <TextArea label="Growth corridor description" value={settings.growthDescription} onChange={(v) => setSettings({ ...settings, growthDescription: v })} />
              <Field label="Contact page heading" value={settings.contactHeading} onChange={(v) => setSettings({ ...settings, contactHeading: v })} />
              <TextArea label="Contact page description" value={settings.contactDescription} onChange={(v) => setSettings({ ...settings, contactDescription: v })} />
              <Field label="FAQ & enquiry heading" value={settings.enquiryHeading} onChange={(v) => setSettings({ ...settings, enquiryHeading: v })} />
              <TextArea label="FAQ & enquiry description" value={settings.enquiryDescription} onChange={(v) => setSettings({ ...settings, enquiryDescription: v })} />
              <Field label="Top picks section kicker" value={settings.topPicksKicker} onChange={(v) => setSettings({ ...settings, topPicksKicker: v })} />
              <Field label="Top picks heading" value={settings.topPicksTitle} onChange={(v) => setSettings({ ...settings, topPicksTitle: v })} />
              <TextArea label="Top picks description" value={settings.topPicksDescription} onChange={(v) => setSettings({ ...settings, topPicksDescription: v })} />
              <TextArea label="Growth corridor highlight cards (one per line)" value={settings.growthPoints.join("\n")} onChange={(v) => setSettings({ ...settings, growthPoints: v.split("\n").filter(Boolean) })} />
              <Field label="Locations section kicker" value={settings.locationsKicker} onChange={(v) => setSettings({ ...settings, locationsKicker: v })} />
              <Field label="Locations section heading" value={settings.locationsTitle} onChange={(v) => setSettings({ ...settings, locationsTitle: v })} />
              <Field label="Region section kicker" value={settings.regionKicker} onChange={(v) => setSettings({ ...settings, regionKicker: v })} />
              <Field label="Region section heading" value={settings.regionTitle} onChange={(v) => setSettings({ ...settings, regionTitle: v })} />
              <TextArea label="Region section description" value={settings.regionDescription} onChange={(v) => setSettings({ ...settings, regionDescription: v })} />
              <Field label="Promise heading" value={settings.promiseTitle} onChange={(v) => setSettings({ ...settings, promiseTitle: v })} />
              <TextArea label="Promise description" value={settings.promiseDescription} onChange={(v) => setSettings({ ...settings, promiseDescription: v })} />
              <Field label="Property types section kicker" value={settings.propertyTypesKicker} onChange={(v) => setSettings({ ...settings, propertyTypesKicker: v })} />
              <Field label="Property types section heading" value={settings.propertyTypesTitle} onChange={(v) => setSettings({ ...settings, propertyTypesTitle: v })} />
              <Field label="How it works kicker" value={settings.stepsKicker} onChange={(v) => setSettings({ ...settings, stepsKicker: v })} />
              <Field label="How it works heading" value={settings.stepsTitle} onChange={(v) => setSettings({ ...settings, stepsTitle: v })} />
              <Field label="View projects button label" value={settings.viewProjectsLabel} onChange={(v) => setSettings({ ...settings, viewProjectsLabel: v })} />
              <Field label="Why choose us kicker" value={settings.whyChooseKicker} onChange={(v) => setSettings({ ...settings, whyChooseKicker: v })} />
              <Field label="Why choose us heading" value={settings.whyChooseTitle} onChange={(v) => setSettings({ ...settings, whyChooseTitle: v })} />
              <TextArea label="Why choose us points (one per line)" value={settings.whyChoosePoints.join("\n")} onChange={(v) => setSettings({ ...settings, whyChoosePoints: v.split("\n").filter(Boolean) })} />
              <Field label="Insights section kicker" value={settings.insightsKicker} onChange={(v) => setSettings({ ...settings, insightsKicker: v })} />
              <Field label="Insights section heading" value={settings.insightsTitle} onChange={(v) => setSettings({ ...settings, insightsTitle: v })} />
              <Field label="About approach heading" value={settings.aboutApproachTitle} onChange={(v) => setSettings({ ...settings, aboutApproachTitle: v })} />
              <TextArea label="About approach description" value={settings.aboutApproachDescription} onChange={(v) => setSettings({ ...settings, aboutApproachDescription: v })} />
              <Field label="About page note" value={settings.aboutNote} onChange={(v) => setSettings({ ...settings, aboutNote: v })} />
              <Field label="Projects page kicker" value={settings.projectsKicker} onChange={(v) => setSettings({ ...settings, projectsKicker: v })} />
              <Field label="Projects page heading" value={settings.projectsTitle} onChange={(v) => setSettings({ ...settings, projectsTitle: v })} />
              <TextArea label="Projects page description" value={settings.projectsDescription} onChange={(v) => setSettings({ ...settings, projectsDescription: v })} />
              <TextArea label="Amenities marquee (one per line)" value={settings.amenities.join("\n")} onChange={(v) => setSettings({ ...settings, amenities: v.split("\n").filter(Boolean) })} />
              <JsonField label="Homepage trust cards (JSON)" value={settings.trustPoints} onChange={(v) => setSettings({ ...settings, trustPoints: v })} />
              <JsonField label="Property type cards (JSON)" value={settings.propertyTypes} onChange={(v) => setSettings({ ...settings, propertyTypes: v })} />
              <JsonField label="How it works steps (JSON)" value={settings.steps} onChange={(v) => setSettings({ ...settings, steps: v })} />
              <JsonField label="Insights cards (JSON)" value={settings.insights} onChange={(v) => setSettings({ ...settings, insights: v })} />
              <JsonField label="Latest updates cards (JSON)" value={settings.updates} onChange={(v) => setSettings({ ...settings, updates: v })} />
              <JsonField label="FAQ questions and answers (JSON)" value={settings.faqs} onChange={(v) => setSettings({ ...settings, faqs: v })} />
              <JsonField label="Hero slides (JSON)" value={settings.heroSlides} onChange={(v) => setSettings({ ...settings, heroSlides: v })} />
              <Field label="About section image URL" value={settings.aboutImage} onChange={(v) => setSettings({ ...settings, aboutImage: v })} />
              <Field label="Growth corridor background image URL" value={settings.growthImage} onChange={(v) => setSettings({ ...settings, growthImage: v })} />
              <TextArea label="Brochure disclaimer" value={settings.brochureDisclaimer} onChange={(v) => setSettings({ ...settings, brochureDisclaimer: v })} />
              <TextArea label="Project page disclaimer" value={settings.projectDisclaimer} onChange={(v) => setSettings({ ...settings, projectDisclaimer: v })} />
              <button onClick={saveSettings} className="flex w-fit items-center gap-2 rounded-xl bg-[#c9a24b] px-5 py-3 font-bold text-black"><Save size={18} /> Save Website Content</button>
            </div>
          )}

          {tab === "settings" && (
            <div className="grid max-w-4xl gap-5">
              <Field label="Brand name" value={settings.brandName} onChange={(v) => setSettings({ ...settings, brandName: v })} />
              <Field label="Brand tagline" value={settings.tagline} onChange={(v) => setSettings({ ...settings, tagline: v })} />
              <Field label="Phone" value={settings.phone} onChange={(v) => setSettings({ ...settings, phone: v })} />
              <Field label="WhatsApp number" value={settings.whatsapp} onChange={(v) => setSettings({ ...settings, whatsapp: v })} />
              <Field label="Email" value={settings.email} onChange={(v) => setSettings({ ...settings, email: v })} />
              <Field label="Office / service area" value={settings.address} onChange={(v) => setSettings({ ...settings, address: v })} />
              <Field label="Office address label" value={settings.contactOfficeLabel} onChange={(v) => setSettings({ ...settings, contactOfficeLabel: v })} />
              <Field label="Working hours" value={settings.workingHours} onChange={(v) => setSettings({ ...settings, workingHours: v })} />
              <TextArea label="Footer description" value={settings.footerDescription} onChange={(v) => setSettings({ ...settings, footerDescription: v })} />
              <TextArea label="Footer copyright / notice" value={settings.footerCopyright} onChange={(v) => setSettings({ ...settings, footerCopyright: v })} />
              <button onClick={saveSettings} className="flex w-fit items-center gap-2 rounded-xl bg-[#c9a24b] px-5 py-3 font-bold text-black"><Save size={18} /> Save Settings</button>
            </div>
          )}
        </div>
      </main>

      {editing && (
        <div className="absolute inset-0 z-50 grid place-items-center bg-black/75 p-3 backdrop-blur-sm">
          <div className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#c9a24b]/30 bg-[#100e0b] p-5 shadow-2xl md:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">{projects.some((p) => p.slug === editing.slug) ? "Edit Project" : "Add Project"}</h2>
              <button onClick={() => setEditing(null)} className="rounded-lg p-2 hover:bg-white/5"><X size={20} /></button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Project name" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
              <Field label="Slug" value={editing.slug} onChange={(v) => setEditing({ ...editing, slug: v.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} />
              <Field label="City" value={editing.city} onChange={(v) => setEditing({ ...editing, city: v })} />
              <Field label="Location" value={editing.location} onChange={(v) => setEditing({ ...editing, location: v })} />
              <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-[#b8ab90]">Type
                <select value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value as ProjectType })} className="rounded-xl border border-white/10 bg-[#141210] px-4 py-3 text-sm normal-case text-[#f5efe3]">
                  {["Villa", "Apartment", "Plot", "Commercial"].map((v) => <option key={v}>{v}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-[#b8ab90]">Status
                <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as ProjectStatus })} className="rounded-xl border border-white/10 bg-[#141210] px-4 py-3 text-sm normal-case text-[#f5efe3]">
                  {["Ongoing", "Ready to Move", "Upcoming"].map((v) => <option key={v}>{v}</option>)}
                </select>
              </label>
              <Field label="Image URL" value={editing.image} onChange={(v) => setEditing({ ...editing, image: v })} />
              <Field label="Development size" value={editing.developmentSize} onChange={(v) => setEditing({ ...editing, developmentSize: v })} />
              <Field label="Total units" value={editing.totalUnits} onChange={(v) => setEditing({ ...editing, totalUnits: v })} />
              <Field label="BHK options (comma separated; use 0 for plots)" value={editing.bhk.join(", ")} onChange={(v) => setEditing({ ...editing, bhk: v.split(",").map((n) => Number(n.trim())).filter(Number.isFinite) })} />
              <Field label="Tagline" value={editing.tagline} onChange={(v) => setEditing({ ...editing, tagline: v })} />
              <div className="sm:col-span-2"><TextArea label="Overview" value={editing.overview} onChange={(v) => setEditing({ ...editing, overview: v })} /></div>
              <div className="sm:col-span-2"><TextArea label="Project highlights (one per line)" value={editing.highlights.join("\n")} onChange={(v) => setEditing({ ...editing, highlights: v.split("\n").filter(Boolean) })} /></div>
              <div className="sm:col-span-2"><TextArea label="Amenities (comma separated)" value={editing.amenities.join(", ")} onChange={(v) => setEditing({ ...editing, amenities: v.split(",").map((x) => x.trim()).filter(Boolean) })} /></div>
              <div className="sm:col-span-2"><TextArea label="Gallery image URLs (one per line)" value={editing.gallery.join("\n")} onChange={(v) => setEditing({ ...editing, gallery: v.split("\n").filter(Boolean) })} /></div>
              <div className="sm:col-span-2"><JsonField label="Configurations and prices (JSON)" value={editing.configurations} onChange={(v) => setEditing({ ...editing, configurations: v })} /></div>
              <div className="sm:col-span-2"><JsonField label="Connectivity (JSON)" value={editing.connectivity} onChange={(v) => setEditing({ ...editing, connectivity: v })} /></div>
              <label className="flex items-center gap-3 text-sm sm:col-span-2"><input type="checkbox" checked={!!editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} className="accent-[#c9a24b]" /> Featured project</label>
            </div>
            <button onClick={saveProject} className="mt-6 flex items-center gap-2 rounded-xl bg-[#c9a24b] px-5 py-3 font-bold text-black"><Save size={18} /> Save Project</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-[#b8ab90]">
      {label}
      <input value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl border border-white/10 bg-[#141210] px-4 py-3 text-sm font-normal normal-case text-[#f5efe3] outline-none" />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-[#b8ab90]">
      {label}
      <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl border border-white/10 bg-[#141210] px-4 py-3 text-sm font-normal normal-case text-[#f5efe3] outline-none" />
    </label>
  );
}

function JsonField<T>({ label, value, onChange }: { label: string; value: T; onChange: (value: T) => void }) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");

  useEffect(() => {
    setText(JSON.stringify(value, null, 2));
  }, [value]);

  const update = (next: string) => {
    setText(next);
    try {
      onChange(JSON.parse(next) as T);
      setError("");
    } catch {
      setError("Enter valid JSON before saving.");
    }
  };

  return (
    <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-[#b8ab90]">
      {label}
      <textarea rows={8} value={text} onChange={(e) => update(e.target.value)} spellCheck={false} className="rounded-xl border border-white/10 bg-[#141210] px-4 py-3 font-mono text-xs font-normal normal-case text-[#f5efe3] outline-none" />
      {error && <span className="text-red-300">{error}</span>}
    </label>
  );
}
