import Image from "next/image";

interface PhotoProps { src?: string; alt: string; width: number; height: number; priority?: boolean; className?: string; sizes?: string; caption?: string }

/**
 * Renders a licensed photograph. If no approved photo is supplied yet, shows a neutral,
 * clearly-labelled placeholder (no fake imagery). Register every real photo in docs/IMAGE_LICENSES.md.
 */
export function Photo({ src, alt, width, height, priority, className = "", sizes = "(min-width: 1024px) 50vw, 100vw", caption }: PhotoProps) {
  return (
    <figure className={className}>
      {src ? (
        <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} className="h-auto w-full rounded-xl object-cover" />
      ) : (
        <div role="img" aria-label={`Photo placeholder: ${alt}`} style={{ aspectRatio: `${width} / ${height}` }} className="flex w-full items-end rounded-xl border border-line bg-surface p-4 text-xs text-muted">
          Photograph pending — {alt}
        </div>
      )}
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
