import FitnessSite from '@/components/site/fitness-site'
import { getReviews } from '@/lib/reviews'

export default async function Page() {
  const reviews = await getReviews()
  return <FitnessSite reviews={reviews} />
}
