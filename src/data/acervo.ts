import type { ArchiveFilterableEntry } from "../lib/editorial";
import { articles } from "./articles";
import { redirectRules } from "./redirects";

export const ARCHIVE_SUMMARY = {
  totalArchivedUrls: 3000,
  span: "2020–2026",
  topicCounts: [
    { label: "Saúde e bem-estar geral", count: 585 },
    { label: "Chás e infusões", count: 558 },
    { label: "Frutas, legumes e verduras", count: 174 },
    { label: "Receitas e nutrição natural", count: 144 },
    { label: "Plantas e flores", count: 110 },
    { label: "Paisagismo", count: 98 },
    { label: "Meliponicultura", count: 36 },
  ],
};

function formatLegacyTitle(slug: string): string {
  const cleaned = slug.replace(/-2$/, " (duplicata -2)").replace(/-/g, " ");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

const articleBySlug = new Map(articles.map((article) => [article.slug, article]));

const publishedEntries: ArchiveFilterableEntry[] = articles.map((article) => ({
  slug: article.slug,
  title: article.title,
  category: article.category,
  year: article.isoDate.slice(0, 4),
  status: "publicado",
  targetSlug: article.slug,
  note: article.references[0]?.note ?? "Guia pilar completo e revisado.",
}));

const consolidatedEntries: ArchiveFilterableEntry[] = redirectRules.map((rule) => {
  const target = articleBySlug.get(rule.toSlug);
  const yearMatch = rule.fromSlug.match(/\b(202[0-6])\b/);
  return {
    slug: rule.fromSlug,
    title: formatLegacyTitle(rule.fromSlug),
    category: target?.category ?? "Fora do foco",
    year: yearMatch ? yearMatch[1] : target?.isoDate.slice(0, 4) ?? "2025",
    status: "consolidado",
    targetSlug: rule.toSlug,
    note: rule.reason,
  };
});

const removedEntries: ArchiveFilterableEntry[] = [
  {
    slug: "como-aplicar-inteligencia-artificial-em-pequenos-negocios-hoje",
    title: "Como aplicar inteligência artificial em pequenos negócios hoje",
    category: "Fora do foco",
    year: "2026",
    status: "removido",
    note: "Descartado na reconstrução: pauta fora do nicho botânico e de saúde natural (foco temático Google).",
  },
  {
    slug: "10-ideias-para-decorar-uma-cozinha-branca",
    title: "10 ideias para decorar uma cozinha branca",
    category: "Fora do foco",
    year: "2024",
    status: "removido",
    note: "Removido para proteger a autoridade tópica em botânica, chás e meliponicultura.",
  },
  {
    slug: "12a-abcasa-fair-revela-as-principais-tendencias-de-papelaria-e-presentes-criativos-para-2024",
    title: "Tendências de papelaria na ABCasa Fair",
    category: "Fora do foco",
    year: "2024",
    status: "removido",
    note: "Press release de feira fora do escopo editorial do Naturalizou.",
  },
  {
    slug: "10-dicas-de-organizacao-de-roupas-de-praia",
    title: "10 dicas de organização de roupas de praia",
    category: "Fora do foco",
    year: "2024",
    status: "removido",
    note: "Podado conforme diretrizes de conteúdo útil e foco temático.",
  },
];

export const archiveEntries: ArchiveFilterableEntry[] = [
  ...publishedEntries,
  ...consolidatedEntries,
  ...removedEntries,
];
