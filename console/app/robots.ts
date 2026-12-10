import type { MetadataRoute } from "next";

/** The console is internal: block all crawling (pages also send X-Robots-Tag: noindex). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
