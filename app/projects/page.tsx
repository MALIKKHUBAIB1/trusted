"use client";

import Listing from "@/components/listing";
import { useCms } from "@/components/cms";

export default function ProjectsPage() {
  const { settings } = useCms();
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">{settings.projectsKicker}</p>
      <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-[#f5efe3] sm:text-6xl">
        {settings.projectsTitle}
      </h1>
      <p className="fade-up d2 mt-4 max-w-2xl leading-relaxed text-[#b8ab90]">
        {settings.projectsDescription}
      </p>
      <div className="gold-line rule-draw mt-7 w-40" />
      <div className="mt-10"><Listing /></div>
    </section>
  );
}
