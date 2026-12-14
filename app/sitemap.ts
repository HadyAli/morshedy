import type { MetadataRoute } from "next";
import { PAGES, SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.domain, priority: 1 }, ...PAGES.map((p) => ({ url: `${SITE.domain}/${p.slug}`, priority: 0.9 })), { url: `${SITE.domain}/privacy`, priority: 0.2 }];
}
