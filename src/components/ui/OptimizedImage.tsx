import { useState } from 'react'
import photoSizes from '../../config/photo-sizes.json'

type OptimizedImageProps = {
  src: string
  fallback: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  /** How wide the photo appears on screen, so phones can download a smaller file. */
  sizes?: string
}

type PhotoSize = { width: number; height: number; widths: number[] }

function photoAttributes(src: string) {
  const name = src.match(/^\/images\/photos\/([\w-]+)\.webp$/)?.[1]
  const size = name ? (photoSizes as Record<string, PhotoSize>)[name] : undefined
  if (!size) return {}

  return {
    width: size.width,
    height: size.height,
    srcSet: [
      ...size.widths.map((width) => `/images/photos/${name}-${width}.webp ${width}w`),
      `${src} ${size.width}w`,
    ].join(', '),
  }
}

export function OptimizedImage({
  src,
  fallback,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  sizes = '(min-width: 900px) 50vw, 100vw',
}: OptimizedImageProps) {
  const [failed, setFailed] = useState(false)
  const currentSrc = failed ? fallback : src
  const attributes = photoAttributes(currentSrc)

  return (
    <img
      {...attributes}
      sizes={attributes.srcSet ? sizes : undefined}
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
    />
  )
}
