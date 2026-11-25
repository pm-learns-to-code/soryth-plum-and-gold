import { createFileRoute } from "@tanstack/react-router";
import { SITE, divisions, industries, services, projects } from "@/content/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = ["/", "/about", "/divisions", "/industries", "/services", "/work", "/contact",
          ...divisions.map((d) => `/divisions/${d.slug}`), ...industries.map((d) => `/industries/${d.slug}`), ...services.map((d) => `/services/${d.slug}`), ...projects.map((p) => `/work/${p.slug}`)];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
