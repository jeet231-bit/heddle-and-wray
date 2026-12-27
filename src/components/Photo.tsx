import { photos, type PhotoName } from '../photos'

/** File names and sizes for one photo, in the form srcset needs. */
export const srcSet = (name: PhotoName, type: 'avif' | 'webp') => photos[name].widths.map((w) => `/photos/${name}-${w}.${type} ${w}w`).join(', ')

/** Fills its box. `sizes` says how wide that box is, so phones download small files. */
export function Photo({ name, sizes, className = '', eager = false }: { name: PhotoName; sizes: string; className?: string; eager?: boolean }) {
  const { alt, width, height, widths } = photos[name]
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <img
        src={`/photos/${name}-${widths[1]}.webp`}
        srcSet={srcSet(name, 'webp')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    </picture>
  )
}
