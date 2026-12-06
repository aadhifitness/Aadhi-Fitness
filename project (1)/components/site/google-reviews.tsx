'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Heart, Pause, Play, Star } from 'lucide-react'
import { business } from '@/lib/business'

export type Review = {
  reviewer: string
  profileInitials: string
  metadata: string
  dateLabel: string
  order: number
  likes?: number
  media?: string
  body: string
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex w-[320px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E5E2DB] bg-white p-6 shadow-[0_12px_30px_-14px_rgba(11,13,18,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#D6D3CD] hover:shadow-[0_18px_36px_-14px_rgba(11,13,18,0.14)] sm:w-[360px]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0B0D12] text-xs font-bold tracking-wider text-white"
              aria-hidden="true"
            >
              {review.profileInitials}
            </span>
            <div className="min-w-0">
              <strong className="block truncate text-sm font-bold text-[#111318]">
                {review.reviewer}
              </strong>
              <span className="block truncate text-[11px] text-[#5A606D]">{review.metadata}</span>
            </div>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E5E2DB] bg-[#FAF9F6] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5A606D]"
            aria-label="Google review"
          >
            <span className="text-[#C8232C]">G</span> Google
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-[#C5A467]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <span className="font-mono text-[10.5px] text-[#7A808D]">{review.dateLabel}</span>
        </div>

        <p className="mt-3.5 text-[13px] leading-relaxed text-[#2C313A]">{review.body}</p>
      </div>

      {(review.media || review.likes !== undefined) && (
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0EDE6] pt-3.5 text-[11px] text-[#5A606D]">
          {review.media ? (
            <span className="inline-flex items-center gap-1.5 truncate">
              <Camera className="size-3.5 shrink-0 text-[#C8232C]" aria-hidden="true" />
              <span className="truncate">{review.media}</span>
            </span>
          ) : (
            <span />
          )}
          {review.likes !== undefined && (
            <span className="inline-flex shrink-0 items-center gap-1 font-medium">
              <Heart className="size-3.5 text-[#C8232C]" aria-hidden="true" />
              {review.likes}
            </span>
          )}
        </div>
      )}
    </article>
  )
}

export default function GoogleReviews({ reviews }: { reviews: Review[] }) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [autoplay, setAutoplay] = useState(true)

  const move = (direction: -1 | 1) => {
    setAutoplay(false)
    viewportRef.current?.scrollBy({ left: direction * 380, behavior: 'smooth' })
  }

  if (reviews.length === 0) return null

  return (
    <section
      className="overflow-hidden border-t border-[#E5E2DB] bg-[#F2F0EC] py-20 sm:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8232C]">
              Member Stories
            </span>
            <h2
              id="reviews-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-5xl"
            >
              Real Experiences.{' '}
              <span className="font-serif font-normal italic text-[#C8232C]">Real Results.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A606D] sm:text-base">
              Hear what members in Iyer Bungalow, Madurai say about our Japanese-technology machines, coaching by Master Babuji, and daily atmosphere.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E2DB] bg-white px-4 py-2 text-xs font-semibold text-[#111318]">
              <div className="flex items-center gap-0.5 text-[#C5A467]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <span>{reviews.length} Club Excerpts</span>
            </div>

            <div className="flex items-center gap-2" aria-label="Review carousel controls">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous reviews"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#D6D3CD] bg-white text-[#111318] transition hover:border-[#111318] hover:bg-[#111318] hover:text-white"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next reviews"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#D6D3CD] bg-white text-[#111318] transition hover:border-[#111318] hover:bg-[#111318] hover:text-white"
              >
                <ArrowRight className="size-4" />
              </button>
              <button
                type="button"
                aria-pressed={!autoplay}
                onClick={() => setAutoplay((value) => !value)}
                aria-label={autoplay ? 'Pause automatic scroll' : 'Resume automatic scroll'}
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#D6D3CD] bg-white text-[#111318] transition hover:border-[#C8232C] hover:text-[#C8232C]"
              >
                {autoplay ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label="Member review carousel. Use the previous and next controls to navigate."
        className={`reviews-viewport mt-10 px-6 sm:px-8${paused ? ' reviews-paused' : ''}${
          !autoplay ? ' reviews-no-autoplay' : ''
        }`}
        aria-live="off"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
        }}
      >
        <div className="reviews-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
              {reviews.map((review) => (
                <ReviewCard key={`${copy}-${review.order}`} review={review} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-start justify-between gap-3 px-6 sm:flex-row sm:items-center sm:px-8">
        <a
          href={business.mapsSearchUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C8232C] transition hover:text-[#A91B23]"
        >
          Read more on Google Maps
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <span className="text-[11px] text-[#7A808D]">
          Review excerpts supplied by the club. Not live-synced.
        </span>
      </div>
    </section>
  )
}
