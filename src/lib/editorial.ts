export type ArticleCategory =
  | "Meliponicultura"
  | "Chás"
  | "Paisagismo"
  | "Receitas Naturais"
  | "Plantas e Flores"
  | "Frutas e Horta";

export type FloralResource = "nectar" | "polen" | "resina";

export type ArchiveStatus = "publicado" | "consolidado" | "removido";

export interface SearchableArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  tags: string[];
  scientificNames?: string[];
}

export interface WordCountableArticle {
  title: string;
  subtitle: string;
  openingParagraph: string;
  quote?: { text: string };
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    factTable?: Array<{ label: string; value: string }>;
  }>;
  recipe?: {
    ingredients: Array<{ item: string }>;
    steps: string[];
    caution?: string;
  };
}

export interface ArchiveFilterableEntry {
  slug: string;
  title: string;
  category: ArticleCategory | "Fora do foco";
  year: string;
  status: ArchiveStatus;
  targetSlug?: string;
  note: string;
}

export interface PasturePlantFilterable {
  id: string;
  popularName: string;
  scientificName: string;
  resources: FloralResource[];
  sunExposure: "Sol pleno" | "Meia-sombra" | "Sol pleno / Meia-sombra";
  stratum: "Herbácea" | "Arbusto" | "Trepadeira" | "Árvore";
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function countWordsInString(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function countArticleWords(article: WordCountableArticle): number {
  const parts: string[] = [article.openingParagraph];
  if (article.quote?.text) parts.push(article.quote.text);

  for (const section of article.sections) {
    parts.push(section.heading);
    parts.push(...section.paragraphs);
    if (section.bullets) parts.push(...section.bullets);
    if (section.factTable) {
      for (const row of section.factTable) {
        parts.push(row.label, row.value);
      }
    }
  }

  if (article.recipe) {
    for (const ing of article.recipe.ingredients) parts.push(ing.item);
    parts.push(...article.recipe.steps);
    if (article.recipe.caution) parts.push(article.recipe.caution);
  }

  return countWordsInString(parts.join(" "));
}

export function estimateReadingTime(wordCount: number): string {
  const minutes = Math.max(3, Math.round(wordCount / 185));
  return `${minutes} min de leitura`;
}

export function filterArticles<T extends SearchableArticle>(
  list: T[],
  category: ArticleCategory | "Todos",
  query: string
): T[] {
  const normalizedQuery = normalizeText(query);

  return list.filter((article) => {
    const matchesCategory =
      category === "Todos" || article.category === category;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeText(
      [
        article.title,
        article.excerpt,
        article.category,
        ...article.tags,
        ...(article.scientificNames ?? []),
      ].join(" ")
    );

    return haystack.includes(normalizedQuery);
  });
}

export function filterArchiveEntries<T extends ArchiveFilterableEntry>(
  entries: T[],
  status: ArchiveStatus | "todos",
  category: ArticleCategory | "Fora do foco" | "Todos",
  query: string
): T[] {
  const normalizedQuery = normalizeText(query);

  return entries.filter((entry) => {
    if (status !== "todos" && entry.status !== status) return false;
    if (category !== "Todos" && entry.category !== category) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeText(
      `${entry.title} ${entry.slug} ${entry.category} ${entry.note}`
    );
    return haystack.includes(normalizedQuery);
  });
}

export function scaleIngredientQuantity(
  baseAmount: number,
  baseServings: number,
  targetServings: number
): string {
  if (baseServings <= 0 || targetServings <= 0 || baseAmount <= 0) {
    return "0";
  }

  const scaled = (baseAmount * targetServings) / baseServings;
  const rounded = Math.round(scaled * 10) / 10;

  if (Number.isInteger(rounded)) {
    return String(rounded);
  }

  return rounded.toFixed(1).replace(".", ",");
}

export function filterPasturePlants<T extends PasturePlantFilterable>(
  plants: T[],
  resource: FloralResource | "todos",
  stratum: PasturePlantFilterable["stratum"] | "Todos"
): T[] {
  return plants.filter((plant) => {
    const matchesResource =
      resource === "todos" || plant.resources.includes(resource);
    const matchesStratum = stratum === "Todos" || plant.stratum === stratum;
    return matchesResource && matchesStratum;
  });
}

export function formatBrazilianDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;

  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const months = [
    "jan",
    "fev",
    "mar",
    "abr",
    "mai",
    "jun",
    "jul",
    "ago",
    "set",
    "out",
    "nov",
    "dez",
  ];

  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day) ||
    month < 0 ||
    month > 11
  ) {
    return isoDate;
  }

  return `${String(day).padStart(2, "0")} ${months[month]} ${year}`;
}

export function toggleBookmarkId(current: string[], slug: string): string[] {
  if (current.includes(slug)) {
    return current.filter((item) => item !== slug);
  }
  return [...current, slug];
}
