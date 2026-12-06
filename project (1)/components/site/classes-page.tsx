'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Clock3, Flame } from 'lucide-react'
import { programs } from '@/lib/site-data'
import { SitePhoto } from '@/components/site/site-image'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero, SectionHeading } from '@/components/site/shared-sections'

const categories = ['All', 'Strength', 'Cardio', 'Yoga', 'HIIT', 'Dance', 'Wellness'] as const

export function ClassesPage() {
  const [filter, setFilter] = useState<string>('All')
  const filtered = programs.filter((p) => filter === 'All' || p.category === filter)

  return (
    <>
      <PageHero page="classes" />

      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="MOVE YOUR WAY"
            title="Find a class that"
            emphasis="fits."
            description="Filter by training style to compare session durations, intensity, and coaching structure."
          />

          {/* Filter pills with counts */}
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter programmes by category"
          >
            {categories.map((category) => {
              const count =
                category === 'All'
                  ? programs.length
                  : programs.filter((p) => p.category === category).length
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-[#111318] bg-[#111318] text-white shadow-sm'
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

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E2DB] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/programs/${item.slug}`}
                  className="relative block h-60 overflow-hidden bg-[#0B0D12]"
                >
                  <SitePhoto
                    id={item.image}
                    alt={`${item.title} class`}
                    width={900}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-[#0B0D12]/25"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition group-hover:border-[#C8232C] group-hover:bg-[#C8232C]">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#5A606D]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="size-3.5 text-[#C8232C]" aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="size-3.5 text-[#C5A467]" aria-hidden="true" />
                      {item.intensity}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A606D] sm:text-[13px]">
                    {item.description}
                  </p>

                  <ul className="mt-4 flex flex-col gap-1.5 border-t border-[#F0EDE6] pt-4">
                    {item.highlights.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[11.5px] text-[#3D434E]"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-[#C8232C]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2.5 pt-2">
                    <Link
                      href={`/programs/${item.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-2.5 text-xs font-bold text-[#111318] transition hover:border-[#111318] hover:bg-[#111318] hover:text-white"
                    >
                      Details
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?program=${encodeURIComponent(item.slug)}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C8232C] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#A91B23]"
                    >
                      Book Trial
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CalloutBanner />
    </>
  )
}
