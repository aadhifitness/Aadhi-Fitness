import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FitnessSite from '@/components/site/fitness-site'
import { programs } from '@/lib/site-data'

export function generateStaticParams() { return programs.map(program => ({ program: program.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ program: string }> }): Promise<Metadata> {
  const { program } = await params
  const item = programs.find(entry => entry.slug === program)
  return item ? { title: item.title, description: item.description } : { title: 'Programme not found' }
}
export default async function ProgramPage({ params }: { params: Promise<{ program: string }> }) {
  const { program } = await params
  if (!programs.some(entry => entry.slug === program)) notFound()
  return <FitnessSite programSlug={program} />
}
