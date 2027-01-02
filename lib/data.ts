// Single source of truth for TrustBuild Estates.
// NOTE: Khubaib has not supplied real project data yet. Every project below is a
// clearly-labelled SAMPLE placeholder. Replace these entries with real projects,
// prices, RERA numbers and photos before launch — home, listing and detail pages
// all read from this file, so real data only needs to be entered once here.

export type ProjectType = "Villa" | "Apartment" | "Plot" | "Commercial";
export type ProjectStatus = "Ongoing" | "Ready to Move" | "Upcoming";

export interface Configuration {
  type: string;
  bhk: number;
  size: string; // sample carpet-area range, to be replaced
  price: string;
}

export interface Project {
  slug: string;
  name: string;
  city: string;
  location: string;
  type: ProjectType;
  status: ProjectStatus;
  bhk: number[]; // BHK options (0 = plot)
  developmentSize: string; // sample
  totalUnits: string; // sample
  image: string;
  gallery: string[];
  tagline: string;
  overview: string;
  highlights: string[];
  configurations: Configuration[];
  amenities: string[];
  connectivity: { place: string; distance: string }[];
  featured?: boolean;
}

// Images are downloaded locally (public/images) from verified Unsplash photo IDs,
// so the demo works offline and in the zip. Swap with real project photos at launch.
const img = (id: string) => `/images/${id}.jpg`;

export const SAMPLE_NOTE = "Sample project — details to be replaced with real project data.";

export const projects: Project[] = [
  {
    slug: "sample-aurelia-villas",
    name: "Aurelia Villas (Sample)",
    city: "Mohali",
    location: "Sector 82, Mohali (Sample)",
    type: "Villa",
    status: "Ongoing",
    bhk: [3, 4, 5],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1613490493576-7fde63acd811"),
    gallery: [
      img("photo-1613490493576-7fde63acd811"),
      img("photo-1600596542815-ffad4c1539a9"),
      img("photo-1600607687939-ce8a6c25118c"),
      img("photo-1600566753086-00f18fb6b3ea"),
      img("photo-1600210492486-724fe5c67fb0"),
    ],
    tagline: "Private villas wrapped in green, finished in gold-hour light.",
    overview:
      "A sample luxury villa enclave used to demonstrate the TrustBuild Estates project experience — generous private gardens, double-height living spaces and a clubhouse lifestyle. All names, sizes and specifications on this page are placeholders until real project details are supplied.",
    highlights: [
      "Sample highlight — private garden with every villa",
      "Sample highlight — double-height living room",
      "Sample highlight — clubhouse, pool and co-work lounge",
      "Sample highlight — EV-ready parking",
    ],
    configurations: [
      { type: "Villa", bhk: 3, size: "Sample size — TBA", price: "Price on request" },
      { type: "Villa", bhk: 4, size: "Sample size — TBA", price: "Price on request" },
      { type: "Villa", bhk: 5, size: "Sample size — TBA", price: "Price on request" },
    ],
    amenities: ["Swimming Pool", "Clubhouse", "Gymnasium", "Kids' Play Area", "Jogging Track", "Indoor Games", "Co-work Lounge", "24×7 Security", "Power Backup", "Landscaped Gardens", "Yoga Deck", "EV Charging"],
    connectivity: [
      { place: "Sample — nearest metro station", distance: "TBA" },
      { place: "Sample — IT park / business district", distance: "TBA" },
      { place: "Sample — international school", distance: "TBA" },
      { place: "Sample — multi-speciality hospital", distance: "TBA" },
      { place: "Sample — airport", distance: "TBA" },
    ],
    featured: true,
  },
  {
    slug: "sample-the-gilded-residences",
    name: "The Gilded Residences (Sample)",
    city: "East Delhi",
    location: "Mayur Vihar, East Delhi (Sample)",
    type: "Apartment",
    status: "Ongoing",
    bhk: [2, 3, 4],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1512917774080-9991f1c4c750"),
    gallery: [
      img("photo-1512917774080-9991f1c4c750"),
      img("photo-1600607687920-4e2a09cf159d"),
      img("photo-1600121848594-d8644e57abab"),
      img("photo-1493809842364-78817add7ffb"),
      img("photo-1560448204-e02f11c3d0e2"),
    ],
    tagline: "Sky residences with hotel-grade amenities, minutes from the tech corridor.",
    overview:
      "A sample premium apartment development demonstrating towers, amenities and configuration tables. Replace with the real project name, location, sizes and approvals before publishing.",
    highlights: [
      "Sample highlight — sky lounge and infinity-edge pool deck",
      "Sample highlight — large-format balconies",
      "Sample highlight — 5-tier security",
      "Sample highlight — work-from-home suites",
    ],
    configurations: [
      { type: "Apartment", bhk: 2, size: "Sample size — TBA", price: "Price on request" },
      { type: "Apartment", bhk: 3, size: "Sample size — TBA", price: "Price on request" },
      { type: "Apartment", bhk: 4, size: "Sample size — TBA", price: "Price on request" },
    ],
    amenities: ["Infinity Pool", "Sky Lounge", "Gymnasium", "Spa & Sauna", "Kids' Play Area", "Squash Court", "Mini Theatre", "24×7 Security", "Power Backup", "Concierge Desk", "Pet Park", "EV Charging"],
    connectivity: [
      { place: "Sample — nearest metro station", distance: "TBA" },
      { place: "Sample — tech park", distance: "TBA" },
      { place: "Sample — international school", distance: "TBA" },
      { place: "Sample — hospital", distance: "TBA" },
    ],
    featured: true,
  },
  {
    slug: "sample-heritage-courtyard-homes",
    name: "Heritage Courtyard Homes (Sample)",
    city: "Chandigarh",
    location: "Sector 38 West, Chandigarh (Sample)",
    type: "Villa",
    status: "Ready to Move",
    bhk: [4, 5],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1600585154340-be6161a56a0c"),
    gallery: [
      img("photo-1600585154340-be6161a56a0c"),
      img("photo-1600566753190-17f0baa2a6c3"),
      img("photo-1600585154526-990dced4db0d"),
      img("photo-1522708323590-d24dbb6b0267"),
      img("photo-1502672260266-1c1ef2d93688"),
    ],
    tagline: "Courtyard living, reimagined for modern families.",
    overview:
      "A sample ready-to-move villa community. All specifications are placeholders demonstrating the layout; real inventory, pricing and documentation will replace this content.",
    highlights: [
      "Sample highlight — central courtyard in every home",
      "Sample highlight — ready-to-move inventory",
      "Sample highlight — tree-lined internal avenues",
    ],
    configurations: [
      { type: "Villa", bhk: 4, size: "Sample size — TBA", price: "Price on request" },
      { type: "Villa", bhk: 5, size: "Sample size — TBA", price: "Price on request" },
    ],
    amenities: ["Swimming Pool", "Clubhouse", "Gymnasium", "Amphitheatre", "Jogging Track", "24×7 Security", "Power Backup", "Landscaped Gardens"],
    connectivity: [
      { place: "Sample — financial district", distance: "TBA" },
      { place: "Sample — international school", distance: "TBA" },
      { place: "Sample — airport road", distance: "TBA" },
    ],
    featured: true,
  },
  {
    slug: "sample-marina-bay-residences",
    name: "Marina Bay Residences (Sample)",
    city: "Mohali",
    location: "Airport Road, Mohali (Sample)",
    type: "Apartment",
    status: "Upcoming",
    bhk: [3, 4],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1600047509807-ba8f99d2cdde"),
    gallery: [
      img("photo-1600047509807-ba8f99d2cdde"),
      img("photo-1600607687939-ce8a6c25118c"),
      img("photo-1493809842364-78817add7ffb"),
      img("photo-1560448204-e02f11c3d0e2"),
    ],
    tagline: "Waterfront mornings, city evenings.",
    overview:
      "A sample upcoming waterfront apartment project. Launch dates, approvals and pricing are intentionally not stated — they will be added only when real project documents are available.",
    highlights: [
      "Sample highlight — waterfront-facing decks",
      "Sample highlight — residents-only marina lounge",
      "Sample highlight — smart-home automation ready",
    ],
    configurations: [
      { type: "Apartment", bhk: 3, size: "Sample size — TBA", price: "Price on request" },
      { type: "Apartment", bhk: 4, size: "Sample size — TBA", price: "Price on request" },
    ],
    amenities: ["Infinity Pool", "Marina Lounge", "Gymnasium", "Kids' Play Area", "24×7 Security", "Power Backup", "Concierge Desk"],
    connectivity: [
      { place: "Sample — metro station", distance: "TBA" },
      { place: "Sample — business district", distance: "TBA" },
      { place: "Sample — hospital", distance: "TBA" },
    ],
  },
  {
    slug: "sample-the-orchard-estate-plots",
    name: "The Orchard Estate Plots (Sample)",
    city: "Mohali",
    location: "Sector 66, Mohali (Sample)",
    type: "Plot",
    status: "Ongoing",
    bhk: [0],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1568605114967-8130f3a36994"),
    gallery: [
      img("photo-1568605114967-8130f3a36994"),
      img("photo-1570129477492-45c003edd2be"),
      img("photo-1580587771525-78b9dba3b914"),
      img("photo-1605146769289-440113cc3d00"),
    ],
    tagline: "Build your legacy on land that grows with the city.",
    overview:
      "A sample plotted development demonstrating plot listings. Plot sizes, approvals and pricing are placeholders — no approval or RERA claim is made for this sample.",
    highlights: [
      "Sample highlight — gated community with clubhouse",
      "Sample highlight — underground utilities",
      "Sample highlight — avenue plantation",
    ],
    configurations: [
      { type: "Plot", bhk: 0, size: "Sample plot sizes — TBA", price: "Price on request" },
    ],
    amenities: ["Clubhouse", "Swimming Pool", "Kids' Play Area", "Jogging Track", "24×7 Security", "Landscaped Gardens", "Sports Courts"],
    connectivity: [
      { place: "Sample — international airport", distance: "TBA" },
      { place: "Sample — upcoming metro", distance: "TBA" },
      { place: "Sample — tech park", distance: "TBA" },
    ],
  },
  {
    slug: "sample-palazzo-sky-villas",
    name: "Palazzo Sky Villas (Sample)",
    city: "East Delhi",
    location: "Vivek Vihar, East Delhi (Sample)",
    type: "Apartment",
    status: "Ready to Move",
    bhk: [4, 5],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1600596542815-ffad4c1539a9"),
    gallery: [
      img("photo-1600596542815-ffad4c1539a9"),
      img("photo-1600121848594-d8644e57abab"),
      img("photo-1600210492486-724fe5c67fb0"),
      img("photo-1600607687920-4e2a09cf159d"),
    ],
    tagline: "One residence per floor. The city, entirely yours.",
    overview:
      "A sample ultra-luxury sky-villa project demonstrating the premium end of the catalogue. Every detail here is a placeholder for real inventory and documentation.",
    highlights: [
      "Sample highlight — one residence per floor",
      "Sample highlight — private plunge pool decks",
      "Sample highlight — dedicated concierge",
    ],
    configurations: [
      { type: "Sky Villa", bhk: 4, size: "Sample size — TBA", price: "Price on request" },
      { type: "Sky Villa", bhk: 5, size: "Sample size — TBA", price: "Price on request" },
    ],
    amenities: ["Private Plunge Pools", "Sky Lounge", "Spa & Sauna", "Gymnasium", "Concierge Desk", "24×7 Security", "Power Backup", "Valet Parking"],
    connectivity: [
      { place: "Sample — film city / business hub", distance: "TBA" },
      { place: "Sample — international school", distance: "TBA" },
      { place: "Sample — hospital", distance: "TBA" },
    ],
  },
  {
    slug: "sample-mohali-business-square",
    name: "Mohali Business Square (Sample)",
    city: "Mohali",
    location: "Sector 62, Mohali (Sample)",
    type: "Commercial",
    status: "Upcoming",
    bhk: [0],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1486406146926-c627a92ad1ab"),
    gallery: [img("photo-1486406146926-c627a92ad1ab"), img("photo-1497366216548-37526070297c"), img("photo-1497366811353-6870744d04b2")],
    tagline: "Retail and office spaces in a growing business district (sample).",
    overview: "A sample commercial listing demonstrating shops and office spaces. Sizes, approvals and pricing are placeholders and will be replaced with verified project documents.",
    highlights: ["Sample highlight — high-street retail frontage", "Sample highlight — office suites with shared amenities", "Sample highlight — ample basement parking"],
    configurations: [{ type: "Shop / Office", bhk: 0, size: "Sample sizes — TBA", price: "Price on request" }],
    amenities: ["Power Backup", "24×7 Security", "Food Court", "Conference Rooms", "EV Charging", "High-Speed Elevators"],
    connectivity: [{ place: "Sample — international airport", distance: "TBA" }, { place: "Sample — expressway", distance: "TBA" }, { place: "Sample — upcoming metro", distance: "TBA" }],
    featured: true,
  },
  {
    slug: "sample-east-delhi-trade-tower",
    name: "East Delhi Trade Tower (Sample)",
    city: "East Delhi",
    location: "Anand Vihar, East Delhi (Sample)",
    type: "Commercial",
    status: "Ongoing",
    bhk: [0],
    developmentSize: "Sample — to be updated",
    totalUnits: "Sample — to be updated",
    image: img("photo-1497366216548-37526070297c"),
    gallery: [img("photo-1497366216548-37526070297c"), img("photo-1497366811353-6870744d04b2"), img("photo-1486406146926-c627a92ad1ab")],
    tagline: "Workspaces for growing teams in an established business district (sample).",
    overview: "A sample commercial office listing. All details are placeholders demonstrating the listing format; verified inventory will replace this content.",
    highlights: ["Sample highlight — flexible office floor plates", "Sample highlight — metro-connected location", "Sample highlight — cafeteria and breakout zones"],
    configurations: [{ type: "Office Space", bhk: 0, size: "Sample sizes — TBA", price: "Price on request" }],
    amenities: ["Power Backup", "24×7 Security", "Cafeteria", "Conference Rooms", "Gymnasium", "EV Charging"],
    connectivity: [{ place: "Sample — metro station", distance: "TBA" }, { place: "Sample — IT park", distance: "TBA" }, { place: "Sample — hospital", distance: "TBA" }],
  },
];

export const cities = [...new Set(projects.map((p) => p.city))];
export const types: ProjectType[] = ["Villa", "Apartment", "Plot", "Commercial"];
export const statuses: ProjectStatus[] = ["Ongoing", "Ready to Move", "Upcoming"];

export const heroImage = img("photo-1613490493576-7fde63acd811");
export const aboutImage = img("photo-1600607687939-ce8a6c25118c");

export const faqs = [
  {
    q: "Are the projects shown on this website real?",
    a: "Not yet. TrustBuild Estates is being set up, so the projects currently shown are clearly-labelled sample projects that demonstrate how real listings will look. Real project names, prices, approvals and RERA details will be published only when official documents are available.",
  },
  {
    q: "How do I get the price of a home?",
    a: "Prices are shown as 'Price on request'. Send an enquiry or request a callback and the team will share the current price list once real project data is live.",
  },
  {
    q: "Can I download a brochure or take a virtual tour?",
    a: "Yes — every project page has a brochure and virtual-tour section. For sample projects these are labelled sample experiences; real brochures and tours will replace them at launch.",
  },
  {
    q: "How does the EMI calculator work?",
    a: "Enter the loan amount, interest rate and tenure on any project page and it instantly estimates your monthly EMI. It is an indicative calculation only, not a loan offer.",
  },
  {
    q: "How do I search for properties on TrustBuild Estates?",
    a: "Use the property search on the homepage to filter by location, property type, price and other criteria that suit what you are looking for.",
  },
  {
    q: "Do you advertise both residential and commercial properties?",
    a: "Yes. You can browse a range of properties — residential, commercial, plots and investment options — that are currently available.",
  },
  {
    q: "How do I make an enquiry about a property?",
    a: "Complete the enquiry form with your contact details and the property you are interested in, and we will be pleased to deal with your enquiry.",
  },
  {
    q: "Why use TrustBuild Estates to find a property?",
    a: "Easy property search, clear key information and simple enquiries — so you can browse properties efficiently and reach your decision with confidence.",
  },
];
