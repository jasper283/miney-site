import { Calculator } from 'lucide-react'
import type { Metadata } from 'next'

import { BudgetCalculator } from '@/components/tools/BudgetCalculator'
import { ToolPageShell } from '@/components/tools/ToolPageShell'

export const metadata: Metadata = {
  title: 'Monthly Budget Calculator',
  description:
    'Use this free monthly budget calculator to split income into fixed bills, savings, debt payments, and daily spending limits.',
}

export default function BudgetCalculatorPage() {
  return (
    <ToolPageShell
      title="Monthly Budget Calculator"
      description="Create a practical monthly budget from your income, bills, debt payments, savings target, and daily spending needs."
      eyebrow="Free personal finance tool"
      currentHref="/tools/budget-calculator"
      icon={Calculator}
      insights={[
        'Turn the spendable amount into category budgets you can check during the month.',
        'Keep fixed bills, debt payments, and savings goals separate from everyday spending.',
        'Review the same plan each month so budget changes become easier to spot.',
      ]}
      faqs={[
        {
          question: 'What is a good monthly budget split?',
          answer:
            'A common starting point is 50% for needs, 30% for wants, and 20% for savings or debt repayment. Your real split can change with rent, family needs, income, and debt.',
        },
        {
          question: 'Should debt payments count as savings?',
          answer:
            'Minimum debt payments are usually fixed bills. Extra debt payments can be treated like future money because they improve your net worth over time.',
        },
        {
          question: 'How often should I update my budget?',
          answer:
            'Update it whenever income, rent, debt, or a major goal changes. A quick monthly review is enough for most people.',
        },
      ]}
    >
      <BudgetCalculator />
    </ToolPageShell>
  )
}
