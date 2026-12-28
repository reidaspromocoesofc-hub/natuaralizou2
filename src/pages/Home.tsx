import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articles, articleCategories } from "../data/articles";
import { filterArticles, formatBrazilianDate, type ArticleCategory } from "../lib/editorial";
import { buildWebsiteJsonLd } from "../lib/seo";
import { useBookmarks } from "../lib/useBookmarks";
import { ArticleCard } from "../components/ArticleCard";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { cn } from "../lib/utils";

export function Home() {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | "Todos">("Todos");
  const { isBookmarked } = useBookmarks();

  const filtered = filterArticles(articles, activeCategory, "");
  const featuredArticle = activeCategory === "Todos" ? filtered[0] : null;
  const gridArticles = activeCategory === "Todos" ? filtered.slice(1) : filtered;
  const mostReadArticles = articles
    .filter((a) => typeof a.mostReadRank === "number")
    .sort((a, b) => (a.mostReadRank ?? 99) - (b.mostReadRank ?? 99));

  const websiteJsonLd = useMemo(() => buildWebsiteJsonLd(), []);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Naturalizou — Chás, receitas naturais, paisagismo e abelhas sem ferrão"
        description="Guias completos sobre meliponicultura, abelhas nativas sem ferrão, chás e infusões, receitas naturais, paisagismo sustentável e jardins comestíveis."
        path="/"
        jsonLd={websiteJsonLd}
      />
      <Header />

      <main className="flex-1">
        {/* Editorial Opening & Featured Story */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <div className="mb-12 grid grid-cols-1 gap-8 border-b border-ink/10 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-3 text-xs font-medium text-honey">
                Naturalizou saúde e bem-estar · Chás, paisagismo e meliponicultura
              </p>
              <h1 className="font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
                Receitas naturais, jardins <span className="italic text-forest">vivos</span> e abelhas sem ferrão.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-ink-light sm:text-base">
                Conteúdo editorial sobre chás, plantas, flores, paisagismo sustentável e a conservação das abelhas nativas brasileiras.
              </p>
              <Link
                to="/meliponario"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-forest underline underline-offset-4 transition-colors hover:text-honey"
              >
                Abrir guia de meliponicultura
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {featuredArticle && (
            <ArticleCard
              article={featuredArticle}
              featured
              saved={isBookmarked(featuredArticle.slug)}
            />
          )}
        </section>

        {/* Interactive Category Filter Bar & Últimas Postagens */}
        <section
          aria-label="Últimas postagens"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ink/10 pb-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Filtrar artigos por categoria">
              {articleCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "whitespace-nowrap shrink-0 px-3.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer",
                      isActive
                        ? "bg-forest text-paper"
                        : "text-ink-light hover:bg-paper-soft hover:text-ink"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs">
              <p className="font-mono tabular-nums text-ink-light">
                {filtered.length} {filtered.length === 1 ? "guia completo" : "guias completos"}
              </p>
              <Link
                to="/acervo"
                className="font-medium text-forest underline underline-offset-4 transition-colors hover:text-honey"
              >
                Ver acervo histórico →
              </Link>
            </div>
          </div>

          {gridArticles.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base text-ink-light">
                Nenhuma postagem encontrada nesta categoria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  saved={isBookmarked(article.slug)}
                />
              ))}

              {activeCategory === "Todos" && (
                <aside
                  aria-label="Acervo histórico"
                  className="flex h-full flex-col justify-between border border-ink/12 bg-paper-soft/75 p-7"
                >
                  <div>
                    <p className="text-xs font-medium text-honey">
                      Curadoria 2020–2026
                    </p>
                    <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
                      Mais de 3.000 URLs auditadas no acervo histórico
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-light">
                      Veja como duplicatas, variações rasas de chás e pautas fora do foco botânico foram consolidadas em {articles.length} guias completos com redirecionamentos 301 diretos.
                    </p>
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-5 text-xs">
                      <div>
                        <dt className="text-ink-light">Guias pilares</dt>
                        <dd className="mt-1 font-mono text-xl tabular-nums text-forest">{articles.length}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-light">URLs mapeadas</dt>
                        <dd className="mt-1 font-mono text-xl tabular-nums text-ink">3.000+</dd>
                      </div>
                    </dl>
                  </div>

                  <Link
                    to="/acervo"
                    className="mt-8 inline-flex h-10 w-fit items-center gap-2 border border-forest bg-forest px-5 text-xs font-medium text-paper transition-colors hover:bg-forest-soft"
                  >
                    Explorar acervo histórico
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </aside>
              )}
            </div>
          )}
        </section>

        {/* Mais Lidas + Guia de Meliponicultura */}
        <section
          aria-label="Mais lidas"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-12 border-y border-ink/15 py-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-6 font-serif text-2xl font-medium text-ink sm:text-3xl">
                Mais lidas no Naturalizou
              </h2>
              <ol className="divide-y divide-ink/10 border-t border-ink/10">
                {mostReadArticles.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/post/${item.slug}`}
                      className="group flex items-start gap-5 py-4 transition-colors"
                    >
                      <span className="font-mono text-sm tabular-nums text-honey pt-1">
                        {String(item.mostReadRank).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <p className="text-xs text-ink-light">
                          <span className="font-medium text-forest">{item.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{formatBrazilianDate(item.isoDate)}</span>
                        </p>
                        <h3 className="mt-1 font-serif text-lg text-ink transition-colors group-hover:text-forest sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between bg-paper-soft p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-honey">Especial Meliponicultura</p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-ink">
                  Conheça as abelhas sem ferrão e o pasto meliponícola
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-light">
                  Compare jataí, mandaçaia, uruçu-capixaba, uruçu-nordestina, mirim e iraí e filtre plantas por néctar, pólen, resina e porte no paisagismo.
                </p>
              </div>
              <Link
                to="/meliponario"
                className="mt-8 inline-flex h-11 w-fit items-center gap-2 whitespace-nowrap bg-forest px-6 text-sm font-medium text-paper transition-colors hover:bg-forest-soft"
              >
                Explorar guia completo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
