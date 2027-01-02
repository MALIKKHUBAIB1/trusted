import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, EnquiryForm } from "@/components/client";
import { PageHead, LegalSection } from "@/components/legal";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "Real experiences and trusted property connections — genuine client testimonials at TrustBuild Estates.",
};

export default function Testimonials() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Client Testimonials" title={<>Real experiences, <span className="gold-text">trusted property connections</span></>}
        sub="Finding the perfect property is a significant step, and the right team can make a world of difference. This page gives future customers an idea of what to expect when they look into a property and progress their search with TrustBuild Estates." />
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <LegalSection title="What our clients say">
            <p>Whether you are looking for your next house or investing in property, your expectations will differ — so it matters that you can search easily and efficiently, with easy access to property information and simple enquiries.</p>
            <p>We publish only <strong className="text-[#ecd28a]">genuine testimonials</strong> from clients who have made enquiries with us, about the communication and service they received. Verified client stories will appear here as they come in — we would rather show real experiences than invented reviews.</p>
          </LegalSection>
          <LegalSection title="Why genuine client reviews matter">
            <p>Genuine testimonials help others know what to expect from the property search and enquiry process, and help us identify where we can improve our service. That is why we ask people to tell us about their experiences, so others can make an informed choice.</p>
          </LegalSection>
          <LegalSection title="Share your experience with us">
            <p>If you have viewed properties or enquired with TrustBuild Estates, we would love to hear what your experience was. Every property journey matters — let's make your next real-estate decision a confident one.</p>
            <Link href="/projects" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#ecd28a]">Explore Properties <ArrowRight size={15} /></Link>
          </LegalSection>
        </div>
        <Reveal delay={130}><div id="enquire" className="mt-10"><EnquiryForm kind="Consultation" /></div></Reveal>
      </div>
    </div>
  );
}
