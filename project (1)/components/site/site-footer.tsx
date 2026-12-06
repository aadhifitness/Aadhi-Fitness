'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react'
import { business } from '@/lib/business'
import { navItems } from '@/lib/site-data'
import OpeningHours, { ClubStatusBadge } from '@/components/site/opening-hours'

export function SiteFooter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-white/10 bg-[#0B0D12] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex size-12 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                <Image
                  src={business.logoPath}
                  alt="Aadhi Fitness Club logo"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold tracking-tight text-white">AADHI</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  Fitness Club
                </div>
              </div>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-white/65">
              {business.category} in Iyer Bungalow, Madurai. Built for focused training, imported Japanese-tech precision, and guided coaching.
            </p>
            <div className="mt-4">
              <ClubStatusBadge dark />
            </div>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-white/65 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Visit &amp; Connect
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-xs text-white/65">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#C8232C]" aria-hidden="true" />
                <span className="leading-relaxed">{business.address}</span>
              </div>
              <a
                href={business.telephoneLink}
                className="inline-flex items-center gap-2.5 text-white/85 transition hover:text-white"
              >
                <Phone className="size-3.5 text-[#C5A467]" aria-hidden="true" />
                {business.phone}
              </a>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={business.mapsSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/10"
                >
                  Directions
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
                <a
                  href={business.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/85 transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
                >
                  <MessageCircle className="size-3 text-emerald-400" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Opening Hours
            </h3>
            <div className="mt-4">
              <OpeningHours compact variant="dark" />
            </div>
          </div>

          {/* Updates */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Club Updates
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-white/65">
              Occasional announcements on schedules and new training blocks.
            </p>
            {subscribed ? (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[11px] text-emerald-200">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Noted! Newsletter sign-ups are coming soon — reach us on WhatsApp anytime.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-3 flex items-center rounded-full border border-white/15 bg-[#141821] p-1 focus-within:border-white/40"
              >
                <label className="sr-only" htmlFor="footer-newsletter-email">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-xs text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to club updates"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#C8232C] text-white transition hover:bg-[#A91B23]"
                >
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/45 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <span>Kannanenthal Main Rd, Iyer Bungalow · Madurai, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  )
}

export function MobileActionDock() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D12]/95 p-1.5 shadow-2xl backdrop-blur-lg md:hidden">
      <a
        href={business.telephoneLink}
        aria-label="Call Aadhi Fitness Club"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
      >
        <Phone className="size-4" aria-hidden="true" />
      </a>
      <a
        href={business.whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Aadhi Fitness Club"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
      </a>
      <Link
        href="/contact"
        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#C8232C] px-4 text-xs font-bold text-white"
      >
        Book Free Trial
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </div>
  )
}
