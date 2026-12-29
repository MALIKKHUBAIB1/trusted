import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, BedDouble, Maximize, Building2, Check, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { projects, SAMPLE_NOTE } from "@/lib/data";
import { Reveal, EnquiryForm, ProjectCard, DetailSubNav } from "@/components/client";
import { Gallery, VirtualTour, BrochureButton, FloorPlans, EmiCalculator, SpecsAccordion, Walkthrough } from "@/components/detail";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.location}`,
    description: `${p.tagline} ${p.type} in ${p.location}. Price on request. ${SAMPLE_NOTE}`,
    openGraph: { title: p.name, description: p.tagline, images: [p.image] },
  };
}

function Head({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal>
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">{kicker}</p>
      <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-3xl font-bold text-[#f5efe3] sm:text-4xl">{title}</h2>
      <div className="gold-line mt-5 w-32" />
    </Reveal>
  );
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const similar = projects.filter((x) => x.slug !== p.slug && (x.city === p.city || x.type === p.type)).slice(0, 3);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 md:pb-20">
      <nav className="fade-up flex flex-wrap items-center gap-1.5 text-sm text-[#b8ab90]">
        <Link href="/" className="hover:text-[#ecd28a]">Home</Link><ChevronRight size={14} />
        <Link href="/projects" className="hover:text-[#ecd28a]">Projects</Link><ChevronRight size={14} />
        <span className="text-[#ecd28a]">{p.name}</span>
      </nav>

      <div className="fade-up d1 mt-5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#c9a24b] px-3.5 py-1 text-xs font-bold text-black">Sample Listing</span>
            <span className="rounded-full border border-[#c9a24b]/50 px-3.5 py-1 text-xs font-bold text-[#ecd28a]">{p.status}</span>
            <span className="rounded-full border border-white/20 px-3.5 py-1 text-xs font-semibold text-[#d8cdb2]">{p.type}</span>
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-[#f5efe3] sm:text-6xl">{p.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-[#d8cdb2]"><MapPin size={18} className="text-[#c9a24b]" />{p.location}</p>
          <p className="mt-2 max-w-2xl text-[#b8ab90]">{p.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <VirtualTour p={p} /><BrochureButton p={p} />
        </div>
      </div>

      <div className="fade-up d2 mt-8"><Gallery p={p} /></div>

      {/* key facts */}
      <Reveal className="mt-8">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-[#c9a24b]/25 bg-[#100e0b] p-6 lg:grid-cols-4">
          {[
            [Building2, "Project Type", p.type],
            [BedDouble, "Configurations", p.bhk[0] > 0 ? p.bhk.join(", ") + " BHK" : p.configurations[0].type],
            [Maximize, "Development Size", p.developmentSize],
            [Building2, "Total Units", p.totalUnits],
          ].map(([Icon, label, val]: any, i) => (
            <div key={i} className="flex gap-3.5">
              <Icon className="mt-1 shrink-0 text-[#c9a24b]" size={24} />
              <div><p className="text-xs uppercase tracking-wider text-[#b8ab90]">{label}</p>
              <p className="mt-1 font-semibold text-[#f5efe3]">{val}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[#b8ab90]/80">{SAMPLE_NOTE} No RERA number is claimed for sample listings; verified RERA details will appear here for real projects.</p>
      </Reveal>

      <DetailSubNav items={[
        { id: "overview", label: "Overview" },
        { id: "configurations", label: "Configurations" },
        { id: "floor-plans", label: "Floor Plans" },
        { id: "walkthrough", label: "Walkthrough" },
        { id: "amenities", label: "Amenities" },
        { id: "specifications", label: "Specifications" },
        { id: "location", label: "Location" },
        { id: "emi", label: "EMI Calculator" },
        { id: "enquire", label: "Enquire" },
      ]} />

      <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-16">
          <section id="overview" className="scroll-mt-36">
            <Head kicker="Overview" title="About this project" />
            <Reveal delay={100}><p className="mt-6 leading-relaxed text-[#d8cdb2]">{p.overview}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm text-[#e6dcc4]"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={17} />{h}</li>)}
              </ul>
            </Reveal>
          </section>

          <section id="configurations" className="scroll-mt-36">
            <Head kicker="Configurations" title="Homes & pricing" />
            <Reveal delay={100}>
              <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-[#c9a24b]/15 text-[#ecd28a]"><tr>
                    <th className="px-5 py-4 font-bold">Type</th><th className="px-5 py-4 font-bold">Configuration</th>
                    <th className="px-5 py-4 font-bold">Size</th><th className="px-5 py-4 font-bold">Price</th><th className="px-5 py-4" />
                  </tr></thead>
                  <tbody>
                    {p.configurations.map((c, i) => (
                      <tr key={i} className="border-t border-white/8 transition hover:bg-white/[0.03]">
                        <td className="px-5 py-4 font-semibold text-[#f5efe3]">{c.type}</td>
                        <td className="px-5 py-4 text-[#d8cdb2]">{c.bhk > 0 ? `${c.bhk} BHK` : "—"}</td>
                        <td className="px-5 py-4 text-[#d8cdb2]">{c.size}</td>
                        <td className="px-5 py-4 font-semibold text-[#ecd28a]">{c.price}</td>
                        <td className="px-5 py-4"><a href="#enquire" className="font-semibold text-[#ecd28a] hover:underline">Enquire →</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </section>

          <section id="floor-plans" className="scroll-mt-36">
            <Head kicker="Floor Plans" title="Layouts, at a glance" />
            <div className="mt-7"><FloorPlans p={p} /></div>
          </section>

          <section id="walkthrough" className="scroll-mt-36">
            <Head kicker="Walkthrough" title="See it before you visit" />
            <Reveal delay={100} variant="clip"><div className="mt-7"><Walkthrough p={p} /></div></Reveal>
          </section>

          <section id="amenities" className="scroll-mt-36">
            <Head kicker="Amenities" title="Life, upgraded" />
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {p.amenities.map((a, i) => (
                <Reveal key={a} delay={(i % 3) * 80}>
                  <div className="card-lift group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#141210] px-4 py-4 text-sm font-medium text-[#e6dcc4]">
                    <Check className="hover-icon shrink-0 text-[#c9a24b]" size={17} />{a}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#b8ab90]/80">Sample amenity list — final amenities as per approved project documents.</p>
          </section>

          <section id="specifications" className="scroll-mt-36">
            <Head kicker="Specifications" title="Details, in one place" />
            <Reveal delay={100}><div className="mt-7"><SpecsAccordion p={p} /></div></Reveal>
          </section>

          <section id="location" className="scroll-mt-36">
            <Head kicker="Location" title="Connectivity" />
            <Reveal delay={100}>
              <ul className="mt-6 divide-y divide-white/8 rounded-3xl border border-white/10 bg-[#100e0b] px-6">
                {p.connectivity.map((c) => (
                  <li key={c.place} className="group flex items-center justify-between gap-4 py-4 transition hover:bg-white/[0.02]">
                    <span className="flex items-center gap-2.5 text-sm text-[#e6dcc4]"><MapPin size={16} className="shrink-0 text-[#c9a24b]" />{c.place}</span>
                    <span className="text-sm font-semibold text-[#ecd28a]">{c.distance}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section id="emi" className="scroll-mt-36"><Reveal><EmiCalculator /></Reveal></section>
        </div>

        <aside id="enquire" className="no-scrollbar space-y-6 scroll-mt-36 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
          <Reveal><EnquiryForm projectName={p.name} kind="Enquiry" /></Reveal>
          <Reveal delay={120}><EnquiryForm projectName={p.name} kind="Callback" /></Reveal>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-20">
          <Head kicker="Keep Exploring" title="Similar sample properties" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((x, i) => <Reveal key={x.slug} delay={i * 100}><ProjectCard p={x} /></Reveal>)}
          </div>
        </section>
      )}

      {/* sticky mobile CTA for this project */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#c9a24b]/30 bg-black/92 backdrop-blur md:hidden">
        <a href="#enquire" className="flex items-center justify-center gap-1.5 py-3.5 text-sm font-semibold text-[#ecd28a]"><Phone size={16} /> Call</a>
        <a href="#enquire" className="btn-gold flex items-center justify-center py-3.5 text-sm font-bold">Enquire Now</a>
        <a href="#enquire" className="flex items-center justify-center gap-1.5 py-3.5 text-sm font-semibold text-[#ecd28a]"><MessageCircle size={16} /> WhatsApp</a>
      </div>
    </div>
  );
}
