import { SITE } from "@/content/site";

type Crumb = [string, string]; // [name, path]
/** Head for an indexable page: unique title/description, canonical, social tags and JSON-LD. */
export function pageHead({ title, description, path, crumbs = [], jsonLd = [] }: {
  title: string; description: string; path: string; crumbs?: Crumb[]; jsonLd?: object[];
}) {
  const url = SITE.url + path;
  const ld: object[] = [...jsonLd];
  if (crumbs.length)
    ld.push({
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"] as Crumb, ...crumbs].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + p })),
    });
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: ld.map((o) => ({ type: "application/ld+json", children: JSON.stringify(o) })),
  };
}

export const orgLd = {
  "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email,
  slogan: SITE.line, description: SITE.summary,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: ["India", "Worldwide"],
  founder: [{ "@type": "Person", name: "Artee Makhija", jobTitle: "Co-founder, Strategy & Brand" }, { "@type": "Person", name: "Pratik Mishra", jobTitle: "Co-founder, Product & Technology" }],
};
export const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url };
export const serviceLd = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org", "@type": "Service", name, description, url: SITE.url + path,
  provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, areaServed: ["India", "Worldwide"],
});
export const faqLd = (list: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
