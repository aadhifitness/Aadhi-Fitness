import Image from 'next/image'
import { imageUrl } from '@/lib/site-data'

interface SitePhotoProps {
  id: string
  alt: string
  width?: number
  height?: number
  className?: string
  fill?: boolean
  eager?: boolean
}

export function SitePhoto({
  id,
  alt,
  width = 1000,
  height = 700,
  className = '',
  fill = false,
  eager = false,
}: SitePhotoProps) {
  const src = imageUrl(id, width)

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        loading={eager ? 'eager' : undefined}
        className={className}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      loading={eager ? 'eager' : undefined}
      className={className}
    />
  )
}
