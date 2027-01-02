import { Reveal } from "@/components/client";

export function PageHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <>
      <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">{kicker}</p>
      <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-[#f5efe3] sm:text-6xl">{title}</h1>
      {sub && <p className="fade-up d2 mt-5 max-w-3xl leading-relaxed text-[#b8ab90]">{sub}</p>}
      <div className="gold-line rule-draw mt-7 w-40" />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="mt-10">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f5efe3]">{title}</h2>
        <div className="mt-3 space-y-3 leading-relaxed text-[#b8ab90]">{children}</div>
      </section>
    </Reveal>
  );
}
