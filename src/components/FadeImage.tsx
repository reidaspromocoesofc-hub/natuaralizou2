import { useState, useEffect, useRef } from "react";
import { Leaf } from "lucide-react";
import { cn } from "../lib/utils";

export function FadeImage({
  className,
  src,
  alt,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || "Imagem botânica"}
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-paper-soft text-forest/60",
          className
        )}
      >
        <Leaf className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        <span className="max-w-[16rem] px-4 text-center text-xs text-ink-light">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={cn(
        "transition-opacity duration-500 ease-out",
        isLoaded ? "opacity-100" : "opacity-0",
        className
      )}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
