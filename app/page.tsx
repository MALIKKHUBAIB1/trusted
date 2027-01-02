"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Check, ArrowRight, Building2, LandPlot, Store, TrendingUp, ClipboardList, ListChecks,
  Eye, KeyRound, Waves, Dumbbell, Trees, ShieldCheck, Car, Sparkles, MapPin,
} from "lucide-react";
import { Hero, Reveal, Counter, TopPicks, EnquiryForm, Faq, DetailSubNav, } from "@/components/client";
import { TRUST_POINTS } from "@/components/trust";
import { aboutImage } from "@/lib/data";
import { useCms } from "@/components/cms";

function SectionHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[#c9a24b] sm:text-xs sm:tracking-[0.4em]">{kicker}</p>
      <h2 className="head-settle mt-3 font-[family-name:var(--font-display)] text-[1.85rem] font-bold leading-[1.15] sm:leading-tight text-[#f5efe3] sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 max-w-2xl leading-relaxed text-[#b8ab90]">{sub}</p>}
      <div className="gold-line mt-6 w-40" />
    </Reveal>
  );
}

const PROPERTY_TYPES = [
  { icon: Building2, title: "Residential", text: "Apartments and villas for families who want space, light and a neighbourhood that grows with them.", href: "/projects?type=Apartment", img: "photo-1600596542815-ffad4c1539a9" },
  { icon: Store, title: "Commercial & Industrial", text: "Shops, office spaces and industrial options evaluated on footfall, connectivity and rental logic.", href: "/projects?type=Commercial", img: "photo-1486406146926-c627a92ad1ab" },
  { icon: LandPlot, title: "Plots", text: "Gated plotted developments in growth corridors — build now, or hold as the city expands around you.", href: "/projects?type=Plot", img: "photo-1568605114967-8130f3a36994" },
  { icon: TrendingUp, title: "Investment", text: "Opportunities screened for infrastructure triggers and exit liquidity. No return promises — only honest analysis.", href: "/projects", img: "photo-1512917774080-9991f1c4c750" },
];

const STEPS = [
  { icon: ClipboardList, title: "Tell us what you need", text: "Location, budget, purpose — home, business or investment. A 10-minute conversation is enough to start." },
  { icon: ListChecks, title: "Buying assistance", text: "We identify properties that match your area, lifestyle and budget — with honest pros, cons and total cost breakup." },
  { icon: Eye, title: "Convenient site visits", text: "Photos cannot give you the true feel of a property. We arrange guided visits so you can assess location and features yourself." },
  { icon: KeyRound, title: "Home loan & documentation", text: "Finance and paperwork support, introductions to lenders, and help till registry and handover — move forward with confidence." },
];

const AMENITIES = [
  { icon: Waves, label: "Pools & Clubhouses" }, { icon: Dumbbell, label: "Fitness & Sports" },
  { icon: Trees, label: "Green Open Spaces" }, { icon: ShieldCheck, label: "Gated Security" },
  { icon: Car, label: "EV-Ready Parking" }, { icon: Sparkles, label: "Premium Finishes" },
];

const INSIGHTS = [
  { tag: "Market Notes", title: "Mohali & the airport road corridor: what buyers should check first", img: "photo-1568605114967-8130f3a36994" },
  { tag: "Buying Guide", title: "Plot vs apartment in Chandigarh: a practical comparison", img: "photo-1600585154340-be6161a56a0c" },
  { tag: "Checklist", title: "Documents to verify before booking any property", img: "photo-1600607687939-ce8a6c25118c" },
];

export default function Home() {
  const { settings, projects: cmsProjects } = useCms();
  const pageCities = [...new Set(cmsProjects.map((project) => project.city))];
  const propertyTypes = settings.propertyTypes.map((type, i) => ({
    ...type, img: type.image, icon: PROPERTY_TYPES[i]?.icon ?? Building2,
  }));
  const steps = settings.steps.map((step, i) => ({ ...step, icon: STEPS[i]?.icon ?? ClipboardList }));
  const amenities = settings.amenities.map((label, i) => ({ label, icon: AMENITIES[i]?.icon ?? Sparkles }));
  const insights = settings.insights.map((insight, i) => ({
    ...insight, img: insight.image, fallbackImage: INSIGHTS[i]?.img ?? aboutImage,
  }));
  return (
    <>
      <Hero />
      <DetailSubNav items={[
          { id: "about", label: "About" }, { id: "featured", label: "Featured" },
          { id: "services", label: "Services" }, { id: "locations", label: "Locations" },
          { id: "insights", label: "Insights" }, { id: "enquire", label: "Enquire" },
        ]} />

      {/* trust points */}
      <section className="relative border-y border-[#c9a24b]/20 bg-[#100e0b]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {settings.trustPoints.map((t, i) => {
            const Icon = TRUST_POINTS[i % TRUST_POINTS.length].icon;
            return <Reveal key={`${t.title}-${i}`} delay={i * 110}>
              <span className="group inline-block"><Icon className="hover-icon text-[#c9a24b]" size={30} /></span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#b8ab90]">{t.text}</p>
            </Reveal>;
          })}
        </div>
      </section>

      {/* about */}
      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-36 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="img-zoom relative overflow-hidden rounded-3xl border border-[#c9a24b]/25">
            <Image src={settings.aboutImage} alt="Premium home interior" width={1200} height={900} className="h-[300px] w-full object-cover sm:h-[420px]" />
            <div className="on-media absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-black/75 px-4 py-3 backdrop-blur">
              <Image src="/logo-icon.png" alt="" width={80} height={62} className="h-11 w-auto rounded object-cover" />
              <div><p className="font-[family-name:var(--font-display)] font-bold text-[#ecd28a]">{settings.brandName} {settings.tagline}</p>
              <p className="text-xs text-[#b8ab90]">{settings.tagline}</p></div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHead kicker={settings.aboutKicker} title={<>{settings.aboutTitle}</>}
            sub={settings.aboutDescription} />
          <Reveal delay={150}>
            <ul className="mt-7 space-y-3">
              {settings.aboutBullets.split("\n").filter(Boolean).map((x) => (
                <li key={x} className="flex gap-3 text-[#e6dcc4]"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={19} />{x}</li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center sm:mt-9 sm:gap-6 sm:pt-7 sm:text-left">
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={cmsProjects.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Sample listings live</p></div>
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={pageCities.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Regions covered</p></div>
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={settings.propertyTypes.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Property categories</p></div>
            </div>
            <p className="mt-3 text-[11px] text-[#b8ab90]/70">Counters reflect the current sample catalogue and will update with real data.</p>
          </Reveal>
        </div>
      </section>

      {/* Chandigarh / Mohali highlights */}
      <section className="on-media relative overflow-hidden border-y border-[#c9a24b]/20">
        <Image src={settings.growthImage} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead kicker={settings.growthKicker} title={<>{settings.growthTitle}</>}
            sub={settings.growthDescription} />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {settings.growthPoints.map((x, i) => (
              <Reveal key={x} delay={i * 120}>
                <div className="card-lift rounded-2xl border border-[#c9a24b]/30 bg-black/60 p-6 backdrop-blur">
                  <MapPin className="text-[#c9a24b]" size={24} />
                  <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{x}</p>
                  <Link href="/projects?city=Mohali" className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#ecd28a]">View sample listings <ArrowRight size={15} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* top picks */}
      <section id="featured" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6">
        <SectionHead kicker={settings.topPicksKicker} title={<>{settings.topPicksTitle}</>}
          sub={settings.topPicksDescription} />
        <div className="mt-10"><TopPicks /></div>
        <Reveal className="mt-10 text-center">
          <Link href="/projects" className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold">{settings.viewProjectsLabel} <ArrowRight size={18} /></Link>
        </Reveal>
      </section>

      {/* amenities marquee */}
      <section className="overflow-hidden border-y border-[#c9a24b]/20 bg-[#100e0b] py-10">
        <div className="marquee-track flex w-max gap-9 pr-9 sm:gap-14 sm:pr-14">
          {[...amenities, ...amenities].map((a, i) => (
            <span key={i} className="marquee-item flex items-center gap-2.5 whitespace-nowrap font-[family-name:var(--font-display)] text-lg text-[#d8cdb2] sm:gap-3 sm:text-xl">
              <a.icon className="text-[#c9a24b]" size={24} />{a.label}
            </span>
          ))}
        </div>
      </section>

      {/* property types / services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6">
        <SectionHead kicker={settings.propertyTypesKicker} title={<>{settings.propertyTypesTitle}</>}
          sub="A one-stop shop to help you buy, sell or invest — buying assistance, convenient site visits, and home-loan and documentation support, so your property journey stays simple and stress-free." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {propertyTypes.map((t, i) => (
            <Reveal key={t.title} delay={i * 110}>
              <Link href={t.href} className="card-lift img-zoom group block overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                <div className="relative h-44 overflow-hidden">
                  <Image src={t.img.startsWith("/") || t.img.startsWith("http") ? t.img : `/images/${t.img}.jpg`} alt={t.title} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <t.icon className="hover-icon absolute bottom-3 left-4 text-[#ecd28a]" size={28} />
                  <span className="caption-overlay absolute bottom-3 right-4 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold text-[#ecd28a] ring-1 ring-[#c9a24b]/50">Explore →</span>
                </div>
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#f5efe3] group-hover:text-[#ecd28a]">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8ab90]">{t.text}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* how it works */}
      <section className="border-y border-[#c9a24b]/20 bg-[#100e0b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead kicker={settings.stepsKicker} title={<>{settings.stepsTitle}</>} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 130}>
                <div className="relative">
                  <span className="font-[family-name:var(--font-display)] text-6xl font-bold text-[#c9a24b]/18">0{i + 1}</span>
                  <span className="group block"><s.icon className="hover-icon mt-2 text-[#c9a24b]" size={28} /></span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#f5efe3]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8ab90]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* locations + why invest */}
      <section id="locations" className="mx-auto grid max-w-7xl scroll-mt-36 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHead kicker={settings.locationsKicker} title={<>{settings.locationsTitle}</>}
            sub="Browse properties in our key locations and consider what it would be like to live in each one — family house, city apartment or investment property." />
          <div className="mt-8 space-y-3">
            {pageCities.map((c, i) => (
              <Reveal key={c} delay={i * 110} variant="left">
                <Link href={`/projects?city=${encodeURIComponent(c)}`} className="card-lift flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#141210] px-5 py-4 active:scale-[.99] sm:px-6 sm:py-5">
                  <span className="flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#f5efe3]"><MapPin className="text-[#c9a24b]" />{c}</span>
                  <span className="shrink-0 text-xs text-[#b8ab90] sm:text-sm">{cmsProjects.filter((p) => p.city === c).length} sample listings →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHead kicker={settings.regionKicker} title={<>{settings.regionTitle}</>}
            sub={settings.regionDescription} />
          <Reveal delay={150} variant="right">
            <div className="mt-7 rounded-2xl border border-[#c9a24b]/30 bg-[#141210] p-6">
              <p className="text-sm leading-relaxed text-[#d8cdb2]">
                <strong className="text-[#ecd28a]">{settings.promiseTitle}</strong> {settings.promiseDescription}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* insights */}
      <section id="insights" className="scroll-mt-36 border-y border-[#c9a24b]/20 bg-[#100e0b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead kicker={settings.insightsKicker} title={<>{settings.insightsTitle}</>} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {insights.map((a, i) => (
              <Reveal key={a.title} delay={i * 130} variant="zoom">
                <article className="card-lift img-zoom group overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={a.img.startsWith("/") || a.img.startsWith("http") ? a.img : `/images/${a.img}.jpg`} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="caption-overlay absolute bottom-3 left-4 text-xs font-bold uppercase tracking-[0.25em] text-[#ecd28a]">{a.tag}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a24b]">{a.tag}</p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#f5efe3]">{a.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10" variant="clip">
            <div className="rounded-3xl border border-dashed border-[#c9a24b]/40 bg-black/40 px-6 py-10 text-center">
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">Real experiences, trusted property connections</p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#b8ab90]">We publish only genuine testimonials from clients who have enquired with us — never invented reviews. Share your experience with us, and help the next buyer make an informed choice.</p>
              <Link href="/testimonials" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#ecd28a]">Read about client testimonials <ArrowRight size={15} /></Link>
            </div>
          </Reveal>
        </div>
      </section>


      {/* why choose us + updates */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead kicker={settings.whyChooseKicker} title={<>{settings.whyChooseTitle}</>} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {settings.whyChoosePoints.map((x,i)=>(
            <Reveal key={x} delay={i*90} variant="zoom"><div className="card-lift flex gap-3 rounded-2xl border border-white/10 bg-[#141210] p-6"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={20}/><p className="font-medium text-[#e6dcc4]">{x}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {settings.updates.map(({title,description},i)=>(
            <Reveal key={title} delay={i*140} variant="clip"><article className="card-lift rounded-2xl border border-[#c9a24b]/25 bg-[#100e0b] p-6"><p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a24b]">{title}</p><p className="mt-3 text-sm leading-relaxed text-[#b8ab90]">{description}</p></article></Reveal>
          ))}
        </div>
      </section>

      {/* FAQ + consultation */}
      <section id="enquire" className="mx-auto grid scroll-mt-36 max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHead kicker="FAQ" title={<>{settings.enquiryHeading}</>} />
          <div className="mt-8"><Faq items={settings.faqs} /></div>
        </div>
        <Reveal delay={120}>
          <EnquiryForm kind="Consultation" />
          <p className="mt-4 text-center text-xs text-[#b8ab90]/80">{settings.enquiryDescription}</p>
        </Reveal>
      </section>
    </>
  );
}
