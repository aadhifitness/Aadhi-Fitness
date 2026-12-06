import type { PageName } from '@/lib/site-data'
import type { Review } from '@/components/site/google-reviews'
import { SiteHeader } from '@/components/site/site-header'
import { MobileActionDock, SiteFooter } from '@/components/site/site-footer'
import { HomePage } from '@/components/site/home-page'
import { AboutPage } from '@/components/site/about-page'
import { ClassesPage } from '@/components/site/classes-page'
import { TrainersPage } from '@/components/site/trainers-page'
import { MembershipPage } from '@/components/site/membership-page'
import { GalleryPage } from '@/components/site/gallery-page'
import { ContactPage } from '@/components/site/contact-page'
import { ProgramDetailPage } from '@/components/site/program-detail-page'

export default function FitnessSite({
  page = 'home',
  programSlug,
  reviews = [],
}: {
  page?: PageName
  programSlug?: string
  reviews?: Review[]
}) {
  return (
    <div className="flex min-h-screen flex-col pb-20 md:pb-0">
      <SiteHeader />
      <main className="flex-1">
        {programSlug ? (
          <ProgramDetailPage slug={programSlug} />
        ) : page === 'home' ? (
          <HomePage reviews={reviews} />
        ) : page === 'about' ? (
          <AboutPage />
        ) : page === 'classes' ? (
          <ClassesPage />
        ) : page === 'trainers' ? (
          <TrainersPage />
        ) : page === 'membership' ? (
          <MembershipPage />
        ) : page === 'gallery' ? (
          <GalleryPage />
        ) : (
          <ContactPage />
        )}
      </main>
      <SiteFooter />
      <MobileActionDock />
    </div>
  )
}
