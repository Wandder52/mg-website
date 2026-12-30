import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

export const dynamic = "force-static";

const BASE = "https://www.megaglassdc.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/projects", "/customers", "/contact", "/privacy-policy", "/sms-terms"];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...PROJECTS.map((p) => ({ url: `${BASE}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
