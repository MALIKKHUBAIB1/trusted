import type { Metadata } from "next";
import { PageHead, LegalSection } from "@/components/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Your privacy matters to TrustBuild Estates — what information we collect, how we use it and how we share it.",
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Privacy Policy" title={<>Your privacy matters to <span className="gold-text">TrustBuild Estates</span></>}
        sub="We take your privacy very seriously. Whether you visit us in person to view properties or make an enquiry online, we are mindful of the information you provide. This privacy notice sets out the information we collect from you and what we do with it. By visiting our website you agree to the terms of this privacy notice." />
      <LegalSection title="How visitor data is collected, used and shared">
        <p>The collection, use and sharing of information about visitors to our website may affect the privacy choices that you make. You will generate data by visiting our site. Likewise, when you submit an enquiry or contact us by email, telephone or WhatsApp, we may obtain data about you using various automated techniques.</p>
      </LegalSection>
      <LegalSection title="1. How we collect visitor information">
        <ul className="list-disc space-y-2 pl-5">
          <li>The information you provide to us — for instance your name, telephone and email address, and other information you may provide in making an enquiry through our website.</li>
          <li>Your property requirements — for instance location, type of property, price and other related information in respect of your purchase or investment requirements.</li>
          <li>Information about your IP address, browser and device, and your activity on our website and browsing preferences (as applicable).</li>
          <li>Information you provide when you contact us — for instance by telephone, email or WhatsApp.</li>
        </ul>
      </LegalSection>
      <LegalSection title="2. How we use your information">
        <p>The information collected may be used to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to property-related enquiries and requests.</li>
          <li>Help visitors explore suitable property opportunities.</li>
          <li>Learn about our customers and help improve our website.</li>
          <li>Provide pertinent details and news about properties.</li>
          <li>Safeguard the website and protect against fraudulent activity.</li>
          <li>Improve the service that we provide to our customers.</li>
        </ul>
      </LegalSection>
      <LegalSection title="3. How we share visitor information">
        <p>We do not sell your data. We may, however, disclose your data to third parties (including third-party service providers and technology companies) as required to operate this site, respond to your enquiry and provide the service you have requested, as required by law, or to protect our legitimate interests.</p>
      </LegalSection>
      <LegalSection title="Cookies and website tracking">
        <p>We may use cookies (and similar technologies) to monitor the activity of visitors to our website, improve your visit and produce statistics about the use of our website. You may configure your browser to restrict the use of cookies, but this may disable some of the functionality of our website.</p>
      </LegalSection>
      <LegalSection title="Data security and privacy rights">
        <p>We use reasonable efforts to keep your personal data secure. You may be entitled (under applicable data-protection legislation) to access, correct and/or delete your personal data.</p>
      </LegalSection>
      <LegalSection title="Contact us about privacy">
        <p>If you have any questions regarding this policy or wish to exercise your rights, please contact us via our website.</p>
        <p><strong className="text-[#ecd28a]">Your privacy, your confidence.</strong> Search for properties, make enquiries and browse our site with confidence — we will handle your data with care and openness.</p>
      </LegalSection>
    </div>
  );
}
