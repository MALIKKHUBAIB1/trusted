import Link from "next/link";
import Image from "next/image";
import {
  Check, ArrowRight, Building2, LandPlot, Store, TrendingUp, ClipboardList, ListChecks,
  Eye, KeyRound, Waves, Dumbbell, Trees, ShieldCheck, Car, Sparkles, MapPin,
} from "lucide-react";
import { Hero, Reveal, Counter, TopPicks, EnquiryForm, Faq, DetailSubNav, } from "@/components/client";
import { TRUST_POINTS } from "@/components/trust";
import { projects, cities, faqs, aboutImage } from "@/lib/data";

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
  { icon: ListChecks, title: "Shortlisted options", text: "We curate verified options that match, with honest pros, cons and total cost breakup." },
  { icon: Eye, title: "Visit & evaluate", text: "Guided site visits, document checks and neighbourhood walkthroughs before you decide." },
  { icon: KeyRound, title: "Move forward with confidence", text: "Negotiation, paperwork and handover support until the keys are in your hand." },
];

const AMENITIES = [
  { icon: Waves, label: "Pools & Clubhouses" }, { icon: Dumbbell, label: "Fitness & Sports" },
  { icon: Trees, label: "Green Open Spaces" }, { icon: ShieldCheck, label: "Gated Security" },
  { icon: Car, label: "EV-Ready Parking" }, { icon: Sparkles, label: "Premium Finishes" },
];

const INSIGHTS = [
  { tag: "Market Notes", title: "YEIDA & the Jewar airport corridor: what buyers should check first", img: "photo-1568605114967-8130f3a36994" },
  { tag: "Buying Guide", title: "Plot vs apartment in Greater Noida: a practical comparison", img: "photo-1600585154340-be6161a56a0c" },
  { tag: "Checklist", title: "Documents to verify before booking any property", img: "photo-1600607687939-ce8a6c25118c" },
];

export default function Home() {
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
          {TRUST_POINTS.map((t, i) => (
            <Reveal key={t.title} delay={i * 110}>
              <span className="group inline-block"><t.icon className="hover-icon text-[#c9a24b]" size={30} /></span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#b8ab90]">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* about */}
      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-36 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="img-zoom relative overflow-hidden rounded-3xl border border-[#c9a24b]/25">
            <Image src={aboutImage} alt="Premium home interior" width={1200} height={900} className="h-[300px] w-full object-cover sm:h-[420px]" />
            <div className="on-media absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-black/75 px-4 py-3 backdrop-blur">
              <Image src="/logo-icon.png" alt="" width={80} height={62} className="h-11 w-auto rounded object-cover" />
              <div><p className="font-[family-name:var(--font-display)] font-bold text-[#ecd28a]">TrustBuild Estates</p>
              <p className="text-xs text-[#b8ab90]">Building Trust, Creating Homes</p></div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHead kicker="About Us" title={<>A real-estate partner, <span className="gold-text">not just a broker</span></>}
            sub="TrustBuild Estates is a property consultancy focused on Greater Noida, the YEIDA region and Noida. We help homebuyers and investors cut through noise — verified projects, transparent costs and guidance at every step, from first shortlist to final registry." />
          <Reveal delay={150}>
            <ul className="mt-7 space-y-3">
              {["Authority-approved, verified inventory only", "Local, on-ground market knowledge", "Transparent pricing with full cost breakup", "Assistance through booking, loan and registry"].map((x) => (
                <li key={x} className="flex gap-3 text-[#e6dcc4]"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={19} />{x}</li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center sm:mt-9 sm:gap-6 sm:pt-7 sm:text-left">
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={projects.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Sample listings live</p></div>
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={cities.length} /></p><p className="mt-1 text-xs text-[#b8ab90]">Regions covered</p></div>
              <div><p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#ecd28a]"><Counter value={4} /></p><p className="mt-1 text-xs text-[#b8ab90]">Property categories</p></div>
            </div>
            <p className="mt-3 text-[11px] text-[#b8ab90]/70">Counters reflect the current sample catalogue and will update with real data.</p>
          </Reveal>
        </div>
      </section>

      {/* YEIDA / Greater Noida highlights */}
      <section className="on-media relative overflow-hidden border-y border-[#c9a24b]/20">
        <Image src="/images/photo-1613490493576-7fde63acd811.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead kicker="Growth Corridor" title={<>YEIDA & Greater Noida <span className="gold-text">plot & project highlights</span></>}
            sub="The Jewar international airport, Yamuna Expressway and upcoming metro links are reshaping this corridor. We track authority-approved sectors and help you evaluate plots and projects here with documents first, hype last." />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {["Airport-led infrastructure growth", "Authority-planned sectors & wide roads", "Plots, villas & commercial in one corridor"].map((x, i) => (
              <Reveal key={x} delay={i * 120}>
                <div className="card-lift rounded-2xl border border-[#c9a24b]/30 bg-black/60 p-6 backdrop-blur">
                  <MapPin className="text-[#c9a24b]" size={24} />
                  <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5efe3]">{x}</p>
                  <Link href="/projects?city=YEIDA" className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#ecd28a]">View sample listings <ArrowRight size={15} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* top picks */}
      <section id="featured" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6">
        <SectionHead kicker="Top Picks" title={<>Featured <span className="gold-text">properties</span></>}
          sub="Handpicked sample listings across residential, commercial and plots. Filter by category — real inventory replaces these at launch." />
        <div className="mt-10"><TopPicks /></div>
        <Reveal className="mt-10 text-center">
          <Link href="/projects" className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold">View All Projects <ArrowRight size={18} /></Link>
        </Reveal>
      </section>

      {/* amenities marquee */}
      <section className="overflow-hidden border-y border-[#c9a24b]/20 bg-[#100e0b] py-10">
        <div className="marquee-track flex w-max gap-9 pr-9 sm:gap-14 sm:pr-14">
          {[...AMENITIES, ...AMENITIES].map((a, i) => (
            <span key={i} className="marquee-item flex items-center gap-2.5 whitespace-nowrap font-[family-name:var(--font-display)] text-lg sm:gap-3 sm:text-xl text-[#d8cdb2]">
              <a.icon className="text-[#c9a24b]" size={24} />{a.label}
            </span>
          ))}
        </div>
      </section>

      {/* property types / services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6">
        <SectionHead kicker="What We Do" title={<>Services & <span className="gold-text">property types</span></>} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_TYPES.map((t, i) => (
            <Reveal key={t.title} delay={i * 110}>
              <Link href={t.href} className="card-lift img-zoom group block overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                <div className="relative h-44 overflow-hidden">
                  <Image src={`/images/${t.img}.jpg`} alt={t.title} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover" />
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
          <SectionHead kicker="How It Works" title={<>Four steps to <span className="gold-text">your new address</span></>} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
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
          <SectionHead kicker="Locations We Serve" title={<>Where we <span className="gold-text">work</span></>} />
          <div className="mt-8 space-y-3">
            {cities.map((c, i) => (
              <Reveal key={c} delay={i * 110} variant="left">
                <Link href={`/projects?city=${encodeURIComponent(c)}`} className="card-lift flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#141210] px-5 py-4 active:scale-[.99] sm:px-6 sm:py-5">
                  <span className="flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#f5efe3]"><MapPin className="text-[#c9a24b]" />{c}</span>
                  <span className="shrink-0 text-xs text-[#b8ab90] sm:text-sm">{projects.filter((p) => p.city === c).length} sample listings →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHead kicker="Why This Region" title={<>Why buyers are looking at <span className="gold-text">YEIDA & Greater Noida</span></>}
            sub="A new international airport, expressway connectivity, planned industrial sectors and comparatively accessible entry prices have put this corridor on every serious buyer's map. We help you separate genuine infrastructure-led value from speculation." />
          <Reveal delay={150} variant="right">
            <div className="mt-7 rounded-2xl border border-[#c9a24b]/30 bg-[#141210] p-6">
              <p className="text-sm leading-relaxed text-[#d8cdb2]">
                <strong className="text-[#ecd28a]">Our promise is process, not returns.</strong> Property values can go up or down;
                we never guarantee appreciation or rental income. What we guarantee is verified documents, transparent
                costs and advice we would give our own family.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* insights + client stories placeholder */}
      <section id="insights" className="scroll-mt-36 border-y border-[#c9a24b]/20 bg-[#100e0b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead kicker="Insights" title={<>Guides & <span className="gold-text">market notes</span></>} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {INSIGHTS.map((a, i) => (
              <Reveal key={a.title} delay={i * 130} variant="zoom">
                <article className="card-lift img-zoom group overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={`/images/${a.img}.jpg`} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="caption-overlay absolute bottom-3 left-4 text-xs font-bold uppercase tracking-[0.25em] text-[#ecd28a]">{a.tag}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a24b]">{a.tag} · Sample article</p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#f5efe3]">{a.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10" variant="clip">
            <div className="rounded-3xl border border-dashed border-[#c9a24b]/40 bg-black/40 px-6 py-10 text-center">
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">Client stories coming soon</p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#b8ab90]">We would rather show real client experiences than invented testimonials. This space will carry verified stories and latest updates once TrustBuild Estates completes its first transactions.</p>
            </div>
          </Reveal>
        </div>
      </section>


      {/* why choose us + updates */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Why Choose Us" title={<>Why buyers choose <span className="gold-text">TrustBuild</span></>} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {["Verified, authority-approved options only","Transparent pricing — full cost breakup upfront","Local expertise in YEIDA, Greater Noida & Noida","Guided site visits at your convenience","Documentation & loan assistance end-to-end","After-sales support till registry & handover"].map((x,i)=>(
            <Reveal key={x} delay={i*90} variant="zoom"><div className="card-lift flex gap-3 rounded-2xl border border-white/10 bg-[#141210] p-6"><Check className="mt-0.5 shrink-0 text-[#c9a24b]" size={20}/><p className="font-medium text-[#e6dcc4]">{x}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[["Latest Update","Sample update — corridor infrastructure progress will be posted here with sources."],["New Launch Alert","Sample update — verified new launches will be announced here at launch."],["Price Watch","Sample update — micro-market price movements, tracked honestly, coming soon."]].map(([t,x],i)=>(
            <Reveal key={t} delay={i*140} variant="clip"><article className="card-lift rounded-2xl border border-[#c9a24b]/25 bg-[#100e0b] p-6"><p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a24b]">{t} · Sample</p><p className="mt-3 text-sm leading-relaxed text-[#b8ab90]">{x}</p></article></Reveal>
          ))}
        </div>
      </section>

      {/* FAQ + consultation */}
      <section id="enquire" className="mx-auto grid scroll-mt-36 max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHead kicker="FAQ" title={<>Questions, <span className="gold-text">answered honestly</span></>} />
          <div className="mt-8"><Faq items={faqs} /></div>
        </div>
        <Reveal delay={120}>
          <EnquiryForm kind="Consultation" />
          <p className="mt-4 text-center text-xs text-[#b8ab90]/80">Prefer to talk first? Use the enquiry form and mention a callback time — phone & WhatsApp numbers will be published at launch.</p>
        </Reveal>
      </section>
    </>
  );
}
