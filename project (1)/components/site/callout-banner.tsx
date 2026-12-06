import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { business } from '@/lib/business'

export function CalloutBanner({
  eyebrow = 'YOUR NEXT CHAPTER STARTS HERE',
  title = 'Ready when you are.',
  description = 'Tour the floor in Iyer Bungalow, test our Japanese-technology equipment, and speak with our coaching team about a plan that fits your pace.',
  programSlug,
}: {
  eyebrow?: string
  title?: string
  description?: string
  programSlug?: string
}) {
  const contactHref = programSlug ? `/contact?program=${encodeURIComponent(programSlug)}` : '/contact'

  return (
    <section className="relative overflow-hidden bg-[#0B0D12] py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[#C8232C]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 sm:px-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={contactHref}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#C8232C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(200,35,44,0.55)] transition hover:-translate-y-0.5 hover:bg-[#A91B23]"
          >
            Book a Free Trial
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
          >
            <MessageCircle className="size-4 text-emerald-400" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
