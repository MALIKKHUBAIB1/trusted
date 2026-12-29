# TrustBuild Estates — sample website

Next.js 16 + React 19 + Tailwind 4. Gold-black luxury theme from the TrustBuild logo animation.

## Run
npm install
npm run dev    # local development
npm run build  # production build

## Important: sample data
All projects in `lib/data.ts` are clearly-labelled SAMPLE listings (Greater Noida / YEIDA / Noida).
Replace them with real projects, prices, RERA numbers, photos and contact details before launch.
Home, listing and detail pages all read from `lib/data.ts`, so real data is entered once there.
Enquiry/callback forms save to browser localStorage (`trustbuild_leads`) in demo mode;
live lead delivery needs a backend (API + database / CRM / WhatsApp integration).
Sitemap base URL in `app/sitemap.ts` is a placeholder — set the real domain at launch.
Logo assets in `public/` were extracted from Khubaib's logo animation video.
