import { Link, useLocation } from "react-router-dom";
import { Search, Menu } from "lucide-react";
import { useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { SearchOverlay } from "./SearchOverlay";
import { cn } from "../lib/utils";

const navItems = [
  { label: "Início", to: "/" },
  { label: "Acervo", to: "/acervo" },
  { label: "Abelhas", to: "/meliponario" },
  { label: "Galeria", to: "/galeria" },
  { label: "Sobre", to: "/sobre" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark only */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-forest transition-opacity hover:opacity-80"
          >
            Naturalizou
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => {
              const isActive =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className={cn(
                    "whitespace-nowrap shrink-0 border-b py-1 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "border-forest text-forest"
                      : "border-transparent text-ink-light hover:border-ink/30 hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Buscar) + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Buscar artigos e receitas"
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 border border-ink/15 bg-paper px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-paper cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Buscar</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              className="inline-flex h-10 w-10 items-center justify-center text-ink md:hidden cursor-pointer hover:text-forest transition-colors"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
