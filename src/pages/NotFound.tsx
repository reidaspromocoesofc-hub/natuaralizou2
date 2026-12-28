import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Compass, Search } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { articles, articleCategories } from "../data/articles";
import { redirectRules } from "../data/redirects";
import { filterArticles, normalizeText } from "../lib/editorial";

const categoryLinks = articleCategories.filter((cat) => cat !== "Todos");

export function NotFound() {
  const location = useLocation();
  const initialHint = useMemo(() => {
    const raw = location.pathname.replace(/^\/+|\/+$/g, "").replace(/^post\//, "");
    return raw && raw !== "404" ? raw.replace(/-/g, " ") : "";
  }, [location.pathname]);

  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const effective = query.trim();
    if (!effective) return articles.slice(0, 6);
    return filterArticles(articles, "Todos", effective).slice(0, 6);
  }, [query]);

  const redirectSuggestions = useMemo(() => {
    const needle = normalizeText(query.trim() || initialHint);
    if (!needle || needle.length < 3) return [];
    const tokens = needle.split(/\s+/).filter((t) => t.length >= 4).slice(0, 3);
    if (tokens.length === 0) return [];
    const matchedTargets = new Set<string>();
    const hits: Array<{ fromSlug: string; toSlug: string; title: string }> = [];
    for (const rule of redirectRules) {
      const hay = normalizeText(`${rule.fromSlug} ${rule.toSlug}`);
      if (tokens.some((tok) => hay.includes(tok)) && !matchedTargets.has(rule.toSlug)) {
        const target = articles.find((a) => a.slug === rule.toSlug);
        if (target) {
          matchedTargets.add(rule.toSlug);
          hits.push({ fromSlug: rule.fromSlug, toSlug: rule.toSlug, title: target.title });
        }
      }
      if (hits.length >= 3) break;
    }
    return hits;
  }, [query, initialHint]);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Página não encontrada (404) — Naturalizou"
        description="Este endereço antigo não está ativo. Pesquise entre os 30 guias completos de chás, receitas naturais, paisagismo e abelhas sem ferrão ou consulte o plano de restauração."
        path={location.pathname}
        noindex
      />
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-ink/15 pb-12">
          <p className="font-mono text-xs text-honey">
            Erro 404 · URL não encontrada ou removida na curadoria
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
            Este endereço não faz mais parte do portal
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-light">
            Durante a reconstrução do Naturalizou (acervo 2020–2026), páginas duplicadas foram redirecionadas diretamente (301) para guias completos e pautas fora do foco botânico foram removidas. Use a busca abaixo para encontrar o conteúdo atualizado.
          </p>

          {location.pathname !== "/" && location.pathname !== "/404" && (
            <p className="mt-4 break-all font-mono text-xs text-ink-light">
              Endereço solicitado: <span className="text-ink">{location.pathname}</span>
            </p>
          )}

          {/* Inline live search */}
          <div className="mt-8 max-w-xl">
            <label htmlFor="notfound-search" className="sr-only">
              Buscar nos guias do Naturalizou
            </label>
            <div className="flex items-center border border-ink/20 bg-paper focus-within:border-forest">
              <Search className="ml-4 h-4 w-4 shrink-0 text-ink-light" aria-hidden="true" />
              <input
                id="notfound-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar: boldo, hibisco, jataí, babosa..."
                className="h-12 w-full bg-transparent px-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 bg-forest px-6 text-sm font-medium text-paper transition-colors hover:bg-forest-soft"
            >
              Voltar ao início
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/acervo"
              className="inline-flex h-11 items-center border border-ink/20 px-5 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest"
            >
              Mapa de redirecionamentos
            </Link>
            <Link
              to="/plano-restauracao"
              className="inline-flex h-11 items-center gap-2 border border-ink/20 px-5 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <Compass className="h-4 w-4 text-honey" aria-hidden="true" />
              Plano de restauração
            </Link>
          </div>
        </div>

        {/* Smart suggestions derived from requested slug or search */}
        {redirectSuggestions.length > 0 && (
          <section className="border-b border-ink/15 py-10" aria-label="Talvez você estivesse procurando">
            <h2 className="font-sans text-xs font-semibold text-honey">
              Sugestões relacionadas ao endereço procurado
            </h2>
            <ul className="mt-4 divide-y divide-ink/10">
              {redirectSuggestions.map((item) => (
                <li key={item.toSlug} className="py-3.5">
                  <Link
                    to={`/post/${item.toSlug}`}
                    className="group inline-flex items-baseline gap-2 font-serif text-xl text-ink transition-colors hover:text-forest"
                  >
                    <span>{item.title}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 translate-y-[2px] opacity-60 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <p className="mt-1 font-mono text-[11px] text-ink-light">
                    Destino atualizado: /post/{item.toSlug}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Search results or curated popular guides */}
        <section className="py-12" aria-label="Guias recomendados">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              {query.trim() ? `Resultados para “${query.trim()}”` : "Guias pilares em destaque"}
            </h2>
            <span className="font-mono text-xs tabular-nums text-ink-light">
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "guia encontrado" : "guias encontrados"}
            </span>
          </div>

          {searchResults.length === 0 ? (
            <p className="py-6 text-sm text-ink-light">
              Nenhum artigo encontrado para essa busca. Tente termos mais amplos como “chá”, “abelha”, “jardim” ou “horta”.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((article) => (
                <Link
                  key={article.id}
                  to={`/post/${article.slug}`}
                  className="group flex flex-col justify-between border-t border-ink/15 pt-4 transition-colors"
                >
                  <div>
                    <p className="text-xs font-medium text-honey">{article.category}</p>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-ink transition-colors group-hover:text-forest">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-ink-light">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-forest">
                    Ler guia completo
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Browse by category */}
        <section className="border-t border-ink/15 pt-10" aria-label="Explorar por categoria">
          <h2 className="font-sans text-xs font-semibold text-ink">
            Explorar por frente editorial
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {categoryLinks.map((category) => (
              <Link
                key={category}
                to="/"
                className="border border-ink/15 bg-paper-soft px-3.5 py-2 text-sm text-ink transition-colors hover:border-forest hover:text-forest"
              >
                {category}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
