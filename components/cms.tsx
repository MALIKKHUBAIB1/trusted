"use client";

import { useEffect, useState } from "react";
import { faqs, projects as defaultProjects, type Project } from "@/lib/data";

export const CMS_PROJECTS_KEY = "trustbuild_cms_projects";
export const CMS_SETTINGS_KEY = "trustbuild_cms_settings";

export type CmsSettings = {
  brandName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  footerDescription: string;
  footerCopyright: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutBullets: string;
  contactHeading: string;
  contactDescription: string;
  contactOfficeLabel: string;
  workingHours: string;
  growthKicker: string;
  growthTitle: string;
  growthDescription: string;
  enquiryHeading: string;
  enquiryDescription: string;
  trustPoints: { title: string; text: string }[];
  growthPoints: string[];
  topPicksKicker: string;
  topPicksTitle: string;
  topPicksDescription: string;
  amenities: string[];
  propertyTypes: { title: string; text: string; href: string; image: string }[];
  steps: { title: string; text: string }[];
  locationsKicker: string;
  locationsTitle: string;
  regionKicker: string;
  regionTitle: string;
  regionDescription: string;
  promiseTitle: string;
  promiseDescription: string;
  insightsKicker: string;
  insightsTitle: string;
  insights: { tag: string; title: string; image: string }[];
  whyChooseKicker: string;
  whyChooseTitle: string;
  whyChoosePoints: string[];
  updates: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
  aboutApproachTitle: string;
  aboutApproachDescription: string;
  aboutNote: string;
  projectsKicker: string;
  projectsTitle: string;
  projectsDescription: string;
  contactKicker: string;
  propertyTypesKicker: string;
  propertyTypesTitle: string;
  stepsKicker: string;
  stepsTitle: string;
  viewProjectsLabel: string;
  listingNote: string;
  heroSlides: { kicker: string; title: string; description: string; image: string }[];
  aboutImage: string;
  growthImage: string;
  brochureDisclaimer: string;
  projectDisclaimer: string;
};

export const DEFAULT_SETTINGS: CmsSettings = {
  brandName: "TRUSTBUILD",
  tagline: "ESTATES",
  phone: "",
  whatsapp: "",
  email: "",
  address: "Chandigarh · Mohali · East Delhi — visit us at our registered office (address to be published at launch; please check our location before visiting)",
  heroKicker: "Residential",
  heroTitle: "Homes crafted around your life",
  heroDescription: "Find your perfect property with confidence — a first home, a larger flat, commercial space or an investment with good yield. Verified options and end-to-end assistance, from shortlist to booking.",
  footerDescription: "Building Trust, Creating Homes. TrustBuild Estates helps you discover residential, commercial and plot opportunities across Chandigarh, Mohali and East Delhi — with a transparent, end-to-end process.",
  footerCopyright: "TrustBuild Estates. Sample website — real contact details, RERA and project data to be added before launch.",
  aboutKicker: "About Us",
  aboutTitle: "A real-estate partner, not just a broker",
  aboutDescription: "Your trusted partner in every property journey. TrustBuild Estates helps you find, compare and enquire about properties across Chandigarh, Mohali and East Delhi — because buying a property is a big step in your life and your finances, and it should be straightforward and enjoyable.",
  aboutBullets: "Convenient property discovery and browsing\nLocation-focused listings across selected markets\nEasy enquiry and property assistance\nCustomers front and centre, always",
  contactHeading: "Book a free consultation",
  contactDescription: "Let's find your perfect property. Tell us your area, lifestyle and price range — a home, a commercial space, a plot or an investment — and our team will help you progress your property search.",
  contactOfficeLabel: "Office address",
  workingHours: "Site visits by appointment, 7 days a week",
  growthKicker: "Growth Corridor",
  growthTitle: "Chandigarh & Mohali plot & project highlights",
  growthDescription: "Planned sectors, green avenues and strong connectivity make Chandigarh and Mohali favourites for families and investors alike. We help you evaluate homes, plots and projects here with documents first, hype last.",
  enquiryHeading: "Questions, answered honestly",
  enquiryDescription: "Don't just search for a property — discover your next opportunity with TrustBuild Estates. Submit your enquiry today; phone & WhatsApp numbers will be published at launch.",
  trustPoints: [
    { title: "Verified & Approved", text: "Only listings checked against authority approvals are recommended." },
    { title: "Strong Local Presence", text: "On-ground knowledge of Chandigarh, Mohali and East Delhi micro-markets." },
    { title: "Transparent Process", text: "Clear pricing, clear paperwork — no hidden charges, no surprises." },
    { title: "End-to-End Assistance", text: "Shortlist, site visits, negotiation, documentation and handover support." },
  ],
  growthPoints: ["Planned sectors & green avenues", "Strong schools, hospitals & connectivity", "Homes, plots & commercial across three cities"],
  topPicksKicker: "Top Picks",
  topPicksTitle: "Featured properties",
  topPicksDescription: "Properties we have highlighted for you — pictures, area, price and key features at a glance. Whether it is a home to live in or long-term potential, your next opportunity awaits. (Sample listings until real inventory is published.)",
  amenities: ["Pools & Clubhouses", "Fitness & Sports", "Green Open Spaces", "Gated Security", "EV-Ready Parking", "Premium Finishes"],
  propertyTypes: [
    { title: "Residential", text: "Apartments and villas for families who want space, light and a neighbourhood that grows with them.", href: "/projects?type=Apartment", image: "photo-1600596542815-ffad4c1539a9" },
    { title: "Commercial & Industrial", text: "Shops, office spaces and industrial options evaluated on footfall, connectivity and rental logic.", href: "/projects?type=Commercial", image: "photo-1486406146926-c627a92ad1ab" },
    { title: "Plots", text: "Gated plotted developments in growth corridors — build now, or hold as the city expands around you.", href: "/projects?type=Plot", image: "photo-1568605114967-8130f3a36994" },
    { title: "Investment", text: "Opportunities screened for infrastructure triggers and exit liquidity. No return promises — only honest analysis.", href: "/projects", image: "photo-1512917774080-9991f1c4c750" },
  ],
  steps: [
    { title: "Tell us what you need", text: "Location, budget, purpose — home, business or investment. A 10-minute conversation is enough to start." },
    { title: "Buying assistance", text: "We identify properties that match your area, lifestyle and budget — with honest pros, cons and total cost breakup." },
    { title: "Convenient site visits", text: "Photos cannot give you the true feel of a property. We arrange guided visits so you can assess location and features yourself." },
    { title: "Home loan & documentation", text: "Finance and paperwork support, introductions to lenders, and help till registry and handover — move forward with confidence." },
  ],
  locationsKicker: "Locations We Serve",
  locationsTitle: "Where we work",
  regionKicker: "Why This Region",
  regionTitle: "Why buyers are looking at Chandigarh & Mohali",
  regionDescription: "Planned sectors, good schools, green spaces and steady demand have put Chandigarh, Mohali and East Delhi on every serious buyer's map. We help you separate genuine value from speculation.",
  promiseTitle: "Our promise is process, not returns.",
  promiseDescription: "Property values can go up or down; we never guarantee appreciation or rental income. What we guarantee is verified documents, transparent costs and advice we would give our own family.",
  insightsKicker: "Insights",
  insightsTitle: "Guides & market notes",
  insights: [
    { tag: "Market Notes", title: "Mohali & the airport road corridor: what buyers should check first", image: "photo-1568605114967-8130f3a36994" },
    { tag: "Buying Guide", title: "Plot vs apartment in Chandigarh: a practical comparison", image: "photo-1600585154340-be6161a56a0c" },
    { tag: "Checklist", title: "Documents to verify before booking any property", image: "photo-1600607687939-ce8a6c25118c" },
  ],
  whyChooseKicker: "Why Choose Us",
  whyChooseTitle: "Why buyers choose TrustBuild",
  whyChoosePoints: [
    "Convenient property discovery and browsing",
    "Location-focused listings across Chandigarh, Mohali & East Delhi",
    "Easy enquiry and property assistance",
    "Customers front and centre, always",
    "Access to essential property information",
    "Documentation & loan assistance end-to-end",
  ],
  updates: [
    { title: "Latest Update", description: "Sample update — corridor infrastructure progress will be posted here with sources." },
    { title: "New Launch Alert", description: "Sample update — verified new launches will be announced here at launch." },
    { title: "Price Watch", description: "Sample update — micro-market price movements, tracked honestly, coming soon." },
  ],
  faqs: faqs,
  aboutApproachTitle: "Our approach is simple: documents first, decisions second",
  aboutApproachDescription: "Every recommendation starts with approvals, title and total cost — not brochures. We show you the trade-offs of each option, arrange guided site visits, and stay with you through negotiation, loan assistance, documentation and handover. And we never promise returns: property is a long-term decision, and our job is to make it an informed one.",
  aboutNote: "RERA: please also check the RERA registration details of any project and its promoters on the relevant state RERA website before you decide. Our own registration details, office address and team profiles will be published here at launch.",
  projectsKicker: "Our Portfolio",
  projectsTitle: "Projects & Properties",
  projectsDescription: "Residential, commercial and plot opportunities across Chandigarh, Mohali and East Delhi.",
  contactKicker: "Contact Us",
  propertyTypesKicker: "What We Do",
  propertyTypesTitle: "Services & property types",
  stepsKicker: "How It Works",
  stepsTitle: "Four steps to your new address",
  viewProjectsLabel: "View All Projects",
  listingNote: "Sample project — details to be replaced with real project data.",
  heroSlides: [
    { kicker: "Residential", title: "Homes crafted around your life", description: "Find your perfect property with confidence — a first home, a larger flat, commercial space or an investment with good yield. Verified options and end-to-end assistance, from shortlist to booking.", image: "photo-1613490493576-7fde63acd811" },
    { kicker: "Commercial", title: "Spaces where business grows", description: "Commercial spaces selected for business growth, connectivity and long-term potential.", image: "photo-1486406146926-c627a92ad1ab" },
    { kicker: "Plots", title: "Land that grows with the city", description: "Explore plotted opportunities in developing corridors with clear information and guidance.", image: "photo-1568605114967-8130f3a36994" },
    { kicker: "Investment", title: "Opportunities, evaluated honestly", description: "Review property opportunities with transparent details and practical advice.", image: "photo-1512917774080-9991f1c4c750" },
  ],
  aboutImage: "/images/photo-1600607687939-ce8a6c25118c.jpg",
  growthImage: "/images/photo-1613490493576-7fde63acd811.jpg",
  brochureDisclaimer: "This brochure is a design sample. Real brochures with verified pricing, approvals, RERA details and contact information will be issued for live projects.",
  projectDisclaimer: "No RERA number is claimed for sample listings; verified RERA details will appear here for real projects.",
};

export function useCms() {
  const [cmsProjects, setCmsProjects] = useState<Project[]>(defaultProjects);
  const [settings, setSettings] = useState<CmsSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const load = () => {
      try {
        const storedProjects = localStorage.getItem(CMS_PROJECTS_KEY);
        const storedSettings = localStorage.getItem(CMS_SETTINGS_KEY);
        if (storedProjects) setCmsProjects(JSON.parse(storedProjects));
        if (storedSettings) {
          const parsed = JSON.parse(storedSettings);
          const merged = { ...DEFAULT_SETTINGS, ...parsed };
          if (!parsed.heroSlides) {
            merged.heroSlides[0] = {
              ...merged.heroSlides[0],
              kicker: merged.heroKicker,
              title: merged.heroTitle,
              description: merged.heroDescription,
            };
          }
          setSettings(merged);
        }
      } catch (error) {
        console.error("Unable to load saved website content.", error);
        setCmsProjects(defaultProjects);
        setSettings(DEFAULT_SETTINGS);
      }
    };
    load();
    window.addEventListener("storage", load);
    window.addEventListener("trustbuild-cms-updated", load);
    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener("trustbuild-cms-updated", load);
    };
  }, []);

  return { projects: cmsProjects, settings };
}

