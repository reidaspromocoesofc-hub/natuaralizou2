import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Post } from "./pages/Post";
import { About } from "./pages/About";
import { Photography } from "./pages/Photography";
import { Meliponario } from "./pages/Meliponario";
import { Acervo } from "./pages/Acervo";
import { ScrollToTop } from "./components/ScrollToTop";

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
      </Routes>
    </BrowserRouter>
  );
}
