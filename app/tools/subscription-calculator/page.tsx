import { Receipt } from 'lucide-react'
import type { Metadata } from 'next'

import { SubscriptionCalculator } from '@/components/tools/SubscriptionCalculator'
import { ToolPageShell } from '@/components/tools/ToolPageShell'

export const metadata: Metadata = {
  title: 'Subscription Cost Calculator',
  description:
    'Use this free subscription cost calculator to add recurring charges and see their monthly, yearly, and five year cost.',
}

export default function SubscriptionCalculatorPage() {
  return (
    <ToolPageShell
      title="Subscription Cost Calculator"
      description="List recurring subscriptions, switch items on or off, and reveal the monthly, yearly, and long-term cost."
      eyebrow="Free personal finance tool"
      currentHref="/tools/subscription-calculator"
      icon={Receipt}
      insights={[
        'Record subscriptions as recurring expenses so renewals do not surprise you.',
        'Compare monthly and annual billing before choosing the plan that looks cheaper.',
        'Cancel or pause low-value subscriptions, then assign the savings to a budget goal.',
      ]}
      faqs={[
        {
          question: 'Why calculate subscriptions yearly?',
          answer:
            'Small monthly charges feel harmless, but the yearly total shows how much cash flow they really use.',
        },
        {
          question: 'How should annual subscriptions be tracked?',
          answer:
            'Divide them into a monthly equivalent for budget planning, then keep the renewal date visible so the actual charge is not missed.',
        },
        {
          question: 'What counts as a subscription?',
          answer:
            'Any recurring charge counts, including streaming, apps, cloud storage, memberships, insurance add-ons, and paid newsletters.',
        },
      ]}
    >
      <SubscriptionCalculator />
    </ToolPageShell>
  )
}
