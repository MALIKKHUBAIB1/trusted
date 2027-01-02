import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, LegalSection } from "@/components/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Your guide to using the TrustBuild Estates website — the rules and obligations for visiting the site, viewing properties and making enquiries.",
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Terms & Conditions" title={<>Your guide to using <span className="gold-text">TrustBuild Estates</span></>}
        sub="Welcome to TrustBuild Estates. Please read these Terms and Conditions carefully, as they set out the rules and obligations for using this website. You agree to be bound by these terms when visiting the site, viewing properties or making an enquiry." />
      <LegalSection title="Rules for using the website">
        <p>We have introduced terms governing use of the site to ensure that it remains safe and useful for everyone.</p>
      </LegalSection>
      <LegalSection title="1. Website access and acceptable use">
        <p>You agree to use the TrustBuild Estates site only for legitimate purposes, and not to abuse any of the site's functionality, try to gain access to any parts of the site that you are not entitled to, adversely affect the operation of the site, introduce any malware, or otherwise cause any detriment to any other user or the site itself.</p>
      </LegalSection>
      <LegalSection title="2. Property listings and information">
        <p>We provide the information contained on our site to enable you to find out about a range of properties. However, prices, availability, features, photos, facilities and other details relating to the properties featured on our site may be altered without warning. You should therefore check all material information with the appropriate party (e.g. vendor or builder) prior to entering into any binding transaction.</p>
      </LegalSection>
      <LegalSection title="3. User enquiries and submitted information">
        <p>You agree that any information you submit to us through the various forms on the site (e.g. your name and contact details) is accurate and up to date. You are responsible for ensuring that you do not infringe the rights of any other party by submitting information via the site.</p>
      </LegalSection>
      <LegalSection title="4. Intellectual property rights">
        <p>Content on the site (including text, graphics, logos, trademarks, photos, and the layout and design of the site) may be subject to copyright and other intellectual-property rights. You may not reproduce, distribute, modify or use any of the site's content for commercial purposes without the relevant party's permission.</p>
      </LegalSection>
      <LegalSection title="5. Third-party links and services">
        <p>Our site may include links to other sites and resources for your convenience. We do not necessarily endorse, and are not responsible for, the content, privacy policies, availability or services of those other sites.</p>
      </LegalSection>
      <LegalSection title="6. Limitation of liability">
        <p>Information provided on the site is for general guidance only. You should satisfy yourself appropriately before acting on any of the information contained on the site and obtain any relevant professional advice. Subject to the limits of the law, we exclude any liability for loss suffered as a result of your reliance on information on the site or any linked third-party sites, including where the site is temporarily down.</p>
      </LegalSection>
      <LegalSection title="7. Changes to these terms">
        <p>We may vary these terms from time to time to reflect changes in our site and the services we offer, and as required by law. You should check this page from time to time.</p>
      </LegalSection>
      <LegalSection title="Contact us">
        <p>If you have any questions regarding these terms, please contact us via our <Link href="/contact" className="font-semibold text-[#ecd28a]">Contact page</Link>.</p>
        <p><strong className="text-[#ecd28a]">Browse properties. Understand your options. Use our platform responsibly</strong> — and happy property hunting in Chandigarh, Mohali and East Delhi!</p>
      </LegalSection>
    </div>
  );
}
