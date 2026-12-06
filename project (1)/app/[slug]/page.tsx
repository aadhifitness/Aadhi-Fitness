import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FitnessSite from '@/components/site/fitness-site'

const pages = ['about', 'classes', 'trainers', 'membership', 'gallery', 'contact'] as const
const pageTitle: Record<(typeof pages)[number], string> = {
  about: 'About Us', classes: 'Classes', trainers: 'Our Trainers', membership: 'Membership', gallery: 'Gallery', contact: 'Contact Us',
}

export function generateStaticParams() { return pages.map(slug => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (!pages.includes(slug as (typeof pages)[number])) return { title: 'Page not found' }
  const title = pageTitle[slug as (typeof pages)[number]]
  return { title, description: `${title} at Aadhi Fitness Club in Madurai – Iyer Bungalow. Find your way to move, train, and feel stronger.` }
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!pages.includes(slug as (typeof pages)[number])) notFound()
  return <FitnessSite page={slug as (typeof pages)[number]} />
}
