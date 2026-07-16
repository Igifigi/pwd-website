import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { navItems } from "@/content/nav";
import { news } from "@/content/news";
import { team } from "@/content/team";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = navItems.map((item) => item.href);
  const newsRoutes = news.map((post) => `/news/${post.slug}`);
  const teamRoutes = team
    .filter((member) => member.slug)
    .map((member) => `/${member.slug}`);

  return [...routes, "/team", ...newsRoutes, ...teamRoutes].flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${locale === routing.defaultLocale ? "" : `/${locale}`}${path === "/" ? "" : path}`,
      lastModified: new Date(),
    }))
  );
}
