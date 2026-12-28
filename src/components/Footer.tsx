import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-paper-soft/60 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="flex flex-col gap-3 md:col-span-1">
            <span className="font-serif text-xl font-semibold tracking-tight text-forest">
              Naturalizou
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-ink-light">
              Saúde e bem-estar através de chás, receitas naturais, paisagismo sustentável e meliponicultura.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-sans text-xs font-semibold text-ink">
              Links rápidos
            </h3>
            <nav aria-label="Links rápidos" className="flex flex-col gap-2">
              <Link
                to="/"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Início e artigos
              </Link>
              <Link
                to="/acervo"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Acervo histórico
              </Link>
              <Link
                to="/plano-restauracao"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Plano de restauração
              </Link>
              <Link
                to="/meliponario"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Meliponicultura
              </Link>
              <Link
                to="/galeria"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Galeria botânica
              </Link>
              <Link
                to="/sobre"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Sobre nós
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-sans text-xs font-semibold text-ink">
              Transparência
            </h3>
            <nav aria-label="Transparência editorial" className="flex flex-col gap-2">
              <Link
                to="/sobre#transparencia"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Princípios de publicação
              </Link>
              <Link
                to="/sobre#transparencia"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Política de correções
              </Link>
              <Link
                to="/sobre#transparencia"
                className="w-fit text-sm text-ink-light transition-colors hover:text-forest"
              >
                Política de privacidade
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-sans text-xs font-semibold text-ink">
              Contatos
            </h3>
            <div className="flex flex-col gap-2 text-sm text-ink-light">
              <a
                href="mailto:contato@naturalizou.com.br"
                className="w-fit transition-colors hover:text-forest"
              >
                contato@naturalizou.com.br
              </a>
              <a
                href="https://www.facebook.com/Naturalizouofc"
                target="_blank"
                rel="noreferrer"
                className="w-fit transition-colors hover:text-forest"
              >
                Facebook · @Naturalizouofc
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-light sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Naturalizou. Todos os direitos reservados.</p>
          <p className="max-w-lg sm:text-right">
            Conteúdo informativo baseado em referências do arquivo Naturalizou, Embrapa, RENISUS e Farmacopeia Brasileira.
          </p>
        </div>
      </div>
    </footer>
  );
}
