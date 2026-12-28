import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import type { Article } from "../data/articles";
import {
  countArticleWords,
  estimateReadingTime,
  formatBrazilianDate,
} from "../lib/editorial";
import { cn } from "../lib/utils";
import { FadeImage } from "./FadeImage";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  saved?: boolean;
}

export function ArticleCard({
  article,
  featured = false,
  saved = false,
}: ArticleCardProps) {
  const readTime = estimateReadingTime(countArticleWords(article));

  return (
    <article
      className={cn(
        "group flex flex-col",
        featured
          ? "gap-8 border-b border-ink/10 pb-12 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-12"
          : "h-full gap-5"
      )}
    >
      <Link
        to={`/post/${article.slug}`}
        className={cn(
          "block overflow-hidden bg-paper-soft",
          featured
            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
            : "aspect-[4/3] w-full"
        )}
      >
        <FadeImage
          src={article.coverImage}
          alt={article.coverAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading={featured ? "eager" : "lazy"}
        />
      </Link>

      <div
        className={cn(
          "flex flex-col",
          featured ? "justify-center lg:col-span-5" : "flex-1"
        )}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-ink-light">
          <span className="font-medium text-honey">{article.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.isoDate}>{formatBrazilianDate(article.isoDate)}</time>
          <span aria-hidden="true">·</span>
          <span>{readTime}</span>
          {saved && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-forest font-medium">
                <Bookmark className="h-3 w-3 fill-current" aria-hidden="true" />
                Salvo
              </span>
            </>
          )}
        </div>

        <Link to={`/post/${article.slug}`} className="block">
          <h2
            className={cn(
              "font-serif leading-tight text-ink transition-colors duration-200 group-hover:text-forest",
              featured ? "mb-4 text-3xl sm:text-4xl lg:text-[2.6rem]" : "mb-3 text-2xl"
            )}
          >
            {article.title}
          </h2>
        </Link>

        <p
          className={cn(
            "leading-relaxed text-ink-light",
            featured ? "mb-7 text-base sm:text-lg" : "mb-5 line-clamp-3 text-sm"
          )}
        >
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-ink-light">
          <span className="font-medium text-ink">{article.author.name}</span>
          <Link
            to={`/post/${article.slug}`}
            className="font-medium text-forest transition-colors hover:text-honey"
          >
            {article.recipe ? "Ver receita →" : "Ler guia completo →"}
          </Link>
        </div>
      </div>
    </article>
  );
}
