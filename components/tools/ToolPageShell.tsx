import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Calculator,
  PiggyBank,
  Receipt,
  Wallet,
} from 'lucide-react'

import { Button } from '@/components/Button'
import { CallToAction } from '@/components/CallToAction'
import { Container } from '@/components/Container'
import { Layout } from '@/components/Layout'

const tools = [
  {
    title: 'Monthly Budget Calculator',
    description: 'Split income into fixed bills, savings, and daily spending.',
    href: '/tools/budget-calculator',
    icon: Calculator,
  },
  {
    title: 'Savings Goal Calculator',
    description: 'See how long a goal will take and what to save each month.',
    href: '/tools/savings-goal-calculator',
    icon: PiggyBank,
  },
  {
    title: 'Subscription Cost Calculator',
    description: 'Add subscriptions and reveal their monthly and yearly cost.',
    href: '/tools/subscription-calculator',
    icon: Receipt,
  },
] as const

type ToolPageShellProps = {
  title: string
  description: string
  eyebrow: string
  currentHref: string
  icon: LucideIcon
  insights: string[]
  faqs: { question: string; answer: string }[]
  children: React.ReactNode
}

export function ToolPageShell({
  title,
  description,
  eyebrow,
  currentHref,
  icon: Icon,
  insights,
  faqs,
  children,
}: ToolPageShellProps) {
  const relatedTools = tools.filter((tool) => tool.href !== currentHref)

  return (
    <Layout>
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-800">
              <Icon className="h-4 w-4" aria-hidden="true" />
              {eyebrow}
            </div>
            <h1 className="mt-6 text-4xl font-medium tracking-tight text-gray-900 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-lg text-gray-600">{description}</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <aside className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900 text-white">
                  <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Turn the result into a routine
                </h2>
              </div>
              <ul className="mt-6 space-y-4">
                {insights.map((insight) => (
                  <li key={insight} className="flex gap-3 text-sm text-gray-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
              <Button
                href="#download-miney-today"
                color="cyan"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Track it in Miney
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </aside>

            {children}
          </div>
        </Container>
      </section>

      <section className="border-t border-gray-200 bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                Common questions
              </h2>
              <div className="mt-6 space-y-6">
                {faqs.map((faq) => (
                  <section key={faq.question}>
                    <h3 className="text-base font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">{faq.answer}</p>
                  </section>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                More free tools
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {relatedTools.map((tool) => {
                  const RelatedIcon = tool.icon

                  return (
                    <Button
                      key={tool.href}
                      href={tool.href}
                      variant="outline"
                      className="flex min-h-32 flex-col items-start justify-start gap-3 rounded-lg px-4 py-4 text-left"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                        <RelatedIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-semibold text-gray-900">
                          {tool.title}
                        </span>
                        <span className="mt-1 block text-sm font-normal text-gray-600">
                          {tool.description}
                        </span>
                      </span>
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CallToAction />
    </Layout>
  )
}
