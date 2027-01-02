import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://trustbuildestates.example.com"; // replace with real domain at launch
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/projects`, priority: 0.9 },
    { url: `${base}/about`, priority: 0.7 },
    { url: `${base}/contact`, priority: 0.7 },
    { url: `${base}/services`, priority: 0.7 },
    { url: `${base}/locations`, priority: 0.7 },
    { url: `${base}/testimonials`, priority: 0.6 },
    { url: `${base}/privacy`, priority: 0.4 },
    { url: `${base}/terms`, priority: 0.4 },
    { url: `${base}/disclaimer`, priority: 0.4 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.8 })),
  ];
}
