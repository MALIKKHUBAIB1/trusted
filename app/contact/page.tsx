"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Reveal, EnquiryForm, Faq } from "@/components/client";
import { useCms } from "@/components/cms";

export default function Contact() {
  const { settings } = useCms();
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <p className="fade-up text-xs font-bold uppercase tracking-[0.4em] text-[#c9a24b]">{settings.contactKicker}</p>
      <h1 className="fade-up d1 mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-[#f5efe3] sm:text-6xl">
        {settings.contactHeading}
      </h1>
      <p className="fade-up d2 mt-4 max-w-2xl leading-relaxed text-[#b8ab90]">
        {settings.contactDescription}
      </p>
      <div className="gold-line rule-draw mt-7 w-40" />
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <Reveal>
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-[#c9a24b]/25 bg-[#100e0b] p-6 text-center sm:flex-row sm:gap-5 sm:text-left">
              <Image src="/logo.png" alt="TrustBuild Estates" width={400} height={330} className="h-28 w-auto rounded-xl object-cover sm:h-24" />
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#ecd28a]">{settings.brandName}</p>
                <p className="mt-1 text-sm text-[#b8ab90]">{settings.tagline}</p>
              </div>
            </div>
          </Reveal>
          {[
            [MapPin, settings.contactOfficeLabel, settings.address],
            [Phone, "Phone / WhatsApp", settings.phone || settings.whatsapp || "Chat on WhatsApp or call us — number to be published at launch; use the enquiry form meanwhile"],
            [Mail, "Email", settings.email || "Email us your queries and the type of property you are interested in — address to be published at launch"],
            [Clock, "Working hours", settings.workingHours],
          ].map(([Icon, label, val]: any, i) => (
            <Reveal key={label} delay={i * 90}>
              <div className="card-lift group flex gap-4 rounded-2xl border border-white/10 bg-[#141210] p-5">
                <Icon className="hover-icon mt-0.5 shrink-0 text-[#c9a24b]" size={24} />
                <div><p className="font-semibold text-[#f5efe3]">{label}</p><p className="mt-1 text-sm text-[#b8ab90]">{val}</p></div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={200}><Faq items={settings.faqs.slice(0, 3)} /></Reveal>
        </div>
        <Reveal delay={120}><div id="enquire"><EnquiryForm kind="Consultation" /></div></Reveal>
      </div>
    </div>
  );
}
