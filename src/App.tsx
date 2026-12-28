import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { Home } from "./pages/Home";
import { Post } from "./pages/Post";
import { About } from "./pages/About";
import { Photography } from "./pages/Photography";
import { Meliponario } from "./pages/Meliponario";
import { Acervo } from "./pages/Acervo";
import { PlanoRestauracao } from "./pages/PlanoRestauracao";
import { NotFound } from "./pages/NotFound";
import { ScrollToTop } from "./components/ScrollToTop";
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

  return <NotFound />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/plano-restauracao" element={<PlanoRestauracao />} />
        <Route path="/meliponario" element={<Meliponario />} />
        <Route path="/galeria" element={<Photography />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/post/:slug" element={<Post />} />
        <Route path="/404" element={<NotFound />} />
        {/* Friendly legacy aliases */}
        <Route path="/photography" element={<Photography />} />
        <Route path="/about" element={<About />} />
        {/* Single-hop redirect for archived root-level WordPress URLs */}
        <Route path="/:slug" element={<LegacySlugRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
