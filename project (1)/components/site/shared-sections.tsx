import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { pageHeroMeta, programs, type PageName } from '@/lib/site-data'
import { SitePhoto } from '@/components/site/site-image'

export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  align = 'center',
  dark = false,
}: {
  eyebrow: string
  title: string
  emphasis?: string
  description?: string
  align?: 'center' | 'left'
  dark?: boolean
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span
        className={`font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${
          dark ? 'text-[#C5A467]' : 'text-[#C8232C]'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl ${
          dark ? 'text-white' : 'text-[#111318]'
        }`}
      >
        {title}
        {emphasis && (
          <>
            {' '}
            <span
              className={`font-serif font-normal italic ${
                dark ? 'text-[#C5A467]' : 'text-[#C8232C]'
              }`}
            >
              {emphasis}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-sm leading-relaxed sm:text-base ${
            dark ? 'text-white/70' : 'text-[#5A606D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export function PageHero({ page }: { page: PageName }) {
  const data = pageHeroMeta[page]
  const breadcrumbLabel =
    page === 'about'
      ? 'About Us'
      : page === 'classes'
        ? 'Classes'
        : page === 'trainers'
          ? 'Trainers'
          : page === 'membership'
            ? 'Membership'
            : page === 'gallery'
              ? 'Gallery'
              : 'Contact Us'

  return (
    <section className="relative flex min-h-[320px] items-center overflow-hidden bg-[#0B0D12] text-white sm:min-h-[380px]">
      <SitePhoto
        id={data.image}
        alt={`${breadcrumbLabel} at Aadhi Fitness Club`}
        width={1600}
        fill
        eager
        className="object-cover object-center opacity-50"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B0D12] via-[#0B0D12]/85 to-[#0B0D12]/35"
        aria-hidden="true"
      />
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <nav className="mb-5 flex items-center gap-2 text-xs text-white/60" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-white">{breadcrumbLabel}</span>
        </nav>

        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
          {data.eyebrow}
        </span>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {data.title}{' '}
          {data.emphasis && (
            <span className="font-serif font-normal italic text-[#C5A467]">{data.emphasis}</span>
          )}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
          {data.subtitle}
        </p>
      </div>
    </section>
  )
}

export function ProgramCardsGrid({
  featured = false,
  excludeSlug,
}: {
  featured?: boolean
  excludeSlug?: string
}) {
  const pool = excludeSlug ? programs.filter((item) => item.slug !== excludeSlug) : programs
  const shown = featured ? pool.slice(0, 4) : pool

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map((item, index) => (
        <Link
          key={item.slug}
          href={`/programs/${item.slug}`}
          className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E2DB] bg-[#0B0D12] p-5 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[380px]"
        >
          <SitePhoto
            id={item.image}
            alt={`${item.title} fitness session`}
            width={900}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/45 to-[#0B0D12]/30 transition duration-300 group-hover:via-[#0B0D12]/55"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white/90 backdrop-blur-md">
              {String(index + 1).padStart(2, '0')} / {item.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
              <Clock3 className="size-3 text-[#C5A467]" aria-hidden="true" />
              {item.duration}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-white">{item.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75">
                {item.tagline}
              </p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition duration-300 group-hover:border-[#C8232C] group-hover:bg-[#C8232C]">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export function ExploreProgramsLink() {
  return (
    <Link
      href="/classes"
      className="inline-flex items-center gap-2 rounded-full border border-[#D6D3CD] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111318] transition hover:border-[#111318] hover:bg-[#111318] hover:text-white"
    >
      Explore all 6 programmes
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}
