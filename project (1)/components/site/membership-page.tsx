'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles } from 'lucide-react'
import { plans } from '@/lib/site-data'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero, SectionHeading } from '@/components/site/shared-sections'

const faqs = [
  {
    question: 'Can I visit the gym and try a session before choosing a plan?',
    answer:
      'Yes. Use the contact form or reach us on WhatsApp to book a free trial visit and walk through our training floor in Iyer Bungalow.',
  },
  {
    question: 'How do I check current membership pricing and duration options?',
    answer:
      'Membership rates and seasonal durations are confirmed directly at the club or over phone/WhatsApp so you always receive accurate, up-to-date options.',
  },
  {
    question: 'Are group fitness classes and personal training included?',
    answer:
      'Basic covers gym floor access and orientation. Premium adds scheduled group classes and progress check-ins, while Elite includes unlimited classes and dedicated 1-on-1 personal training sessions.',
  },
  {
    question: 'Is Aadhi Fitness Club suitable for complete beginners?',
    answer:
      'Absolutely. Equipment orientation, smooth Japanese-tech machines, and continuous progress tracking by Master Babuji and our coaching team make starting safe and straightforward.',
  },
]

export function MembershipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <PageHero page="membership" />

      {/* Plans Grid */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="MEMBERSHIP OPTIONS"
            title="Choose your"
            emphasis="plan."
            description="A transparent starting point for your conversation with our team. Current rates and duration bundles are confirmed directly with the club."
          />

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const featured = Boolean(plan.featured)
              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-3xl border p-8 transition duration-300 ${
                    featured
                      ? 'border-[#111318] bg-[#0B0D12] text-white shadow-2xl lg:-translate-y-2'
                      : 'border-[#E5E2DB] bg-white text-[#111318]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] ${
                        featured ? 'text-[#C5A467]' : 'text-[#C8232C]'
                      }`}
                    >
                      {plan.tag}
                    </span>
                    {featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C8232C] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        <Sparkles className="size-3" aria-hidden="true" />
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 text-3xl font-extrabold tracking-tight ${
                      featured ? 'text-white' : 'text-[#111318]'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2 border-b pb-5 border-current/10">
                    <span className="text-2xl font-extrabold">{plan.price}</span>
                    <span
                      className={`text-xs ${featured ? 'text-white/60' : 'text-[#5A606D]'}`}
                    >
                      / confirm rates with club
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-xs leading-relaxed ${
                      featured ? 'text-white/75' : 'text-[#5A606D]'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs font-medium">
                        <span
                          className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full ${
                            featured
                              ? 'bg-[#C5A467]/20 text-[#C5A467]'
                              : 'bg-[#C8232C]/10 text-[#C8232C]'
                          }`}
                        >
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span className={featured ? 'text-white/90' : 'text-[#2C313A]'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition ${
                      featured
                        ? 'bg-[#C8232C] text-white hover:bg-[#A91B23]'
                        : 'border border-[#D6D3CD] bg-[#FAF9F6] text-[#111318] hover:border-[#111318] hover:bg-[#111318] hover:text-white'
                    }`}
                  >
                    Enquire About {plan.name}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>

          {/* Transparency Note */}
          <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[#E5E2DB] bg-white p-5 text-xs leading-relaxed text-[#5A606D]">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#C8232C]" aria-hidden="true" />
            <p className="m-0">
              Plan inclusions, duration options, availability, and pricing are confirmed directly with Aadhi Fitness Club in person or via phone/WhatsApp. No illustrative pricing is shown as a live offer.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-[#E5E2DB] bg-white">
            <div className="border-b border-[#E5E2DB] px-6 py-5 sm:px-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8232C]">
                SIDE-BY-SIDE
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#111318]">
                Plan Feature Comparison
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E2DB] bg-[#FAF9F6] text-[#5A606D]">
                    <th className="px-6 py-3.5 font-bold uppercase tracking-wider">Benefit</th>
                    {plans.map((p) => (
                      <th key={p.name} className="px-6 py-3.5 font-extrabold text-[#111318]">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6]">
                  {[
                    ['Gym Floor Access', 'gymAccess'],
                    ['Equipment Orientation', 'orientation'],
                    ['Group Classes', 'groupClasses'],
                    ['Progress Monitoring', 'progressMonitoring'],
                    ['Personal Coaching', 'personalCoaching'],
                  ].map(([label, key]) => (
                    <tr key={key} className="hover:bg-[#FAF9F6]/60">
                      <td className="px-6 py-4 font-semibold text-[#111318]">{label}</td>
                      {plans.map((p) => (
                        <td key={p.name} className="px-6 py-4 text-[#5A606D]">
                          {p.matrix[key as keyof typeof p.matrix]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ */}
      <section className="border-t border-[#E5E2DB] bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title="Membership"
            emphasis="questions."
          />

          <div className="mt-10 divide-y divide-[#E5E2DB] border-y border-[#E5E2DB]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-[#111318] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[#C8232C] transition duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs leading-relaxed text-[#5A606D] sm:text-sm">
                      {faq.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CalloutBanner />
    </>
  )
}
