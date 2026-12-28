import { Link } from "react-router-dom";
import type { Author } from "../data/articles";
import { FadeImage } from "./FadeImage";

interface AuthorInfoProps {
  author: Author;
}

export function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <div className="mt-20 border-t border-ink/10 pt-10">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="h-20 w-20 shrink-0 overflow-hidden bg-paper-soft">
          <FadeImage
            src={author.avatar}
            alt={author.name}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs text-ink-light">Escrito por</p>
          <h3 className="font-serif text-2xl font-medium text-ink">
            {author.name}
          </h3>
          <p className="max-w-xl text-sm leading-relaxed text-ink-light">
            {author.bio}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-forest">
            <Link to="/sobre" className="underline underline-offset-4 hover:text-honey transition-colors">
              Sobre o Naturalizou
            </Link>
            <span aria-hidden="true" className="text-ink/25">·</span>
            <a
              href={author.facebook}
              target="_blank"
              rel="noreferrer"
              className="text-ink-light hover:text-forest transition-colors"
            >
              Facebook @Naturalizouofc
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
