import type { MetadataRoute } from "next";
import { getTemple } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { seo } = await getTemple();
  return ["", "/about", "/darshan", "/services", "/pujaris", "/gallery", "/festivals", "/donate", "/faq", "/contact"].map((p) => ({
    url: `${seo.siteUrl}${p}`,
    changeFrequency: p === "/darshan" || p === "/festivals" ? "weekly" : "monthly",
  }));
}
