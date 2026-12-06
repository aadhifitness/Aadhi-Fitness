'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { business } from '@/lib/business'
import { navItems } from '@/lib/site-data'
import { ClubStatusBadge } from '@/components/site/opening-hours'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href === '/classes' && pathname?.startsWith('/programs/')) return true
    return pathname === href
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim architectural utility bar */}
      <div className="hidden border-b border-white/10 bg-[#0B0D12] px-6 py-2 text-white/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-white/70">
              <MapPin className="size-3.5 text-[#C8232C]" aria-hidden="true" />
              Iyer Bungalow, Madurai · Unisex Fitness Centre
            </span>
            <ClubStatusBadge dark />
          </div>
          <div className="flex items-center gap-5 text-[11px] font-medium">
            <a
              href={business.telephoneLink}
              className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-white"
            >
              <Phone className="size-3 text-[#C5A467]" aria-hidden="true" />
              {business.phone}
            </a>
            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-white"
            >
              <MessageCircle className="size-3 text-emerald-400" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main glassmorphic navbar */}
      <div className="border-b border-[#E5E2DB]/90 bg-[#FAF9F6]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Aadhi Fitness Club home"
          >
            <div className="flex size-11 items-center justify-center overflow-hidden rounded-lg border border-[#E5E2DB] bg-white p-1 shadow-xs transition group-hover:border-[#111318]/30">
              <Image
                src={business.logoPath}
                alt="Aadhi Fitness Club logo"
                width={48}
                height={48}
                unoptimized
                loading="eager"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-[#111318] leading-none">
                AADHI
              </span>
              <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A606D] leading-none">
                Fitness Club
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#111318] text-white'
                      : 'text-[#3D434E] hover:bg-[#EFECE6] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-[#C8232C] px-5 py-2.5 text-[12.5px] font-bold tracking-wide text-white shadow-[0_6px_20px_-4px_rgba(200,35,44,0.45)] transition hover:-translate-y-0.5 hover:bg-[#A91B23] sm:inline-flex"
            >
              Book Free Trial
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[#E5E2DB] bg-white text-[#111318] transition hover:bg-[#F2F0EC] lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {open && (
          <div className="border-t border-[#E5E2DB] bg-[#FAF9F6] px-5 pb-6 pt-3 shadow-xl lg:hidden">
            <div className="mb-3 rounded-xl border border-[#E5E2DB] bg-white px-4 py-2.5">
              <ClubStatusBadge />
            </div>
            <nav className="flex flex-col divide-y divide-[#E5E2DB]" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-[15px] font-semibold ${
                      active ? 'text-[#C8232C]' : 'text-[#111318]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="size-4 opacity-50" aria-hidden="true" />
                  </Link>
                )
              })}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={business.telephoneLink}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D6D3CD] bg-white px-4 py-2.5 text-xs font-bold text-[#111318]"
              >
                <Phone className="size-3.5 text-[#C8232C]" aria-hidden="true" />
                Call Club
              </a>
              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111318] px-4 py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle className="size-3.5 text-emerald-400" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
