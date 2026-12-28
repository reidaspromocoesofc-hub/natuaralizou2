import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { ARCHIVE_SUMMARY, archiveEntries } from "../data/acervo";
import { articles } from "../data/articles";
import { redirectRules } from "../data/redirects";
import { auditRedirects } from "../lib/redirects";
import {
  filterArchiveEntries,
  type ArchiveStatus,
  type ArticleCategory,
} from "../lib/editorial";
import { cn } from "../lib/utils";

const statusOptions: Array<{ value: ArchiveStatus | "todos"; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "publicado", label: "Publicados" },
  { value: "consolidado", label: "Consolidados" },
  { value: "removido", label: "Removidos" },
];

const categoryOptions: Array<ArticleCategory | "Fora do foco" | "Todos"> = [
  "Todos",
  "Meliponicultura",
  "Chás",
  "Receitas Naturais",
  "Paisagismo",
  "Plantas e Flores",
  "Frutas e Horta",
  "Fora do foco",
];

const statusLabelMap: Record<ArchiveStatus, { text: string; tone: string }> = {
  publicado: { text: "Publicado", tone: "text-forest font-semibold" },
  consolidado: { text: "Consolidado", tone: "text-honey font-medium" },
  removido: { text: "Removido", tone: "text-ink-light font-medium" },
};

export function Acervo() {
  const [statusFilter, setStatusFilter] = useState<ArchiveStatus | "todos">("todos");
  const [categoryFilter, setCategoryFilter] = useState<
    ArticleCategory | "Fora do foco" | "Todos"
  >("Todos");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    return {
      publicado: archiveEntries.filter((e) => e.status === "publicado").length,
      consolidado: archiveEntries.filter((e) => e.status === "consolidado").length,
      removido: archiveEntries.filter((e) => e.status === "removido").length,
    };
  }, []);

  const redirectAudit = useMemo(
    () =>
      auditRedirects(
        redirectRules,
        new Set(articles.map((article) => article.slug))
      ),
    []
  );

  const filteredEntries = useMemo(
    () => filterArchiveEntries(archiveEntries, statusFilter, categoryFilter, query),
    [statusFilter, categoryFilter, query]
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Acervo histórico e curadoria SEO (2020–2026)"
        description="Explore o mapeamento do acervo histórico do Naturalizou: mais de 3.000 URLs analisadas, consolidação de duplicatas e guias completos dentro das diretrizes do Google."
        path="/acervo"
      />
      <Header />

      <main className="flex-1">
        {/* Opening */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <p className="text-xs font-medium text-honey">
            Curadoria &amp; Qualidade Editorial · {ARCHIVE_SUMMARY.span}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Acervo histórico e reorganização de conteúdo
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-light">
            No levantamento das capturas públicas do Naturalizou entre 2020 e 2026 foram identificadas mais de{" "}
            <strong className="font-mono font-medium tabular-nums text-ink">
              {ARCHIVE_SUMMARY.totalArchivedUrls.toLocaleString("pt-BR")}
            </strong>{" "}
            URLs HTML. Abaixo você acompanha como esse histórico foi auditado, consolidado em{" "}
            <strong className="font-mono font-medium tabular-nums text-ink">
              {counts.publicado}
            </strong>{" "}
            guias completos e conectado por{" "}
            <strong className="font-mono font-medium tabular-nums text-ink">
              {redirectAudit.totalRules}
            </strong>{" "}
            redirecionamentos 301 diretos — sem cadeias nem duplos redirects.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/plano-restauracao"
              className="inline-flex h-10 items-center gap-2 bg-forest px-5 text-sm font-medium text-paper transition-colors hover:bg-forest-soft"
            >
              <span>Ver plano completo de restauração</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/404"
              className="inline-flex h-10 items-center border border-ink/20 px-5 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest"
            >
              Ver página 404
            </Link>
          </div>
        </section>

        {/* Archive Metrics & Topic Breakdown */}
        <section
          aria-label="Resumo do acervo histórico"
          className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 border-y border-ink/15 py-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Critério anti-spam e E-E-A-T
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-light">
                Em alinhamento com o Google Search Essentials e as políticas contra spam (2024–2026), páginas repetidas com sufixo <code className="font-mono text-xs text-ink">-2</code>, variações rasas do mesmo chá e textos fora do nicho botânico foram consolidados ou podados. Cada URL antiga redireciona em um único salto direto para seu artigo pilar final.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-ink/10 pt-5 sm:grid-cols-4 lg:grid-cols-2">
                <div>
                  <dt className="text-xs text-ink-light">Publicados</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-forest">
                    {counts.publicado}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-light">Redirects 301 diretos</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-honey">
                    {redirectAudit.totalRules}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-light">Cadeias / duplos</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-forest">
                    {redirectAudit.chains.length + redirectAudit.cycles.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-light">Removidos</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-ink-light">
                    {counts.removido}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-sans text-xs font-semibold text-ink">
                Volume mapeado por frente temática no arquivo ({ARCHIVE_SUMMARY.span})
              </h2>
              <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10 text-sm">
                {ARCHIVE_SUMMARY.topicCounts.map((topic) => (
                  <div
                    key={topic.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-ink">{topic.label}</dt>
                    <dd className="font-mono text-xs tabular-nums text-ink-light sm:text-sm">
                      {topic.count.toLocaleString("pt-BR")} URLs
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Interactive Audit Log / Archive Explorer */}
        <section
          aria-label="Explorador da amostra curada do acervo"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                Registro de curadoria ({archiveEntries.length} URLs em destaque)
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-light">
                Filtre por destino editorial, categoria ou pesquise pelo título e endereço original.
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-ink-light">
              {filteredEntries.length}{" "}
              {filteredEntries.length === 1 ? "registro visível" : "registros visíveis"}
            </p>
          </div>

          {/* Controls */}
          <div className="mb-8 flex flex-col gap-4 border-b border-ink/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-1"
              role="tablist"
              aria-label="Filtrar por situação editorial"
            >
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === option.value}
                  onClick={() => setStatusFilter(option.value)}
                  className={cn(
                    "whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                    statusFilter === option.value
                      ? "bg-forest text-paper"
                      : "bg-paper-soft text-ink-light hover:text-ink"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="acervo-category">
                Filtrar por categoria
              </label>
              <select
                id="acervo-category"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(
                    e.target.value as ArticleCategory | "Fora do foco" | "Todos"
                  )
                }
                className="h-10 border border-ink/15 bg-paper px-3 text-sm text-ink focus:border-forest focus:outline-none"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "Todos" ? "Todas as categorias" : cat}
                  </option>
                ))}
              </select>

              <div className="relative flex items-center border border-ink/15 bg-paper focus-within:border-forest">
                <Search
                  className="ml-3 h-4 w-4 shrink-0 text-ink-light"
                  aria-hidden="true"
                />
                <label className="sr-only" htmlFor="acervo-search">
                  Buscar no acervo
                </label>
                <input
                  id="acervo-search"
                  type="search"
                  placeholder="Buscar título ou slug..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-10 w-full bg-transparent px-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none sm:w-64"
                />
              </div>
            </div>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="border border-ink/10 bg-paper-soft/50 px-6 py-12 text-center">
              <p className="text-sm text-ink-light">
                Nenhum registro corresponde aos filtros selecionados.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/20 text-xs text-ink-light">
                    <th className="py-3 pr-4 font-medium">Artigo e slug original</th>
                    <th className="py-3 pr-4 font-medium">Categoria</th>
                    <th className="py-3 pr-4 font-medium">Ano</th>
                    <th className="py-3 pr-4 font-medium">Situação</th>
                    <th className="py-3 font-medium">Critério aplicado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {filteredEntries.map((entry) => {
                    const statusMeta = statusLabelMap[entry.status];
                    return (
                      <tr key={entry.slug} className="align-top">
                        <td className="py-4 pr-4">
                          {entry.targetSlug ? (
                            <Link
                              to={`/post/${entry.targetSlug}`}
                              className="group inline-flex items-baseline gap-1.5 font-serif text-base font-medium text-ink transition-colors hover:text-forest"
                            >
                              <span>{entry.title}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 translate-y-[1px] opacity-60 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <p className="font-serif text-base text-ink-light">
                              {entry.title}
                            </p>
                          )}
                          <p className="mt-1 break-all font-mono text-[11px] text-ink-light/85">
                            /{entry.slug}
                          </p>
                          {entry.status === "consolidado" && entry.targetSlug && (
                            <p className="mt-1 break-all font-mono text-[11px] text-forest">
                              → /post/{entry.targetSlug}
                            </p>
                          )}
                        </td>
                        <td className="py-4 pr-4 text-ink-light whitespace-nowrap">
                          {entry.category}
                        </td>
                        <td className="py-4 pr-4 font-mono text-xs tabular-nums text-ink-light">
                          {entry.year}
                        </td>
                        <td className={cn("py-4 pr-4 text-xs whitespace-nowrap", statusMeta.tone)}>
                          <div>{statusMeta.text}</div>
                          {entry.status === "consolidado" && (
                            <div className="mt-0.5 font-mono text-[10px] font-normal text-ink-light">
                              301 direto · 1 salto
                            </div>
                          )}
                        </td>
                        <td className="py-4 text-xs leading-relaxed text-ink-light max-w-sm">
                          {entry.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
