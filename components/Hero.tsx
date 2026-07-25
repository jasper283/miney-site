import Image, { type StaticImageData } from 'next/image'
import { useId } from 'react'

import { AppStoreLink } from '@/components/AppStoreLink'
import { Container } from '@/components/Container'
import { GooglePlayLink } from '@/components/GooglePlayLink'
import { PhoneFrame } from '@/components/PhoneFrame'
import heroScreenshot from '@/images/hero.png'
import logoBetterAuth from '@/images/logos/better-auth.png'
import logoCloudflare from '@/images/logos/cloudflare.png'
import logoFirebase from '@/images/logos/firebase.png'
import logoNeon from '@/images/logos/neon.png'
import logoResend from '@/images/logos/resend.png'

type HeroCopy = {
  title: string
  description: string
  screenshotAlt: string
  technologyStackLabel: string
  technologyLogos: Array<{
    id: string
    name: string
  }>
}

const technologyLogoAssets: Record<
  string,
  { logo: StaticImageData; className: string }
> = {
  cloudflare: { logo: logoCloudflare, className: 'h-8' },
  neon: { logo: logoNeon, className: 'h-7' },
  firebase: { logo: logoFirebase, className: 'h-8' },
  resend: { logo: logoResend, className: 'h-5' },
  'better-auth': { logo: logoBetterAuth, className: 'h-5' },
}

function BackgroundIllustration(props: React.ComponentPropsWithoutRef<'div'>) {
  let id = useId()

  return (
    <div {...props}>
      <svg
        viewBox="0 0 1026 1026"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-spin-slow"
      >
        <path
          d="M1025 513c0 282.77-229.23 512-512 512S1 795.77 1 513 230.23 1 513 1s512 229.23 512 512Z"
          stroke="#D4D4D4"
          strokeOpacity="0.7"
        />
        <path
          d="M513 1025C230.23 1025 1 795.77 1 513"
          stroke={`url(#${id}-gradient-1)`}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id={`${id}-gradient-1`}
            x1="1"
            y1="513"
            x2="1"
            y2="1025"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563eb" />
            <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <svg
        viewBox="0 0 1026 1026"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-spin-reverse-slower"
      >
        <path
          d="M913 513c0 220.914-179.086 400-400 400S113 733.914 113 513s179.086-400 400-400 400 179.086 400 400Z"
          stroke="#D4D4D4"
          strokeOpacity="0.7"
        />
        <path
          d="M913 513c0 220.914-179.086 400-400 400"
          stroke={`url(#${id}-gradient-2)`}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id={`${id}-gradient-2`}
            x1="913"
            y1="513"
            x2="913"
            y2="913"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563eb" />
            <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export function Hero({ copy }: { copy: HeroCopy }) {
  return (
    <div className="overflow-hidden py-20 sm:py-32 lg:pb-32 xl:pb-36">
      <Container>
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          <div className="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-6 xl:col-span-6">
            <h1 className="text-4xl font-medium tracking-tight text-gray-900">
              {copy.title}
            </h1>
            <p className="mt-6 text-lg text-gray-600">{copy.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <AppStoreLink />
              <GooglePlayLink />
            </div>
          </div>
          <div className="relative mt-10 sm:mt-20 lg:col-span-5 lg:row-span-2 lg:mt-0 xl:col-span-6">
            <BackgroundIllustration className="absolute top-4 left-1/2 h-[1026px] w-[1026px] -translate-x-1/3 mask-[linear-gradient(to_bottom,white_20%,transparent_75%)] stroke-gray-300/70 sm:top-16 sm:-translate-x-1/2 lg:-top-16 lg:ml-12 xl:-top-14 xl:ml-0" />
            <div className="-mx-4 h-[448px] mask-[linear-gradient(to_bottom,white_60%,transparent)] px-9 sm:mx-0 lg:absolute lg:-inset-x-10 lg:-top-10 lg:-bottom-20 lg:h-auto lg:px-0 lg:pt-10 xl:-bottom-32">
              <PhoneFrame className="mx-auto max-w-[366px]" priority>
                <Image
                  src={heroScreenshot}
                  alt={copy.screenshotAlt}
                  className="h-full w-full object-cover"
                  priority
                />
              </PhoneFrame>
            </div>
          </div>
          <div className="relative -mt-4 lg:col-span-7 lg:mt-0 xl:col-span-6 h-20">
            {/* <p className="text-center text-sm font-semibold text-gray-900 lg:text-left">
              {copy.technologyStackLabel}
            </p>
            <ul
              role="list"
              className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-10 gap-y-8 opacity-55 lg:mx-0 lg:justify-start"
            >
              {copy.technologyLogos.map(({ id, name }) => {
                let logoAsset = technologyLogoAssets[id]

                if (!logoAsset) {
                  return null
                }

                return (
                  <li key={id} className="flex items-center">
                    <Image
                      src={logoAsset.logo}
                      alt={name}
                      className={clsx('w-auto', logoAsset.className)}
                      unoptimized
                    />
                  </li>
                )
              })}
            </ul> */}
          </div>
        </div>
      </Container>
    </div>
  )
}
