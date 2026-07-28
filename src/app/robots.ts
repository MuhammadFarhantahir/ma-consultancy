import type { MetadataRoute } from "next";
import { IS_PREVIEW, SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: IS_PREVIEW
      ? { userAgent: "*", disallow: "/" }
      : {
          userAgent: "*",
          allow: "/",
          // Private surfaces: staff panel, client portal and one-off
          // onboarding links.
          disallow: ["/admin/", "/portal/", "/start/"],
        },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
