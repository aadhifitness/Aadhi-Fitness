import { cms } from '@/lib/cms'
import type { Review } from '@/components/site/google-reviews'

export async function getReviews(): Promise<Review[]> {
  const entries = await cms.getEntries('reviews')
  return entries
    .filter(entry => entry.data.status === 'published')
    .map(entry => ({
      reviewer: entry.data.reviewer,
      profileInitials: entry.data.profileInitials,
      metadata: entry.data.metadata,
      dateLabel: entry.data.dateLabel,
      order: entry.data.order,
      likes: entry.data.likes,
      media: entry.data.media,
      body: entry.body.trim(),
    }))
    .sort((a, b) => a.order - b.order)
}
