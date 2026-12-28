import test from "node:test";
import assert from "node:assert/strict";
import {
  buildArticleJsonLd,
  buildCanonicalUrl,
  buildPageTitle,
  buildWebsiteJsonLd,
  clampMetaLength,
} from "./seo";

test("clampMetaLength trims cleanly on word boundary within limit", () => {
  const shortText = "Guia de meliponicultura brasileira.";
  assert.equal(clampMetaLength(shortText, 160), shortText);

  const longText =
    "Um texto editorial muito longo sobre abelhas nativas sem ferrão, pasto meliponícola e plantas medicinais brasileiras que precisa ser cortado corretamente.";
  const clamped = clampMetaLength(longText, 70);
  assert.ok(clamped.length <= 70);
  assert.ok(clamped.endsWith("…"));
});

test("buildCanonicalUrl normalizes trailing slashes cleanly", () => {
  assert.equal(buildCanonicalUrl("/", "https://naturalizou.com.br/"), "https://naturalizou.com.br/");
  assert.equal(
    buildCanonicalUrl("acervo/", "https://naturalizou.com.br/"),
    "https://naturalizou.com.br/acervo"
  );
  assert.equal(
    buildCanonicalUrl("/post/cha-earl-grey/", "https://naturalizou.com.br"),
    "https://naturalizou.com.br/post/cha-earl-grey"
  );
});

test("buildPageTitle avoids duplicating brand name", () => {
  assert.equal(buildPageTitle("Acervo histórico"), "Acervo histórico — Naturalizou");
  assert.equal(
    buildPageTitle("Naturalizou — Chás e abelhas sem ferrão"),
    "Naturalizou — Chás e abelhas sem ferrão"
  );
});

test("buildWebsiteJsonLd emits Organization and WebSite in pt-BR", () => {
  const ld = buildWebsiteJsonLd("https://naturalizou.com.br") as {
    "@context": string;
    "@graph": Array<{ "@type": string; inLanguage?: string }>;
  };
  assert.equal(ld["@context"], "https://schema.org");
  assert.equal(ld["@graph"].length, 2);
  assert.equal(ld["@graph"][0]["@type"], "Organization");
  assert.equal(ld["@graph"][1]["@type"], "WebSite");
  assert.equal(ld["@graph"][1].inLanguage, "pt-BR");
});

test("buildArticleJsonLd emits BlogPosting, BreadcrumbList, and optional Recipe", () => {
  const ld = buildArticleJsonLd(
    {
      slug: "cha-earl-grey",
      title: "Chá Earl Grey: origem e preparo sem amargor",
      description: "Aprenda a temperatura ideal para infusão de chá preto com bergamota.",
      category: "Chás",
      datePublished: "2026-08-29",
      dateModified: "2026-08-29",
      authorName: "Vinicius",
      wordCount: 740,
      recipe: {
        name: "Chá Earl Grey aromático",
        yieldLabel: "2 xícaras",
        ingredients: ["400 mL de água filtrada", "2 colheres de chá de Earl Grey"],
        steps: ["Aqueça a água a 92 °C", "Abafe por 3 minutos e coe"],
      },
    },
    "https://naturalizou.com.br"
  ) as {
    "@graph": Array<{ "@type": string; wordCount?: number; recipeInstructions?: unknown[] }>;
  };

  assert.equal(ld["@graph"].length, 3);
  assert.equal(ld["@graph"][0]["@type"], "BlogPosting");
  assert.equal(ld["@graph"][0].wordCount, 740);
  assert.equal(ld["@graph"][1]["@type"], "BreadcrumbList");
  assert.equal(ld["@graph"][2]["@type"], "Recipe");
  assert.equal(ld["@graph"][2].recipeInstructions?.length, 2);
});
