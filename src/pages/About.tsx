import { Link } from "react-router-dom";
import { Bookmark, Trash2 } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { articles, defaultAuthor } from "../data/articles";
import { formatBrazilianDate } from "../lib/editorial";
import { useBookmarks } from "../lib/useBookmarks";
import { FadeImage } from "../components/FadeImage";

const editorialPolicies = [
  {
    title: "Princípios de publicação",
    description:
      "Conteúdo informativo e independente voltado à saúde natural, fitoterapia popular, jardinagem e conservação de abelhas nativas brasileiras.",
  },
  {
    title: "Política de correções",
    description:
      "Informações botânicas, receitas ou nomes científicos revisados são atualizados com registro claro para manter a precisão editorial.",
  },
  {
    title: "Privacidade e transparência",
    description:
      "Os artigos salvos no seu caderno ficam armazenados apenas no navegador local deste dispositivo, sem rastreamento invasivo.",
  },
];

export function About() {
  const { savedSlugs, toggleBookmark } = useBookmarks();
  const savedArticles = articles.filter((a) => savedSlugs.includes(a.slug));

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Sobre o Naturalizou e transparência editorial"
        description="Conheça a linha editorial do Naturalizou, seu caderno de artigos salvos localmente e os princípios de revisão e privacidade."
        path="/sobre"
      />
      <Header />

      <main className="flex-1">
        <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden bg-paper-soft">
                <FadeImage
                  src={defaultAuthor.avatar}
                  alt="Cultivo de ervas medicinais e alecrim na estufa do Naturalizou"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 font-serif text-xs italic text-ink-light">
                Cultivo de mudas aromáticas e plantas forrageiras para jardins urbanos.
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-honey">Sobre o Naturalizou</p>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
                Saúde natural, plantas, paisagismo e abelhas sem ferrão
              </h1>
              <p className="mt-6 font-serif text-xl italic leading-relaxed text-ink">
                {defaultAuthor.bio}
              </p>

              <div className="mt-6 flex flex-col gap-5 text-base leading-[1.8] text-ink-light">
                <p>
                  A edição do Naturalizou acompanha iniciativas de conservação no Espírito Santo e em todo o Brasil — como a valorização da própolis e geoprópolis das abelhas nativas sem ferrão, projetos comunitários e o fortalecimento do paisagismo sustentável.
                </p>
                <p>
                  Aqui você encontra receitas caseiras de chás, pomadas e xaropes, guias de espécies nativas (incluindo a <em>Melipona capixaba</em>, a jataí e a mandaçaia) e cronogramas práticos para manter o jardim florido o ano inteiro.
                </p>
              </div>

              <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/15 text-sm">
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="text-ink-light">Redação</dt>
                  <dd className="font-medium text-ink">{defaultAuthor.name} e equipe Naturalizou</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="text-ink-light">Contato</dt>
                  <dd className="font-medium text-ink">{defaultAuthor.email}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="text-ink-light">Facebook</dt>
                  <dd>
                    <a
                      href={defaultAuthor.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-forest underline underline-offset-4 hover:text-honey"
                    >
                      @Naturalizouofc
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Personal Saved Notebook (localStorage) */}
          <section
            aria-label="Caderno salvo"
            className="mt-20 border-t border-ink/15 pt-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  <Bookmark className="h-5 w-5 text-forest" aria-hidden="true" />
                  Seu caderno salvo
                </h2>
                <p className="mt-1 text-sm text-ink-light">
                  Artigos e receitas guardados neste navegador para consultar depois.
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-ink-light">
                {savedArticles.length} {savedArticles.length === 1 ? "item" : "itens"}
              </span>
            </div>

            {savedArticles.length === 0 ? (
              <div className="border border-ink/10 bg-paper-soft/50 p-8 text-center">
                <p className="text-sm text-ink-light">
                  Você ainda não salvou nenhum caderno. Abra uma receita ou guia e clique em &ldquo;Salvar no caderno&rdquo;.
                </p>
                <Link
                  to="/"
                  className="mt-4 inline-block text-sm font-medium text-forest underline underline-offset-4 hover:text-honey"
                >
                  Explorar publicações
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-ink/10 border-y border-ink/15">
                {savedArticles.map((article) => (
                  <li
                    key={article.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs text-ink-light">
                        <span className="text-honey font-medium">{article.category}</span>
                        {" · "}
                        {formatBrazilianDate(article.isoDate)}
                      </p>
                      <Link
                        to={`/post/${article.slug}`}
                        className="mt-1 block font-serif text-xl text-ink transition-colors hover:text-forest"
                      >
                        {article.title}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(article.slug)}
                      aria-label={`Remover '${article.title}' do caderno`}
                      className="inline-flex h-9 w-fit items-center gap-1.5 border border-ink/15 px-3 text-xs text-ink-light transition-colors hover:border-ink hover:text-ink cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remover
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Editorial Transparency section mirroring real naturalizou.com.br footer */}
          <section
            id="transparencia"
            aria-label="Transparência editorial"
            className="mt-20 border-t border-ink/15 pt-12"
          >
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              Transparência editorial
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {editorialPolicies.map((policy) => (
                <div key={policy.title} className="border-t border-ink/15 pt-4">
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {policy.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-light">
                    {policy.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
