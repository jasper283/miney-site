import { PiggyBank } from 'lucide-react'
import type { Metadata } from 'next'

import { SavingsGoalCalculator } from '@/components/tools/SavingsGoalCalculator'
import { ToolPageShell } from '@/components/tools/ToolPageShell'

export const metadata: Metadata = {
  title: 'Savings Goal Calculator',
  description:
    'Use this free savings goal calculator to estimate how long a goal will take and how much you need to save each month.',
}

export default function SavingsGoalCalculatorPage() {
  return (
    <ToolPageShell
      title="Savings Goal Calculator"
      description="Plan a savings goal, compare your current pace with your target timeline, and see the monthly amount needed."
      eyebrow="Free personal finance tool"
      currentHref="/tools/savings-goal-calculator"
      icon={PiggyBank}
      insights={[
        'Create a separate budget line for the monthly contribution so the goal is visible.',
        'Track progress as an asset balance instead of leaving the target as a vague idea.',
        'Review the timeline when income or recurring spending changes.',
      ]}
      faqs={[
        {
          question: 'How much should I save each month?',
          answer:
            'Start with the amount required by the target date, then check whether it fits after essential expenses. A smaller consistent amount is better than a plan you cannot keep.',
        },
        {
          question: 'Should emergency savings come first?',
          answer:
            'For most people, a basic emergency fund should come before optional goals. It protects the plan from unexpected bills.',
        },
        {
          question: 'What if my monthly contribution changes?',
          answer:
            'Update the contribution and review the timeline again. Savings plans work best when they match real cash flow.',
        },
      ]}
    >
      <SavingsGoalCalculator />
    </ToolPageShell>
  )
}
