import { useState } from "react";
import { Lightbox } from "./Lightbox";
import { FadeImage } from "./FadeImage";

interface ImageEmbedProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
}

export function ImageEmbed({ src, alt, caption, figureNumber }: ImageEmbedProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <figure className="my-12">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          aria-label={`Ampliar imagem: ${alt}`}
          className="group block w-full overflow-hidden bg-paper-soft cursor-zoom-in"
        >
          <FadeImage
            src={src}
            alt={alt}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            loading="lazy"
          />
        </button>
        {caption && (
          <figcaption className="mt-3 flex flex-wrap items-baseline gap-2 font-serif text-xs italic text-ink-light sm:text-sm">
            {figureNumber && (
              <span className="not-italic font-mono text-xs text-forest">
                {figureNumber}
              </span>
            )}
            <span>{caption}</span>
          </figcaption>
        )}
      </figure>

      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        src={src}
        alt={alt}
        caption={caption}
      />
    </>
  );
}
