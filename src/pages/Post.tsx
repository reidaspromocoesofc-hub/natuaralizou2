import { useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Bookmark, ChevronRight, Info } from "lucide-react";
import { articles } from "../data/articles";
import { redirectRules } from "../data/redirects";
import { resolveRedirectTarget } from "../lib/redirects";
import {
  countArticleWords,
  estimateReadingTime,
  formatBrazilianDate,
} from "../lib/editorial";
import { buildArticleJsonLd } from "../lib/seo";
import { useBookmarks } from "../lib/useBookmarks";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { AuthorInfo } from "../components/AuthorInfo";
import { QuoteEmbed } from "../components/QuoteEmbed";
import { ImageEmbed } from "../components/ImageEmbed";
import { RecipeCard } from "../components/RecipeCard";
import { FadeImage } from "../components/FadeImage";
import { NotFound } from "./NotFound";
import { cn } from "../lib/utils";

export function Post() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const wordCount = useMemo(
    () => (article ? countArticleWords(article) : 0),
    [article]
  );

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    return buildArticleJsonLd({
      slug: article.slug,
      title: article.title,
      description: article.excerpt,
      category: article.category,
      datePublished: article.isoDate,
      dateModified: article.reviewedDate,
      authorName: article.author.name,
      wordCount,
      recipe: article.recipe
        ? {
            name: article.title,
            yieldLabel: article.recipe.yieldLabel,
            ingredients: article.recipe.ingredients.map(
              (ing) => `${ing.amount} ${ing.unit} de ${ing.item}`
            ),
            steps: article.recipe.steps,
          }
        : undefined,
    });
  }, [article, wordCount]);

  if (!article) {
    const redirectTarget = slug
      ? resolveRedirectTarget(slug, redirectRules)
      : null;
    if (redirectTarget) {
      return <Navigate to={`/post/${redirectTarget}`} replace />;
    }
    return <NotFound />;
  }

  const saved = isBookmarked(article.slug);
  const readTime = estimateReadingTime(wordCount);
  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) =>
      Number(b.category === article.category) -
      Number(a.category === article.category)
    )
    .slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title={article.title}
        description={article.excerpt}
        path={`/post/${article.slug}`}
        type="article"
        publishedTime={article.isoDate}
        modifiedTime={article.reviewedDate}
        jsonLd={jsonLd}
      />
      <Header />

      <main className="flex-1">
        <article>
          <header className="mx-auto max-w-4xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
            {/* Breadcrumbs + Bookmark */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Caminho de navegação">
                <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-light">
                  <li>
                    <Link to="/" className="transition-colors hover:text-forest">
                      Início
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-ink/35" />
                  </li>
                  <li>
                    <span className="font-medium text-honey">{article.category}</span>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-ink/35" />
                  </li>
                  <li className="line-clamp-1 max-w-[260px] text-ink sm:max-w-md" aria-current="page">
                    {article.title}
                  </li>
                </ol>
              </nav>

              <button
                type="button"
                onClick={() => toggleBookmark(article.slug)}
                aria-pressed={saved}
                className={cn(
                  "inline-flex h-10 items-center gap-2 border px-4 text-sm font-medium transition-colors cursor-pointer",
                  saved
                    ? "border-forest bg-forest text-paper"
                    : "border-ink/20 bg-paper text-ink hover:border-forest hover:text-forest"
                )}
              >
                <Bookmark
                  className={cn("h-4 w-4", saved && "fill-current")}
                  aria-hidden="true"
                />
                <span>{saved ? "Salvo no caderno" : "Salvar no caderno"}</span>
              </button>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-light">
              <span className="font-medium text-honey">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                Publicado em{" "}
                <time dateTime={article.isoDate} className="tabular-nums text-ink">
                  {formatBrazilianDate(article.isoDate)}
                </time>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Revisado em{" "}
                <time dateTime={article.reviewedDate} className="tabular-nums text-ink">
                  {formatBrazilianDate(article.reviewedDate)}
                </time>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{wordCount} palavras</span>
            </div>

            <h1 className="font-serif text-3xl font-medium leading-[1.12] text-ink sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 max-w-3xl font-serif text-xl italic leading-relaxed text-ink-light sm:text-2xl">
              {article.subtitle}
            </p>

            {article.scientificNames.length > 0 && (
              <p className="mt-6 border-t border-ink/10 pt-4 text-xs text-ink-light">
                Espécies citadas:{" "}
                <span className="italic text-ink">
                  {article.scientificNames.join(" · ")}
                </span>
              </p>
            )}
          </header>

          {/* Cover Visual */}
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="aspect-[16/9] max-h-[560px] w-full overflow-hidden bg-paper-soft">
              <FadeImage
                src={article.coverImage}
                alt={article.coverAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Reading Column */}
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            {article.healthNotice && (
              <aside
                aria-label="Aviso informativo"
                className="mb-10 flex items-start gap-3 border border-honey/35 bg-paper-soft/70 p-5 text-sm leading-relaxed text-ink-light"
              >
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-honey"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-medium text-ink">Nota de cuidado:</strong>{" "}
                  {article.healthNotice}
                </p>
              </aside>
            )}

            <p className="editorial-dropcap text-lg leading-[1.85] text-ink">
              {article.openingParagraph}
            </p>

            {/* Interactive Table of Contents */}
            {article.sections.length > 1 && (
              <nav
                aria-label="Índice do artigo"
                className="my-10 border-y border-ink/15 py-6"
              >
                <h2 className="font-sans text-xs font-semibold text-ink">
                  Índice do artigo
                </h2>
                <ol className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 text-sm text-ink-light transition-colors hover:text-forest"
                      >
                        <span className="font-mono text-xs tabular-nums text-honey">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="underline-offset-4 group-hover:underline">
                          {section.heading}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <QuoteEmbed
              quote={article.quote.text}
              author={article.quote.author}
              source={article.quote.source}
            />

            {article.recipe && (
              <RecipeCard recipe={article.recipe} title={article.title} />
            )}

            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="mt-14 scroll-mt-24"
              >
                <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-5 flex flex-col gap-5">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base leading-[1.85] text-ink-light sm:text-[1.06rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.factTable && (
                  <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/15">
                    {section.factTable.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-sm font-medium text-ink sm:col-span-5">
                          {row.label}
                        </dt>
                        <dd className="font-mono text-xs tabular-nums text-ink-light sm:col-span-7 sm:text-sm">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.bullets && (
                  <ul className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 text-sm leading-relaxed text-ink sm:text-base">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.image && (
                  <ImageEmbed
                    src={section.image.src}
                    alt={section.image.alt}
                    caption={section.image.caption}
                    figureNumber={section.image.figureNumber}
                  />
                )}
              </section>
            ))}

            {/* Botanical References */}
            {article.references.length > 0 && (
              <section
                aria-label="Referências"
                className="mt-16 border-t border-ink/15 pt-8"
              >
                <h2 className="font-serif text-lg font-medium text-ink">
                  Referências consultadas
                </h2>
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  {article.references.map((ref) => (
                    <li key={ref.title} className="text-ink-light">
                      <span className="font-medium text-ink">{ref.title}</span> —{" "}
                      <span>{ref.source}</span>. {ref.note}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <AuthorInfo author={article.author} />
          </div>
        </article>

        {/* Related Reading */}
        <section className="border-t border-ink/10 bg-paper-soft/45 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Continue lendo
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <Link
                  key={related.id}
                  to={`/post/${related.slug}`}
                  className="group border-t border-ink/15 pt-4 transition-colors"
                >
                  <p className="text-xs font-medium text-honey">
                    {related.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-ink transition-colors group-hover:text-forest">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-xs tabular-nums text-ink-light">
                    {estimateReadingTime(countArticleWords(related))}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
