import Link from 'next/link'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import { business } from '@/lib/business'
import { SitePhoto } from '@/components/site/site-image'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero, SectionHeading } from '@/components/site/shared-sections'

export function AboutPage() {
  return (
    <>
      <PageHero page="about" />

      {/* Our Story */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#E5E2DB] shadow-xl sm:h-[480px]">
              <SitePhoto
                id="photo-1540497077202-7c8a3999166f"
                alt="Bright, well-equipped Aadhi Fitness Club training space"
                width={1100}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-[#E5E2DB] bg-white p-4 shadow-lg sm:left-auto sm:right-6 sm:w-72">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#C8232C]">
                <MapPin className="size-3.5" aria-hidden="true" />
                Iyer Bungalow, Madurai
              </div>
              <p className="mt-1 text-xs font-semibold text-[#111318]">
                A clean, peaceful unisex fitness centre built for real progress.
              </p>
            </div>
          </div>

          <div className="pt-4 lg:col-span-6 lg:pt-0">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8232C]">
              OUR STORY
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
              Stronger is something we build{' '}
              <span className="font-serif font-normal italic text-[#C8232C]">together.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#5A606D] sm:text-base">
              {business.name} is a unisex fitness centre in {business.location} created for people at every stage of their fitness journey. Led by Master Babuji, our focus has always been combining finest infrastructure with approachable, supportive coaching.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#5A606D] sm:text-base">
              Whether you are stepping onto a gym floor for the very first time or refining structured strength blocks on our imported Japanese-technology equipment, our team tracks your workouts and keeps progress moving forward safely.
            </p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                'Unisex, welcoming environment',
                'Imported Japanese-tech machines',
                'Continuous progress monitoring',
                'Structured workout planning',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-xs font-semibold text-[#111318]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#C8232C]" aria-hidden="true" />
                  {point}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8232C] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#A91B23]"
              >
                Visit the Club
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/classes"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6D3CD] bg-white px-6 py-3 text-xs font-bold text-[#111318] transition hover:border-[#111318]"
              >
                Explore Classes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="border-y border-[#E5E2DB] bg-[#F2F0EC] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:px-8 md:grid-cols-3">
          {[
            {
              index: '01 / OUR MISSION',
              title: 'Make movement feel possible.',
              body: 'Encourage individuals across Madurai to build lasting habits through structured training, clean facilities, and supportive mentorship.',
            },
            {
              index: '02 / OUR VISION',
              title: 'A healthier community.',
              body: 'Serve as Iyer Bungalow’s trusted fitness destination where beginners, families, and dedicated athletes train side by side.',
            },
            {
              index: '03 / OUR VALUES',
              title: 'Respect every journey.',
              body: 'Lead with form safety, rehabilitate smartly, celebrate consistent effort, and continuously adapt plans to real life.',
            },
          ].map((card) => (
            <article
              key={card.index}
              className="rounded-2xl border border-[#E5E2DB] bg-white p-7"
            >
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C8232C]">
                {card.index}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111318]">
                {card.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A606D]">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Inside the Space */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="THE SPACE"
            title="Room to move,"
            emphasis="room to grow."
            description="Dedicated zones for strength equipment, free weights, cardio stamina, and guided group workouts."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            {[
              {
                id: 'photo-1534438327276-14e5300c3a48',
                alt: 'Main gym training floor',
                label: 'Main Training Floor',
                span: 'md:col-span-6',
              },
              {
                id: 'photo-1540497077202-7c8a3999166f',
                alt: 'Strength training equipment zone',
                label: 'Strength & Machines',
                span: 'md:col-span-3',
              },
              {
                id: 'photo-1518611012118-696072aa579a',
                alt: 'Group movement session',
                label: 'Group Movement',
                span: 'md:col-span-3',
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`group relative h-[280px] overflow-hidden rounded-2xl border border-[#E5E2DB] bg-[#0B0D12] sm:h-[320px] ${item.span}`}
              >
                <SitePhoto
                  id={item.id}
                  alt={item.alt}
                  width={1000}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/45 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CalloutBanner />
    </>
  )
}
