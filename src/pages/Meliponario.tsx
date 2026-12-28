import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { beeSpecies, pasturePlants, resourceLabels } from "../data/meliponario";
import {
  filterPasturePlants,
  type FloralResource,
  type PasturePlantFilterable,
} from "../lib/editorial";
import { cn } from "../lib/utils";

const resourceOptions: Array<FloralResource | "todos"> = [
  "todos",
  "nectar",
  "polen",
  "resina",
];

const stratumOptions: Array<PasturePlantFilterable["stratum"] | "Todos"> = [
  "Todos",
  "Herbácea",
  "Arbusto",
  "Trepadeira",
  "Árvore",
];

export function Meliponario() {
  const [resource, setResource] = useState<FloralResource | "todos">("todos");
  const [stratum, setStratum] = useState<PasturePlantFilterable["stratum"] | "Todos">("Todos");

  const visiblePlants = filterPasturePlants(pasturePlants, resource, stratum);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Abelhas sem ferrão e pasto meliponícola"
        description="Compare seis espécies brasileiras de abelhas nativas sem ferrão e filtre plantas por néctar, pólen, resina e porte para planejar o jardim."
        path="/meliponario"
      />
      <Header />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <p className="text-xs font-medium text-honey">
            Meliponicultura & Pasto Meliponícola
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Guia das abelhas sem ferrão e flora de sustento
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-light">
            Conheça {beeSpecies.length} espécies nativas criadas de forma responsável no Brasil e monte um calendário de plantas que oferece néctar, pólen e resina durante todo o ano.
          </p>
        </section>

        {/* Species Directory */}
        <section
          aria-label="Espécies de abelhas nativas sem ferrão"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="mb-8 border-b border-ink/10 pb-3">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              Principais espécies para estudo e manejo doméstico
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {beeSpecies.map((bee) => (
              <article
                key={bee.id}
                className="flex h-full flex-col border-t border-ink/20 pt-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {bee.popularName}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-honey">
                    {bee.sizeMm}
                  </span>
                </div>
                <p className="mt-0.5 font-serif text-sm italic text-ink-light">
                  {bee.scientificName}
                </p>
                <p className="mb-6 mt-4 text-sm leading-relaxed text-ink-light">
                  {bee.summary}
                </p>
                <dl className="mt-auto divide-y divide-ink/10 border-t border-ink/10 text-xs">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-ink-light">Caixa racional</dt>
                    <dd className="font-mono tabular-nums text-ink">{bee.boxModel}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-ink-light">Raio de voo</dt>
                    <dd className="font-mono tabular-nums text-ink">{bee.flightRadius}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-ink-light">Regiões</dt>
                    <dd className="text-right text-ink">{bee.regions}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-ink-light">Mel</dt>
                    <dd className="text-right text-ink">{bee.honeyProfile}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* Filterable Pasto Meliponícola */}
        <section
          aria-label="Inventário de plantas para pasto meliponícola"
          className="border-t border-ink/10 bg-paper-soft/50 py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Plantas para pasto meliponícola
                </h2>
                <p className="mt-2 max-w-xl text-sm text-ink-light">
                  Filtre por tipo de recurso coletado pelas abelhas e pelo porte da planta no paisagismo.
                </p>
              </div>
              <p className="font-mono text-xs tabular-nums text-ink-light">
                {visiblePlants.length} {visiblePlants.length === 1 ? "planta listada" : "plantas listadas"}
              </p>
            </div>

            <div className="mb-8 flex flex-col gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filtrar por recurso floral">
                {resourceOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={resource === opt}
                    onClick={() => setResource(opt)}
                    className={cn(
                      "whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                      resource === opt
                        ? "bg-forest text-paper"
                        : "bg-paper text-ink-light hover:text-ink"
                    )}
                  >
                    {resourceLabels[opt]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filtrar por porte da planta">
                {stratumOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={stratum === opt}
                    onClick={() => setStratum(opt)}
                    className={cn(
                      "whitespace-nowrap border-b-2 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                      stratum === opt
                        ? "border-honey text-ink"
                        : "border-transparent text-ink-light hover:text-ink"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {visiblePlants.length === 0 ? (
              <p className="py-12 text-center text-sm text-ink-light">
                Nenhuma planta combina exatamente esses dois filtros.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/20 text-xs text-ink-light">
                      <th className="py-3 pr-4 font-medium">Planta</th>
                      <th className="py-3 pr-4 font-medium">Porte</th>
                      <th className="py-3 pr-4 font-medium">Recursos</th>
                      <th className="py-3 pr-4 font-medium">Floração</th>
                      <th className="py-3 font-medium">Observação no jardim</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {visiblePlants.map((plant) => (
                      <tr key={plant.id} className="align-top">
                        <td className="py-4 pr-4">
                          <div className="font-medium text-ink">
                            {plant.popularName}
                            {plant.isNative && (
                              <span className="ml-1.5 text-xs font-normal text-forest">
                                · Nativa
                              </span>
                            )}
                          </div>
                          <div className="font-serif text-xs italic text-ink-light">
                            {plant.scientificName}
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-ink-light">{plant.stratum}</td>
                        <td className="py-4 pr-4 text-ink">
                          {plant.resources
                            .map((r) => resourceLabels[r])
                            .join(" · ")}
                        </td>
                        <td className="py-4 pr-4 font-mono text-xs tabular-nums text-ink-light">
                          {plant.floweringMonths}
                        </td>
                        <td className="py-4 text-ink-light">{plant.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
