import Link from 'next/link'
import { ArrowRight, Award, CheckCircle2, Quote, UsersRound } from 'lucide-react'
import { headCoachSpotlight, trainers } from '@/lib/site-data'
import { SitePhoto } from '@/components/site/site-image'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero, SectionHeading } from '@/components/site/shared-sections'

export function TrainersPage() {
  return (
    <>
      <PageHero page="trainers" />

      {/* Head Coach Leadership Spotlight */}
      <section className="bg-[#FAF9F6] pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#1E232E] bg-[#0B0D12] text-white shadow-2xl">
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[340px] lg:col-span-5 lg:min-h-[460px]">
                <SitePhoto
                  id={headCoachSpotlight.image}
                  alt="Head Coach Master Babuji coaching environment"
                  width={1000}
                  fill
                  className="object-cover object-[center_20%]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B0D12]"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C5A467]/40 bg-[#C5A467]/10 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#C5A467]">
                  <Award className="size-3.5" aria-hidden="true" />
                  Club Leadership
                </div>

                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {headCoachSpotlight.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                  {headCoachSpotlight.role}
                </p>

                <blockquote className="mt-6 border-l-2 border-[#C8232C] pl-4 text-sm italic leading-relaxed text-white/85 sm:text-base">
                  <Quote className="mb-2 size-4 text-[#C8232C]" aria-hidden="true" />
                  {headCoachSpotlight.quote}
                </blockquote>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {headCoachSpotlight.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle2 className="size-4 shrink-0 text-[#C5A467]" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact?program=personal-training"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8232C] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#A91B23]"
                  >
                    Schedule a Consultation
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaching Disciplines */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="COACHING DISCIPLINES"
            title="Focused support for"
            emphasis="every style."
            description="Speak with our team in person to match your schedule and training goals with the right coaching format."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer) => (
              <article
                key={trainer.role}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E2DB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-[#0B0D12]">
                  <SitePhoto
                    id={trainer.image}
                    alt={`Coaching discipline: ${trainer.role}`}
                    width={800}
                    fill
                    className="object-cover object-[center_20%] transition duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {trainer.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold tracking-tight text-[#111318]">
                    {trainer.role}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5A606D]">
                    {trainer.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F0EDE6] pt-4">
                    {trainer.focusAreas.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#FAF9F6] px-2.5 py-1 text-[10.5px] font-semibold text-[#3D434E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact?program=personal-training"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#C8232C] transition hover:text-[#A91B23]"
                  >
                    Ask About Coaching
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Right Fit Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E5E2DB] bg-white p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#FAF9F6] text-[#C8232C]">
                <UsersRound className="size-6" aria-hidden="true" />
              </span>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8232C]">
                  THE RIGHT FIT MATTERS
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-[#111318] sm:text-2xl">
                  Let’s pair you with the right coach.
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A606D] sm:text-sm">
                  Tell us your training experience, injury considerations, or goals and we’ll guide your first session.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#C8232C]"
            >
              Talk to Our Team
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CalloutBanner />
    </>
  )
}
