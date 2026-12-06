'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { galleryImages } from '@/lib/site-data'
import { SitePhoto } from '@/components/site/site-image'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero, SectionHeading } from '@/components/site/shared-sections'

const categories = ['All', 'Studio', 'Training', 'Classes'] as const

export function GalleryPage() {
  const [filter, setFilter] = useState<string>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filtered = galleryImages
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => filter === 'All' || item.category === filter)

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length))
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        )
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [activeIndex, filtered.length])

  function handleFilterChange(nextFilter: string) {
    setFilter(nextFilter)
    setActiveIndex(null)
  }

  return (
    <>
      <PageHero page="gallery" />

      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="INSIDE AADHI"
            title="Our fitness"
            emphasis="journey."
            description="Explore the gym floor, equipment stations, and high-spirit training moments."
          />

          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter gallery images"
          >
            {categories.map((category) => {
              const count =
                category === 'All'
                  ? galleryImages.length
                  : galleryImages.filter((item) => item.category === category).length
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilterChange(category)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#E5E2DB] bg-white text-[#3D434E] hover:border-[#111318]/40'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-[#FAF9F6] text-[#7A808D]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item, idx) => {
              const tall = filter === 'All' && idx % 5 === 0
              return (
                <button
                  key={item.originalIndex}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View larger: ${item.alt}`}
                  className={`group relative overflow-hidden rounded-2xl border border-[#E5E2DB] bg-[#0B0D12] text-left focus-visible:outline-offset-2 ${
                    tall ? 'sm:row-span-2' : ''
                  }`}
                >
                  <SitePhoto
                    id={item.image}
                    alt={item.alt}
                    width={1000}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/85 via-transparent to-transparent opacity-85 transition group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#C5A467]">
                        {item.category}
                      </span>
                      <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-white">
                        {item.alt}
                      </p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition group-hover:bg-[#C8232C] group-hover:border-[#C8232C]">
                      <Expand className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D12]/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between text-white">
              <span className="font-mono text-xs text-white/70">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filtered.length).padStart(2, '0')} · {activeItem.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <SitePhoto
                id={activeItem.image}
                alt={activeItem.alt}
                width={1600}
                fill
                eager
                className="object-contain"
              />
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-white/80 sm:text-sm">{activeItem.alt}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                  aria-label="Next image"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CalloutBanner />
    </>
  )
}
