export const SITE_URL = "https://naturalizou.com.br";
export const SITE_NAME = "Naturalizou";

export interface SeoMetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  imageUrl?: string;
}

export interface ArticleSchemaInput {
  slug: string;
  title: string;
  description: string;
  category: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  wordCount: number;
  imageUrl?: string;
  recipe?: {
    name: string;
    yieldLabel: string;
    ingredients: string[];
    steps: string[];
  };
}

export function clampMetaLength(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const truncated = normalized.slice(0, maxLength - 1);
  const lastSpace = truncated.lastIndexOf(" ");
  return `${(lastSpace > maxLength * 0.6 ? truncated.slice(0, lastSpace) : truncated).trim()}…`;
}

export function buildCanonicalUrl(path: string, baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath === "/" ? "/" : cleanPath.replace(/\/+$/, "")}`;
}

export function buildPageTitle(rawTitle: string): string {
  const base = rawTitle.trim();
  if (base.toLowerCase().includes("naturalizou")) return base;
  return `${base} — ${SITE_NAME}`;
}

export function buildWebsiteJsonLd(baseUrl: string = SITE_URL): Record<string, unknown> {
  const url = buildCanonicalUrl("/", baseUrl);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}#organization`,
        name: SITE_NAME,
        url,
        sameAs: ["https://www.facebook.com/Naturalizouofc"],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: SITE_NAME,
        inLanguage: "pt-BR",
        publisher: { "@id": `${url}#organization` },
      },
    ],
  };
}

export function buildArticleJsonLd(
  input: ArticleSchemaInput,
  baseUrl: string = SITE_URL
): Record<string, unknown> {
  const canonicalUrl = buildCanonicalUrl(`/post/${input.slug}`, baseUrl);
  const siteRoot = buildCanonicalUrl("/", baseUrl);

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      headline: clampMetaLength(input.title, 110),
      description: clampMetaLength(input.description, 160),
      inLanguage: "pt-BR",
      articleSection: input.category,
      datePublished: input.datePublished,
      dateModified: input.dateModified,
      wordCount: input.wordCount,
      author: {
        "@type": "Person",
        name: input.authorName,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: siteRoot,
      },
      ...(input.imageUrl ? { image: [input.imageUrl] } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: siteRoot },
        {
          "@type": "ListItem",
          position: 2,
          name: input.category,
          item: buildCanonicalUrl("/", baseUrl),
        },
        { "@type": "ListItem", position: 3, name: input.title, item: canonicalUrl },
      ],
    },
  ];

  if (input.recipe) {
    graph.push({
      "@type": "Recipe",
      name: input.recipe.name,
      recipeYield: input.recipe.yieldLabel,
      recipeCategory: input.category,
      recipeCuisine: "Brasileira",
      author: { "@type": "Person", name: input.authorName },
      description: clampMetaLength(input.description, 160),
      recipeIngredient: input.recipe.ingredients,
      recipeInstructions: input.recipe.steps.map((text, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        text,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
