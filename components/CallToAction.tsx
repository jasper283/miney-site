import { AppStoreLink } from '@/components/AppStoreLink'
import { CircleBackground } from '@/components/CircleBackground'
import { Container } from '@/components/Container'
import { GooglePlayLink } from '@/components/GooglePlayLink'

export function CallToAction() {
  return (
    <section
      id="download-miney-today"
      className="relative overflow-hidden bg-gray-900 py-20 sm:py-28"
    >
      <div className="absolute top-1/2 left-20 -translate-y-1/2 sm:left-1/2 sm:-translate-x-1/2">
        <CircleBackground color="#fff" className="animate-spin-slower" />
      </div>
      <Container className="relative">
        <div className="mx-auto max-w-md sm:text-center">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Start your money routine today
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            It takes 30 seconds to sign up. Download the app and create an
            account today to start tracking expenses, income, budgets, and
            assets in one place.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <AppStoreLink />
            <GooglePlayLink />
          </div>
        </div>
      </Container>
    </section>
  )
}
