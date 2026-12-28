import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { articles } from "../data/articles";
import { redirectRules } from "../data/redirects";
import { auditRedirects } from "../lib/redirects";
import { normalizeText } from "../lib/editorial";
import {
  RESTORATION_INVENTORY,
  restorationClusters,
  type RestorationPhase,
} from "../data/restauracaoPlan";
import { cn } from "../lib/utils";

const phaseTabs: Array<{ value: RestorationPhase | "todos"; label: string }> = [
  { value: "todos", label: "Todas as fases" },
  { value: "concluido", label: "Concluído" },
  { value: "fase-2-criar", label: "Fase 2 — Criar novos pilares" },
  { value: "fase-3-podar", label: "Fase 3 — Podar (404/410)" },
];

const phaseMeta: Record<RestorationPhase, { label: string; tone: string }> = {
  concluido: { label: "Concluído", tone: "text-forest font-semibold" },
  "fase-2-criar": { label: "Próximo lote", tone: "text-honey font-medium" },
  "fase-3-podar": { label: "Manter 404/410", tone: "text-ink-light font-medium" },
};

export function PlanoRestauracao() {
  const [phase, setPhase] = useState<RestorationPhase | "todos">("todos");
  const [query, setQuery] = useState("");

  const redirectAudit = useMemo(
    () =>
      auditRedirects(
        redirectRules,
        new Set(articles.map((article) => article.slug))
      ),
    []
  );

  const filteredClusters = useMemo(() => {
    const q = normalizeText(query);
    return restorationClusters.filter((item) => {
      if (phase !== "todos" && item.phase !== phase) return false;
      if (!q) return true;
      return normalizeText(`${item.topic} ${item.category} ${item.action} ${item.note}`).includes(q);
    });
  }, [phase, query]);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Plano completo de restauração (2020–2026)"
        description="Acompanhe o plano técnico em fases para restaurar as 3.000 URLs do Naturalizou com guias completos, redirecionamentos 301 diretos e limpeza 404/410 dentro das diretrizes do Google."
        path="/plano-restauracao"
      />
      <Header />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <p className="text-xs font-medium text-honey">
            Arquitetura Editorial &amp; SEO · 2020–2026
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Plano completo de restauração do Naturalizou
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-light">
            Em vez de despejar mais de 1.700 páginas rasas e repetidas de uma só vez — prática penalizada pelas políticas anti-spam do Google — cada endereço real do acervo foi classificado em um dos três destinos corretos: <strong className="text-ink">criar guia completo (700–1.000 palavras)</strong>, <strong className="text-ink">redirecionar em salto único (301)</strong> ou <strong className="text-ink">manter em 404/410</strong>.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-ink/15 py-8 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <dt className="text-xs text-ink-light">Capturas mapeadas</dt>
              <dd className="mt-1 font-mono text-2xl tabular-nums text-ink">
                {RESTORATION_INVENTORY.totalArchivedRows.toLocaleString("pt-BR")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-light">Slugs editoriais raiz</dt>
              <dd className="mt-1 font-mono text-2xl tabular-nums text-ink">
                {RESTORATION_INVENTORY.uniqueRootSlugs.toLocaleString("pt-BR")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-light">Pilares no ar</dt>
              <dd className="mt-1 font-mono text-2xl tabular-nums text-forest">
                {articles.length}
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
              <dt className="text-xs text-ink-light">Sistema / paginação</dt>
              <dd className="mt-1 font-mono text-2xl tabular-nums text-ink-light">
                {(RESTORATION_INVENTORY.nestedAndPaginationUrls + RESTORATION_INVENTORY.taxonomyAndSystemUrls).toLocaleString("pt-BR")}
              </dd>
            </div>
          </dl>
        </section>

        {/* Three rules of safe restoration */}
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-label="Regras aplicadas">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-ink/15 pt-5">
              <p className="font-mono text-xs text-forest">Regra 01 · Sem duplicação</p>
              <h2 className="mt-2 font-serif text-xl font-medium text-ink">
                Um assunto, um guia definitivo
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-light">
                Variações antigas do mesmo chá (como 27 URLs de camomila, erva-doce e melissa) apontam direto em 1 único salto 301 para seu artigo pilar revisado.
              </p>
            </div>
            <div className="border-t border-ink/15 pt-5">
              <p className="font-mono text-xs text-honey">Regra 02 · Rigor botânico</p>
              <h2 className="mt-2 font-serif text-xl font-medium text-ink">
                Espécie diferente vira página própria
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-light">
                Nunca redirecionamos assuntos distintos apenas para encher métrica: <em>canela-de-velho</em>, <em>orquídeas</em> e <em>cerca-viva de hibisco</em> ficam reservados como novos artigos da Fase 2.
              </p>
            </div>
            <div className="border-t border-ink/15 pt-5">
              <p className="font-mono text-xs text-ink-light">Regra 03 · 404 honesto</p>
              <h2 className="mt-2 font-serif text-xl font-medium text-ink">
                Fora do foco recebe 404 com noindex
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-light">
                Pautas antigas sobre inteligência artificial, moda ou papelaria não são redirecionadas à Home — abrem a página 404 limpa com busca e sugestões úteis.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive cluster roadmap */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-label="Matriz de restauração por tema">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filtrar por fase">
              {phaseTabs.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={phase === tab.value}
                  onClick={() => setPhase(tab.value)}
                  className={cn(
                    "whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                    phase === tab.value
                      ? "bg-forest text-paper"
                      : "bg-paper-soft text-ink-light hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex items-center border border-ink/15 bg-paper focus-within:border-forest">
              <Search className="ml-3 h-4 w-4 shrink-0 text-ink-light" aria-hidden="true" />
              <label htmlFor="plan-search" className="sr-only">
                Buscar cluster no plano
              </label>
              <input
                id="plan-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar planta ou tema..."
                className="h-10 w-full bg-transparent px-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none sm:w-64"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/20 text-xs text-ink-light">
                  <th className="py-3 pr-4 font-medium">Grupo temático</th>
                  <th className="py-3 pr-4 font-medium">Categoria</th>
                  <th className="py-3 pr-4 font-medium">URLs reais</th>
                  <th className="py-3 pr-4 font-medium">Situação</th>
                  <th className="py-3 pr-4 font-medium">Decisão editorial</th>
                  <th className="py-3 font-medium">Justificativa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredClusters.map((item) => {
                  const meta = phaseMeta[item.phase];
                  return (
                    <tr key={item.id} className="align-top">
                      <td className="py-4 pr-4 max-w-sm">
                        {item.targetPath ? (
                          <Link
                            to={item.targetPath}
                            className="group inline-flex items-baseline gap-1.5 font-serif text-base font-medium text-ink transition-colors hover:text-forest"
                          >
                            <span>{item.topic}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 translate-y-[1px] opacity-60 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ) : (
                          <p className="font-serif text-base text-ink">{item.topic}</p>
                        )}
                      </td>
                      <td className="py-4 pr-4 text-ink-light whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-4 pr-4 font-mono text-xs tabular-nums text-ink whitespace-nowrap">
                        {item.archivedUrls.toLocaleString("pt-BR")}
                      </td>
                      <td className={cn("py-4 pr-4 text-xs whitespace-nowrap", meta.tone)}>
                        <span className="inline-flex items-center gap-1.5">
                          {item.phase === "concluido" && (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {meta.label}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-xs font-medium text-ink whitespace-nowrap">
                        {item.action}
                      </td>
                      <td className="py-4 text-xs leading-relaxed text-ink-light max-w-xs">
                        {item.note}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-8">
            <p className="text-sm text-ink-light">
              Quer auditar cada URL antiga redirecionada individualmente?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/acervo"
                className="inline-flex h-10 items-center gap-2 bg-forest px-5 text-xs font-medium text-paper transition-colors hover:bg-forest-soft"
              >
                Abrir mapa de {redirectAudit.totalRules} redirects 301
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/404-exemplo"
                className="inline-flex h-10 items-center border border-ink/20 px-5 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest"
              >
                Visualizar página 404
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
