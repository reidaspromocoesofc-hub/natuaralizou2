import test from "node:test";
import assert from "node:assert/strict";
import {
  countArticleWords,
  estimateReadingTime,
  filterArchiveEntries,
  filterArticles,
  filterPasturePlants,
  formatBrazilianDate,
  scaleIngredientQuantity,
  toggleBookmarkId,
  type ArchiveFilterableEntry,
  type PasturePlantFilterable,
  type SearchableArticle,
} from "./editorial";

const sampleArticles: SearchableArticle[] = [
  {
    id: "1",
    slug: "meliponario-jatai",
    title: "Guia de Abelhas Jataí no Quintal",
    excerpt: "Como iniciar a criação de abelhas sem ferrão em áreas urbanas.",
    category: "Meliponicultura",
    tags: ["Jataí", "Meliponicultura"],
    scientificNames: ["Tetragonisca angustula"],
  },
  {
    id: "2",
    slug: "cha-capim-limao",
    title: "Infusão de Capim-Limão e Camomila",
    excerpt: "Temperatura e tempo ideais para preservar os óleos essenciais.",
    category: "Chás",
    tags: ["Chás", "Infusão"],
    scientificNames: ["Cymbopogon citratus"],
  },
  {
    id: "3",
    slug: "jardins-comestiveis",
    title: "Jardins comestíveis de sol pleno",
    excerpt: "Acelga arco-íris e tomate-cereja junto a flores.",
    category: "Frutas e Horta",
    tags: ["Horta", "Acelga"],
  },
];

const samplePlants: PasturePlantFilterable[] = [
  {
    id: "manjericao",
    popularName: "Manjericão-roxo",
    scientificName: "Ocimum basilicum",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno",
    stratum: "Herbácea",
  },
  {
    id: "aroeira",
    popularName: "Aroeira-mansa",
    scientificName: "Schinus terebinthifolia",
    resources: ["nectar", "resina"],
    sunExposure: "Sol pleno",
    stratum: "Árvore",
  },
];

const sampleArchive: ArchiveFilterableEntry[] = [
  {
    slug: "propolis-nativa",
    title: "Própolis de abelhas nativas",
    category: "Meliponicultura",
    year: "2026",
    status: "publicado",
    targetSlug: "propolis-nativa",
    note: "Artigo completo revisado.",
  },
  {
    slug: "cha-branco-emagrece",
    title: "Chá branco emagrece",
    category: "Chás",
    year: "2026",
    status: "consolidado",
    targetSlug: "cha-branco-ou-cha-verde",
    note: "Unificado para evitar duplicação.",
  },
  {
    slug: "decorar-cozinha-branca",
    title: "10 ideias para decorar uma cozinha branca",
    category: "Fora do foco",
    year: "2024",
    status: "removido",
    note: "Fora do escopo botânico.",
  },
];

test("filterArticles matches accent-insensitively across title, category and scientific names", () => {
  const byAccent = filterArticles(sampleArticles, "Todos", "jatai");
  assert.equal(byAccent.length, 1);
  assert.equal(byAccent[0].slug, "meliponario-jatai");

  const byScience = filterArticles(sampleArticles, "Todos", "cymbopogon");
  assert.equal(byScience.length, 1);
  assert.equal(byScience[0].slug, "cha-capim-limao");

  const byGarden = filterArticles(sampleArticles, "Frutas e Horta", "");
  assert.equal(byGarden.length, 1);
  assert.equal(byGarden[0].slug, "jardins-comestiveis");

  const byCategoryAndMiss = filterArticles(sampleArticles, "Chás", "jatai");
  assert.equal(byCategoryAndMiss.length, 0);
});

test("countArticleWords and estimateReadingTime compute accurate article metrics", () => {
  const words = countArticleWords({
    title: "Teste",
    subtitle: "Subtítulo",
    openingParagraph: "Um dois três quatro cinco",
    quote: { text: "Seis sete oito" },
    sections: [
      {
        heading: "Seção",
        paragraphs: ["Nove dez onze doze"],
        bullets: ["Treze quatorze"],
        factTable: [{ label: "Campo", value: "Valor" }],
      },
    ],
    recipe: {
      ingredients: [{ item: "Água filtrada" }],
      steps: ["Ferver levemente"],
      caution: "Cuidado morno",
    },
  });
  assert.equal(words, 23);
  assert.equal(estimateReadingTime(740), "4 min de leitura");
  assert.equal(estimateReadingTime(100), "3 min de leitura");
});

test("filterArchiveEntries filters by status, category, and accent-insensitive query", () => {
  assert.equal(filterArchiveEntries(sampleArchive, "publicado", "Todos", "").length, 1);
  assert.equal(filterArchiveEntries(sampleArchive, "todos", "Fora do foco", "").length, 1);
  assert.equal(filterArchiveEntries(sampleArchive, "consolidado", "Chás", "cha").length, 1);
  assert.equal(filterArchiveEntries(sampleArchive, "todos", "Todos", "propolis")[0].slug, "propolis-nativa");
});

test("scaleIngredientQuantity scales and formats decimals in Brazilian comma notation", () => {
  assert.equal(scaleIngredientQuantity(200, 1, 2), "400");
  assert.equal(scaleIngredientQuantity(15, 2, 3), "22,5");
  assert.equal(scaleIngredientQuantity(1, 2, 1), "0,5");
  assert.equal(scaleIngredientQuantity(10, 0, 2), "0");
});

test("filterPasturePlants filters by floral resource and plant stratum", () => {
  assert.equal(filterPasturePlants(samplePlants, "resina", "Todos").length, 1);
  assert.equal(
    filterPasturePlants(samplePlants, "nectar", "Herbácea")[0].id,
    "manjericao"
  );
  assert.equal(filterPasturePlants(samplePlants, "polen", "Árvore").length, 0);
});

test("formatBrazilianDate formats ISO date strings cleanly", () => {
  assert.equal(formatBrazilianDate("2026-12-14"), "14 dez 2026");
  assert.equal(formatBrazilianDate("2026-04-03"), "03 abr 2026");
  assert.equal(formatBrazilianDate("invalido"), "invalido");
});

test("toggleBookmarkId adds and removes slugs without mutation", () => {
  const initial = ["a"];
  const added = toggleBookmarkId(initial, "b");
  assert.deepEqual(added, ["a", "b"]);
  assert.deepEqual(initial, ["a"]);

  const removed = toggleBookmarkId(added, "a");
  assert.deepEqual(removed, ["b"]);
});
