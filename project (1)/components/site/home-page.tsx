'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Check,
  Clock3,
  Cpu,
  Dumbbell,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import {
  goalMatcherOptions,
  headCoachSpotlight,
  pageHeroMeta,
  programs,
  whyPillars,
} from '@/lib/site-data'
import { business } from '@/lib/business'
import { SitePhoto } from '@/components/site/site-image'
import { ClubStatusBadge } from '@/components/site/opening-hours'
import { CalloutBanner } from '@/components/site/callout-banner'
import GoogleReviews, { type Review } from '@/components/site/google-reviews'
import {
  ExploreProgramsLink,
  ProgramCardsGrid,
  SectionHeading,
} from '@/components/site/shared-sections'

export function HomePage({ reviews }: { reviews: Review[] }) {
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goalMatcherOptions[0].id)
  const hero = pageHeroMeta.home
  const activeGoal =
    goalMatcherOptions.find((item) => item.id === selectedGoalId) ?? goalMatcherOptions[0]
  const matchedProgram =
    programs.find((p) => p.slug === activeGoal.programSlug) ?? programs[0]

  const pillarIcons = [Cpu, Award, HeartPulse, Sparkles, Clock3]

  return (
    <>
      {/* 1. Flagship Architectural Hero */}
      <section className="relative overflow-hidden bg-[#0B0D12] text-white">
        <div
          className="pointer-events-none absolute -left-32 top-16 size-[460px] rounded-full bg-[#C8232C]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A467]">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl xl:text-[84px]">
              {hero.title}
              <br />
              <span className="font-serif font-normal italic text-[#C5A467]">
                {hero.emphasis}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/classes"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C8232C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(200,35,44,0.65)] transition hover:-translate-y-0.5 hover:bg-[#A91B23]"
              >
                Explore Programmes
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                Book a Free Trial
              </Link>
            </div>

            {/* Live Club Metadata Row */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Equipment
                </div>
                <div className="mt-1 text-xs font-bold text-white">Japanese-Tech Machines</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Leadership
                </div>
                <div className="mt-1 text-xs font-bold text-white">Master Babuji</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Club Status
                </div>
                <div className="mt-1">
                  <ClubStatusBadge dark />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[400px] overflow-hidden rounded-3xl border border-white/15 bg-[#141821] shadow-2xl sm:h-[520px] lg:h-[580px]">
              <SitePhoto
                id={hero.image}
                alt="Athlete training with a dumbbell in a modern gym"
                width={1400}
                fill
                eager
                className="object-cover object-[center_35%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/90 via-transparent to-[#0B0D12]/25"
                aria-hidden="true"
              />

              {/* Top pill */}
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B0D12]/70 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                <MapPin className="size-3.5 text-[#C8232C]" aria-hidden="true" />
                Kannanenthal Main Rd · Iyer Bungalow
              </div>

              {/* Bottom glass card */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#0B0D12]/75 p-4 backdrop-blur-md">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A467]">
                    MOVE WITH PURPOSE
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    Strength · Conditioning · Sports Rehab
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0B0D12] transition hover:bg-[#FAF9F6]"
                >
                  Tour the Space
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Highlights Ribbon */}
      <section className="border-b border-[#E5E2DB] bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#E5E2DB] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {[
            { icon: Cpu, label: 'Japanese-Tech Machines', sub: 'Smooth, joint-safe biomechanics' },
            { icon: UsersRound, label: 'Master Babuji & Team', sub: 'International certified & rehab care' },
            { icon: ShieldCheck, label: 'Clean Unisex Ambience', sub: 'Peaceful & well-maintained floor' },
            { icon: Clock3, label: 'Mon–Sat 5:30 AM – 9 PM', sub: 'Plus Sunday 7:00 AM – 10:00 AM' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="flex items-center gap-3.5 px-6 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E5E2DB] bg-[#FAF9F6] text-[#C8232C]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#111318]">{item.label}</div>
                  <div className="text-[11px] text-[#5A606D]">{item.sub}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. Interactive Programs + Goal Matcher */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="OUR PROGRAMMES"
            title="Find Your"
            emphasis="Fit"
            description="Different goals call for different training blocks. Explore coached sessions built for steady, sustainable momentum."
          />

          <div className="mt-12">
            <ProgramCardsGrid featured />
          </div>

          {/* Interactive Goal Matcher */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#E5E2DB] bg-white p-6 shadow-[0_14px_40px_-18px_rgba(11,13,18,0.1)] sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C8232C]">
                  Interactive Goal Planner
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111318]">
                  What brings you to Aadhi Fitness Club?
                </h3>
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Select your fitness goal">
                  {goalMatcherOptions.map((goal) => {
                    const active = goal.id === activeGoal.id
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setSelectedGoalId(goal.id)}
                        className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                          active
                            ? 'border-[#111318] bg-[#111318] text-white'
                            : 'border-[#E5E2DB] bg-[#FAF9F6] text-[#3D434E] hover:border-[#111318]/40'
                        }`}
                      >
                        {goal.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E2DB] bg-[#FAF9F6] p-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8232C]">
                    Recommended Start
                  </span>
                  <span className="rounded-full bg-[#111318] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    {matchedProgram.duration}
                  </span>
                </div>
                <div className="mt-2 text-lg font-extrabold text-[#111318]">
                  {matchedProgram.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A606D]">
                  {activeGoal.recommendation}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#111318]">
                  <Check className="size-3.5 text-[#C8232C]" aria-hidden="true" />
                  {activeGoal.perk}
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    href={`/contact?program=${encodeURIComponent(matchedProgram.slug)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C8232C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#A91B23]"
                  >
                    Book This Trial
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/programs/${matchedProgram.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D3CD] bg-white px-4 py-2 text-xs font-bold text-[#111318] transition hover:border-[#111318]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <ExploreProgramsLink />
          </div>
        </div>
      </section>

      {/* 4. Master Babuji & Club Heritage Split Band */}
      <section className="relative overflow-hidden bg-[#0B0D12] text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[520px]">
            <SitePhoto
              id="photo-1534438327276-14e5300c3a48"
              alt="Aadhi Fitness Club gym floor and equipment"
              width={1200}
              fill
              className="object-cover object-center opacity-80"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B0D12]"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20 lg:pl-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
              YOUR FITNESS, YOUR WAY
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              More than machines.{' '}
              <span className="font-serif font-normal italic text-[#C5A467]">
                Guidance that stays with you.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
              Led by {headCoachSpotlight.name} ({headCoachSpotlight.role}), Aadhi Fitness Club pairs imported Japanese-technology equipment with attentive, ongoing workout planning—so every member moves safely and sees measurable change.
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {headCoachSpotlight.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-white/85">
                  <Dumbbell className="mt-0.5 size-3.5 shrink-0 text-[#C8232C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#0B0D12] transition hover:bg-[#FAF9F6]"
              >
                Discover Our Story
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/trainers"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:border-white/40"
              >
                Meet Coaching Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Aadhi Difference — Asymmetric Bento Grid */}
      <section className="bg-light-grid bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="THE AADHI DIFFERENCE"
            title="Your progress,"
            emphasis="supported."
            description="Every detail of the floor—from machine biomechanics to trainer check-ins—is curated to help Madurai stay consistent."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {whyPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx]
              return (
                <article
                  key={pillar.index}
                  className={`flex flex-col justify-between rounded-2xl border p-7 transition duration-300 hover:-translate-y-0.5 ${
                    pillar.featured
                      ? 'border-[#111318] bg-[#0B0D12] text-white md:col-span-3'
                      : 'border-[#E5E2DB] bg-white text-[#111318] md:col-span-2'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid size-11 place-items-center rounded-xl border ${
                        pillar.featured
                          ? 'border-white/15 bg-white/10 text-[#C5A467]'
                          : 'border-[#E5E2DB] bg-[#FAF9F6] text-[#C8232C]'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${
                        pillar.featured ? 'text-white/40' : 'text-[#A0A5B1]'
                      }`}
                    >
                      {pillar.index}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3
                      className={`text-lg font-extrabold tracking-tight ${
                        pillar.featured ? 'text-white' : 'text-[#111318]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
                        pillar.featured ? 'text-white/70' : 'text-[#5A606D]'
                      }`}
                    >
                      {pillar.summary}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Member Stories (CMS Reviews) */}
      <GoogleReviews reviews={reviews} />

      {/* 7. Bottom Conversion Banner */}
      <CalloutBanner />

      {/* Quick Contact Bar on Home */}
      <section className="border-t border-[#E5E2DB] bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#5A606D] sm:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-[#C8232C]" aria-hidden="true" />
            <span>{business.address}</span>
          </div>
          <a
            href={business.mapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#111318] underline decoration-[#C8232C] underline-offset-4 transition hover:text-[#C8232C]"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </>
  )
}
