import type { MetadataRoute } from "next";
import { getTemple } from "@/lib/content";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seo, sample } = await getTemple();
  // Sample sites stay out of search results until real content is in.
  return sample
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${seo.siteUrl}/sitemap.xml` };
}
