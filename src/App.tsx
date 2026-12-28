import { BrowserRouter, Routes, Route, Navigate, useParams, Link } from "react-router-dom";
import { Home } from "./pages/Home";
import { Post } from "./pages/Post";
import { About } from "./pages/About";
import { Photography } from "./pages/Photography";
import { Meliponario } from "./pages/Meliponario";
import { Acervo } from "./pages/Acervo";
import { ScrollToTop } from "./components/ScrollToTop";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SeoHead } from "./components/SeoHead";
import { redirectRules } from "./data/redirects";
import { resolveRedirectTarget } from "./lib/redirects";
import { articles } from "./data/articles";

function LegacySlugRedirect() {
  const { slug } = useParams<{ slug: string }>();
  if (slug) {
    const redirectTarget = resolveRedirectTarget(slug, redirectRules);
    if (redirectTarget) {
      return <Navigate to={`/post/${redirectTarget}`} replace />;
    }
    const directArticle = articles.find((a) => a.slug === slug);
    if (directArticle) {
      return <Navigate to={`/post/${directArticle.slug}`} replace />;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Página não encontrada — Naturalizou"
        description="Este endereço antigo não faz mais parte do portal ou foi removido durante a curadoria editorial."
        path={`/${slug ?? ""}`}
      />
      <Header />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-honey">Erro 404 · Conteúdo arquivado</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
          Endereço não encontrado
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-light">
          Algumas páginas antigas do acervo (2020–2026) foram removidas ou consolidadas em guias completos para manter o foco em chás, receitas naturais, paisagismo e abelhas sem ferrão.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex h-11 items-center bg-forest px-6 text-sm font-medium text-paper transition-colors hover:bg-forest-soft"
          >
            Voltar ao início
          </Link>
          <Link
            to="/acervo"
            className="inline-flex h-11 items-center border border-ink/20 px-6 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest"
          >
            Consultar acervo histórico
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/meliponario" element={<Meliponario />} />
        <Route path="/galeria" element={<Photography />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/post/:slug" element={<Post />} />
        {/* Friendly legacy aliases */}
        <Route path="/photography" element={<Photography />} />
        <Route path="/about" element={<About />} />
        {/* Single-hop redirect for archived root-level WordPress URLs */}
        <Route path="/:slug" element={<LegacySlugRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
