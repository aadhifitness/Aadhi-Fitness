import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock3, Dumbbell, Flame, UsersRound } from 'lucide-react'
import { programs } from '@/lib/site-data'
import { SitePhoto } from '@/components/site/site-image'
import { CalloutBanner } from '@/components/site/callout-banner'
import { ProgramCardsGrid, SectionHeading } from '@/components/site/shared-sections'

export function ProgramDetailPage({ slug }: { slug: string }) {
  const item = programs.find((p) => p.slug === slug)

  if (!item) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-6 py-20">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C8232C]">
          404 / PROGRAMME
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318]">
          Programme not found
        </h1>
        <p className="mt-3 text-sm text-[#5A606D]">
          Explore our current coached programmes and find a session that suits your schedule.
        </p>
        <Link
          href="/classes"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8232C] px-6 py-3 text-xs font-bold text-white"
        >
          View All Classes
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#0B0D12] text-white sm:min-h-[480px]">
        <SitePhoto
          id={item.image}
          alt={`${item.title} session at Aadhi Fitness Club`}
          width={1600}
          fill
          eager
          className="object-cover opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D12] via-[#0B0D12]/85 to-[#0B0D12]/35"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-16 sm:px-8">
          <nav className="mb-5 flex items-center gap-2 text-xs text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/classes" className="transition hover:text-white">
              Classes
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{item.title}</span>
          </nav>

          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
            PROGRAMME / {item.category.toUpperCase()}
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {item.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/contact?program=${encodeURIComponent(item.slug)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#C8232C] px-7 py-3.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#A91B23]"
            >
              Book a Trial Session
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Main Details + Telemetry Aside */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8232C]">
              THE APPROACH
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              Training that meets you where you are.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A606D] sm:text-base">
              {item.idealFor} Talk with our coaches before your first workout so we can note your experience level and tailor resistance, tempo, or mobility cues accordingly.
            </p>

            {/* Highlights */}
            <div className="mt-8 rounded-2xl border border-[#E5E2DB] bg-white p-6 sm:p-7">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#111318]">
                Key Programme Highlights
              </h3>
              <ul className="mt-4 grid gap-3">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#2C313A]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#C8232C]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Session Flow */}
            <div className="mt-8">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#111318]">
                Typical Session Structure
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {item.sessionFlow.map((block) => (
                  <div
                    key={block.phase}
                    className="rounded-2xl border border-[#E5E2DB] bg-white p-5"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8232C]">
                      {block.phase}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#5A606D]">{block.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-[#1E232E] bg-[#0B0D12] p-7 text-white shadow-xl lg:sticky lg:top-28 lg:col-span-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
              SESSION SNAPSHOT
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-white">{item.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/70">{item.tagline}</p>

            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-center justify-between py-3.5 text-xs">
                <dt className="flex items-center gap-2 text-white/65">
                  <Clock3 className="size-4 text-[#C5A467]" aria-hidden="true" />
                  Typical Duration
                </dt>
                <dd className="font-bold text-white">{item.duration}</dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-xs">
                <dt className="flex items-center gap-2 text-white/65">
                  <UsersRound className="size-4 text-[#C5A467]" aria-hidden="true" />
                  Suitable For
                </dt>
                <dd className="font-bold text-white">{item.level}</dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-xs">
                <dt className="flex items-center gap-2 text-white/65">
                  <Flame className="size-4 text-[#C5A467]" aria-hidden="true" />
                  Intensity
                </dt>
                <dd className="font-bold text-white">{item.intensity}</dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-xs">
                <dt className="flex items-center gap-2 text-white/65">
                  <Dumbbell className="size-4 text-[#C5A467]" aria-hidden="true" />
                  Coaching
                </dt>
                <dd className="font-bold text-white">Guided by Club Team</dd>
              </div>
            </dl>

            <Link
              href={`/contact?program=${encodeURIComponent(item.slug)}`}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#C8232C] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#A91B23]"
            >
              Book Free Trial for {item.title}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* Related Programs */}
      <section className="border-t border-[#E5E2DB] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="KEEP EXPLORING"
            title="More ways to"
            emphasis="move."
          />
          <div className="mt-10">
            <ProgramCardsGrid featured excludeSlug={item.slug} />
          </div>
        </div>
      </section>

      <CalloutBanner programSlug={item.slug} />
    </>
  )
}
