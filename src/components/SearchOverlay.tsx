import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import {
  countArticleWords,
  estimateReadingTime,
  filterArticles,
  formatBrazilianDate,
} from "../lib/editorial";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const suggestedTerms = ["Própolis", "Earl Grey", "Jataí", "Calêndula", "Paisagismo", "Guaco"];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setQuery("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const results = query.trim().length > 0 ? filterArticles(articles, "Todos", query) : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Buscar no Naturalizou"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-paper/98 backdrop-blur-sm"
        >
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-end px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar busca"
              className="inline-flex h-10 w-10 items-center justify-center text-ink-light transition-colors hover:text-ink cursor-pointer"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl pt-8 sm:pt-14">
              <label htmlFor="search-input" className="block text-sm text-ink-light mb-3">
                Pesquise por planta, abelha, chá ou receita
              </label>
              <div className="relative flex items-center border-b border-ink/30 focus-within:border-forest transition-colors">
                <Search className="h-6 w-6 shrink-0 text-ink-light" aria-hidden="true" />
                <input
                  id="search-input"
                  type="search"
                  placeholder="Ex.: Jataí, guaco, calêndula..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent py-4 pl-4 pr-2 font-serif text-2xl text-ink placeholder:text-ink/35 focus:outline-none sm:text-3xl"
                />
              </div>

              {query.trim().length === 0 && (
                <div className="mt-8">
                  <p className="mb-3 text-xs text-ink-light">Sugestões rápidas</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedTerms.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="border border-ink/15 px-3 py-1.5 text-sm text-ink transition-colors hover:border-forest hover:bg-forest hover:text-paper cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-12 flex flex-col divide-y divide-ink/10">
                {query.trim().length > 0 && results.length === 0 && (
                  <p className="py-6 text-base text-ink-light">
                    Nenhum artigo encontrado para &ldquo;{query}&rdquo;.
                  </p>
                )}

                {results.map((article) => (
                  <Link
                    key={article.id}
                    to={`/post/${article.slug}`}
                    onClick={onClose}
                    className="group py-6 transition-colors"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-ink-light">
                      <span className="text-honey font-medium">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatBrazilianDate(article.isoDate)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{estimateReadingTime(countArticleWords(article))}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-ink transition-colors group-hover:text-forest">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-light">
                      {article.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
