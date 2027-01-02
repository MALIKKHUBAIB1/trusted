import type { Metadata } from "next";
import { PageHead, LegalSection } from "@/components/legal";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important information for property buyers and investors using the TrustBuild Estates website.",
};

export default function Disclaimer() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
      <PageHead kicker="Disclaimer" title={<>Important information for <span className="gold-text">buyers and investors</span></>}
        sub="TrustBuild Estates offers details of properties for sale and allows you to make enquiries about properties in a number of areas, including Chandigarh, Mohali and East Delhi. Please see the disclaimer below regarding information and services provided through this website. You should make your own enquiries regarding the details of any properties featured here and ensure you are satisfied as to their accuracy and completeness prior to agreeing to acquire a property." />
      <LegalSection title="Property information and listing accuracy">
        <p>This website provides information to enable users to find out about properties for sale and consider potential acquisitions. Property information (e.g. descriptions, photos, plans, facilities, specifications, location and availability) may be supplied to TrustBuild Estates by third parties.</p>
        <p>Whilst TrustBuild Estates will take reasonable steps to ensure that the information it provides on its website is accurate, it makes no representation or warranty that such information is complete and/or error-free. Users should take their own steps to verify material information regarding any property from the vendor/developer or its authorised representative.</p>
      </LegalSection>
      <LegalSection title="RERA details and regulatory compliance">
        <p>If available, RERA information may also be displayed in respect of properties on the website. The display of a RERA number should not be taken to mean that the project has been endorsed by any authority, or that investing in that project is without risk.</p>
        <p>Users should consult the relevant state's RERA website to verify information about the registration of the project and its promoter, among other things, prior to deciding to purchase or invest.</p>
      </LegalSection>
      <LegalSection title="Channel partner status">
        <p>TrustBuild Estates' relationship with the developer, builder or vendor of a property may vary. Users should therefore make their own enquiries as to whether TrustBuild Estates is acting as that party's authorised channel partner, marketing associate or intermediary, or is merely providing information about that project. Do not infer any relationship without appropriate evidence.</p>
      </LegalSection>
      <LegalSection title="Changes to prices or offers">
        <p>Prices of properties and any promotions or payment plans may vary (including being withdrawn) at the instruction of the developer or vendor. Users should verify the current prices, additional costs and terms of any booking and promotion with the relevant authorised party.</p>
      </LegalSection>
      <LegalSection title="Third-party links and external services">
        <p>The website may contain links to other websites. TrustBuild Estates does not accept any responsibility for the contents of other websites or their security.</p>
      </LegalSection>
      <LegalSection title="Make informed property decisions">
        <p>Users should make whatever enquiries they consider necessary in relation to the contents of other websites, including obtaining independent legal and/or financial advice.</p>
        <p><strong className="text-[#ecd28a]">Begin your search</strong> — search, compare and enquire about properties for sale. The first step to your next property move is to get the right information. Speak to us today!</p>
      </LegalSection>
    </div>
  );
}
