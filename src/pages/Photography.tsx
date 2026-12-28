import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { Lightbox } from "../components/Lightbox";
import { FadeImage } from "../components/FadeImage";
import { galleryPhotos } from "../data/articles";
import { cn } from "../lib/utils";

export function Photography() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Galeria botânica"
        description="Registros fotográficos do meliponário, infusões, receitas naturais e jardins regenerativos do Naturalizou."
        path="/galeria"
      />
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <p className="text-xs font-medium text-honey">Caderno Visual</p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Galeria botânica
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-light">
            Registros do meliponário, das infusões matinais, dos preparos de bancada e das camadas do jardim regenerativo ao longo das estações.
          </p>
        </div>

        <section
          aria-label="Fotografias do jardim e receitas"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo, idx) => (
              <figure
                key={photo.caption}
                className={cn(
                  "flex flex-col gap-3",
                  photo.aspect === "wide" && "md:col-span-2 lg:col-span-2"
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Ampliar foto: ${photo.caption}`}
                  className="group block w-full overflow-hidden bg-paper-soft cursor-zoom-in"
                >
                  <FadeImage
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={cn(
                      "w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                      photo.aspect === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"
                    )}
                  />
                </button>
                <figcaption className="flex flex-col gap-0.5 text-sm">
                  <span className="font-serif italic text-ink">{photo.caption}</span>
                  <span className="text-xs text-ink-light">{photo.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <Lightbox
        isOpen={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        src={selectedIndex !== null ? galleryPhotos[selectedIndex].src : ""}
        alt={selectedIndex !== null ? galleryPhotos[selectedIndex].alt : ""}
        caption={selectedIndex !== null ? galleryPhotos[selectedIndex].caption : ""}
      />
    </div>
  );
}
