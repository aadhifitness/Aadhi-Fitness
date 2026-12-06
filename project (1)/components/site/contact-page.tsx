'use client'

import { Suspense, useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { business } from '@/lib/business'
import { plans, programs } from '@/lib/site-data'
import OpeningHours, { ClubStatusBadge } from '@/components/site/opening-hours'
import { CalloutBanner } from '@/components/site/callout-banner'
import { PageHero } from '@/components/site/shared-sections'

interface SubmittedEnquiry {
  name: string
  phone: string
  email: string
  interest: string
  preferredSlot: string
  message: string
}

function ContactContent() {
  const searchParams = useSearchParams()
  const programParam = searchParams.get('program')
  const planParam = searchParams.get('plan')

  const matchedProgram = programs.find((p) => p.slug === programParam)
  const matchedPlan = plans.find((p) => p.name.toLowerCase() === planParam?.toLowerCase())

  const initialInterest = matchedProgram
    ? matchedProgram.title
    : matchedPlan
      ? `${matchedPlan.name} Membership`
      : ''

  const [interest, setInterest] = useState(initialInterest)
  const [preferredSlot, setPreferredSlot] = useState('Morning (5:30 AM – 10:00 AM)')
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null)

  useEffect(() => {
    if (initialInterest) setInterest(initialInterest)
  }, [initialInterest])

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(business.phone)
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const rawPhone = String(formData.get('phone') ?? '').trim()
    const cleanPhone = rawPhone.replace(/[\s()-]/g, '')
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!/^\+?[0-9]{7,15}$/.test(cleanPhone)) {
      setError('Enter a valid mobile number (7–15 digits, optional country code).')
      setSubmitted(null)
      return
    }

    setError(null)
    setSubmitted({
      name,
      phone: rawPhone,
      email,
      interest,
      preferredSlot,
      message,
    })
  }

  const whatsappPrefillUrl = submitted
    ? `${business.whatsappLink}?text=${encodeURIComponent(
        `Hi Aadhi Fitness Club,\nName: ${submitted.name}\nPhone: ${submitted.phone}${
          submitted.email ? `\nEmail: ${submitted.email}` : ''
        }\nInterest: ${submitted.interest}\nPreferred Time: ${submitted.preferredSlot}\nMessage: ${
          submitted.message
        }`
      )}`
    : business.whatsappLink

  return (
    <>
      <section className="bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-12">
          {/* Left Column: Club Info, Direct Actions, Hours, Map */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8232C]">
              GET IN TOUCH
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              Let’s start a conversation.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
              {business.name} · {business.category}. Drop by Iyer Bungalow, call directly, or send your trial request on WhatsApp.
            </p>

            {/* Quick Action Cards */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2DB] bg-white p-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8232C]">
                    CALL US
                  </span>
                  <div className="mt-1.5 text-xs font-bold text-[#111318]">{business.phone}</div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={business.telephoneLink}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#C8232C] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[#A91B23]"
                  >
                    <Phone className="size-3" aria-hidden="true" />
                    Call
                  </a>
                  <button
                    type="button"
                    onClick={copyPhone}
                    aria-label="Copy phone number"
                    className="inline-flex size-8 items-center justify-center rounded-full border border-[#E5E2DB] bg-[#FAF9F6] text-[#111318] transition hover:border-[#111318]"
                  >
                    {copiedPhone ? (
                      <Check className="size-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#E5E2DB] bg-white p-4 transition hover:border-emerald-600/50"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    WHATSAPP
                  </span>
                  <div className="mt-1.5 text-xs font-semibold text-[#5A606D]">
                    Instant reply from the club
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#111318]">
                  <MessageCircle className="size-3.5 text-emerald-600" aria-hidden="true" />
                  Chat With Us
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </a>

              <a
                href={business.mapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#E5E2DB] bg-white p-4 transition hover:border-[#111318]/40"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8232C]">
                    DIRECTIONS
                  </span>
                  <div className="mt-1.5 text-xs font-semibold text-[#5A606D]">
                    Iyer Bungalow, Madurai
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#111318]">
                  <MapPin className="size-3.5 text-[#C8232C]" aria-hidden="true" />
                  Open Maps
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </a>
            </div>

            {/* Opening Hours */}
            <div className="mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-[#111318]">
                  <Clock3 className="size-4 text-[#C8232C]" aria-hidden="true" />
                  Opening Hours
                </h3>
                <ClubStatusBadge />
              </div>
              <OpeningHours />
            </div>

            {/* Map Panel */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E2DB] bg-white">
              <iframe
                title="Map showing Aadhi Fitness Club in Iyer Bungalow, Madurai"
                src={business.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full border-0"
              />
              <div className="flex items-start gap-3 p-4">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#C8232C]" aria-hidden="true" />
                <div className="text-xs">
                  <strong className="block font-bold text-[#111318]">{business.name}</strong>
                  <span className="mt-0.5 block text-[#5A606D]">{business.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#E5E2DB] bg-white p-7 shadow-[0_20px_50px_-24px_rgba(11,13,18,0.12)] sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8232C]">
                  ENQUIRY &amp; TRIAL FORM
                </span>
                {initialInterest && (
                  <span className="rounded-full bg-[#C8232C]/10 px-3 py-1 text-[11px] font-bold text-[#C8232C]">
                    Selected: {initialInterest}
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                Book a visit or send a message.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5A606D]">
                Fill in your details to prepare an enquiry—you can send it directly via WhatsApp in one click after validation.
              </p>

              <div className="mt-6 grid gap-5">
                <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                  Full Name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] placeholder:text-[#8B919E] focus:border-[#111318] focus:bg-white focus:outline-none"
                  />
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                    Mobile Number
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] placeholder:text-[#8B919E] focus:border-[#111318] focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                    Email (optional)
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] placeholder:text-[#8B919E] focus:border-[#111318] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                    Interested Programme or Plan
                    <select
                      name="program"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      required
                      className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] focus:border-[#111318] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select an option
                      </option>
                      <optgroup label="Training Programmes">
                        {programs.map((p) => (
                          <option key={p.slug} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Membership Plans">
                        {plans.map((p) => (
                          <option key={p.name} value={`${p.name} Membership`}>
                            {p.name} Membership
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                    Preferred Visit Time
                    <select
                      name="slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] focus:border-[#111318] focus:bg-white focus:outline-none"
                    >
                      <option>Morning (5:30 AM – 10:00 AM)</option>
                      <option>Midday (10:00 AM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 9:00 PM)</option>
                      <option>Sunday Morning (7:00 AM – 10:00 AM)</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs font-bold text-[#111318]">
                  Message
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your fitness goals, experience level, or questions..."
                    className="w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#111318] placeholder:text-[#8B919E] focus:border-[#111318] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-[#C8232C]/30 bg-[#C8232C]/10 px-4 py-3 text-xs font-semibold text-[#A91B23]"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-600/25 bg-emerald-50 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-extrabold text-emerald-950">
                        Details validated for {submitted.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">
                        This static site does not auto-submit to a backend server. Click below to send your pre-filled enquiry directly to Aadhi Fitness Club on WhatsApp, or call {business.phone}.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={whatsappPrefillUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          Send Pre-Filled Enquiry on WhatsApp
                        </a>
                        <a
                          href={business.telephoneLink}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-white px-4 py-2.5 text-xs font-bold text-emerald-900"
                        >
                          <Phone className="size-3.5" aria-hidden="true" />
                          Call Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8232C] px-7 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-[#A91B23]"
                >
                  Prepare Enquiry
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
                <div className="flex items-center gap-5 text-xs font-bold text-[#111318]">
                  <a
                    href={business.telephoneLink}
                    className="underline decoration-[#C8232C] underline-offset-4 hover:text-[#C8232C]"
                  >
                    Call {business.phone}
                  </a>
                  <a
                    href={business.whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-emerald-600 underline-offset-4 hover:text-emerald-700"
                  >
                    Direct WhatsApp
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <CalloutBanner />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-[#5A606D]">
            Loading enquiry form...
          </div>
        }
      >
        <ContactContent />
      </Suspense>
    </>
  )
}
