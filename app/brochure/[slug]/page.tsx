import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, SAMPLE_NOTE } from "@/lib/data";
import PrintButton from "@/components/print-button";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export const metadata = { title: "Sample Brochure", robots: { index: false } };

export default async function Brochure({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
      <div className="fade-up overflow-hidden rounded-3xl border border-[#c9a24b]/35 bg-[#100e0b]">
        <div className="relative h-80">
          <Image src={p.image} alt={p.name} fill sizes="100vw" className="kenburns object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <Image src="/logo.png" alt="TrustBuild Estates" width={400} height={330} className="absolute left-5 top-5 h-24 w-auto rounded-xl object-cover ring-1 ring-[#c9a24b]/50" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="rounded-full bg-[#c9a24b] px-3.5 py-1 text-xs font-bold text-black">SAMPLE BROCHURE</span>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-white">{p.name}</h1>
            <p className="mt-1 text-[#e6dcc4]">{p.location} · {p.type} · {p.status}</p>
          </div>
        </div>
        <div className="fade-up d2 space-y-8 p-6 sm:p-10">
          <p className="leading-relaxed text-[#d8cdb2]">{p.overview}</p>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#ecd28a]">Configurations</h2>
            <ul className="mt-4 divide-y divide-white/8">
              {p.configurations.map((c, i) => (
                <li key={i} className="flex flex-wrap justify-between gap-2 py-3.5 text-sm">
                  <span className="font-semibold text-[#f5efe3]">{c.type}{c.bhk > 0 ? ` · ${c.bhk} BHK` : ""}</span>
                  <span className="text-[#b8ab90]">{c.size}</span>
                  <span className="font-semibold text-[#ecd28a]">{c.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#ecd28a]">Amenities</h2>
            <p className="mt-3 leading-relaxed text-[#d8cdb2]">{p.amenities.join(" · ")}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {p.gallery.slice(1, 5).map((g) => (
              <div key={g} className="img-zoom group relative h-44 overflow-hidden rounded-2xl">
                <Image src={g} alt="" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>
          <p className="rounded-2xl border border-dashed border-[#c9a24b]/40 p-5 text-sm text-[#b8ab90]">
            {SAMPLE_NOTE} This brochure is a design sample. Real brochures with verified pricing, approvals,
            RERA details and contact information will be issued for live projects.
          </p>
          <div className="no-print flex flex-wrap gap-3">
            <PrintButton />
          </div>
        </div>
      </div>
    </div>
  );
}
