interface QuoteEmbedProps {
  quote: string;
  author?: string;
  source?: string;
}

export function QuoteEmbed({ quote, author, source }: QuoteEmbedProps) {
  return (
    <blockquote className="my-14 border-y border-ink/15 py-10 text-center">
      <p className="mx-auto max-w-2xl font-serif text-2xl italic leading-relaxed text-ink sm:text-3xl">
        &ldquo;{quote}&rdquo;
      </p>
      {(author || source) && (
        <footer className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-ink-light">
          {author && <span className="font-medium text-ink">{author}</span>}
          {author && source && <span aria-hidden="true">·</span>}
          {source && <cite className="italic">{source}</cite>}
        </footer>
      )}
    </blockquote>
  );
}
