'use client'

import { PiggyBank, Target, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'

import {
  Meter,
  NumberField,
  ResultStat,
  SelectField,
  ToolPanel,
} from '@/components/tools/CalculatorPrimitives'
import {
  clamp,
  currencyOptions,
  formatMoney,
  formatPercent,
  getCurrencySymbol,
  type CurrencyCode,
} from '@/components/tools/finance'

export function SavingsGoalCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [goalAmount, setGoalAmount] = useState(5000)
  const [currentSavings, setCurrentSavings] = useState(1250)
  const [monthlyContribution, setMonthlyContribution] = useState(450)
  const [targetMonths, setTargetMonths] = useState(12)

  const result = useMemo(() => {
    const remaining = Math.max(goalAmount - currentSavings, 0)
    const monthsToGoal =
      remaining === 0
        ? 0
        : monthlyContribution > 0
          ? Math.ceil(remaining / monthlyContribution)
          : Infinity
    const monthlyNeeded =
      targetMonths > 0 ? remaining / Math.max(targetMonths, 1) : remaining
    const progress = goalAmount > 0 ? (currentSavings / goalAmount) * 100 : 0
    const contributionGap = Math.max(monthlyNeeded - monthlyContribution, 0)

    return {
      remaining,
      monthsToGoal,
      monthlyNeeded,
      progress: clamp(progress, 0, 100),
      contributionGap,
    }
  }, [currentSavings, goalAmount, monthlyContribution, targetMonths])

  const timelineLabel =
    result.monthsToGoal === Infinity
      ? 'Add monthly savings'
      : result.monthsToGoal === 0
        ? 'Goal reached'
        : `${result.monthsToGoal} months`

  const status =
    result.remaining === 0
      ? 'You have reached this savings goal. Move the money into a dedicated account or start the next goal.'
      : result.contributionGap > 0
        ? `Add ${formatMoney(result.contributionGap, currency)} more per month to hit the target pace.`
        : 'Your current monthly contribution is enough for the target pace.'

  return (
    <ToolPanel>
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <Target className="h-4 w-4" aria-hidden="true" />
            Goal plan
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Plan the monthly pace
          </h2>
        </div>
        <div className="w-full sm:w-32">
          <SelectField
            label="Currency"
            value={currency}
            onChange={setCurrency}
            options={currencyOptions}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <NumberField
          label="Goal amount"
          value={goalAmount}
          onChange={setGoalAmount}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Already saved"
          value={currentSavings}
          onChange={setCurrentSavings}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Monthly contribution"
          value={monthlyContribution}
          onChange={setMonthlyContribution}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Target timeline"
          value={targetMonths}
          onChange={(value) => setTargetMonths(clamp(value, 1, 120))}
          suffix="months"
          min={1}
          max={120}
        />
      </div>

      <div className="mt-7 border-y border-gray-200 py-5" aria-live="polite">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Goal progress</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
              {formatPercent(result.progress)}
            </p>
          </div>
          <p className="text-right text-sm text-gray-500">
            {formatMoney(currentSavings, currency)} saved of{' '}
            {formatMoney(goalAmount, currency)}
          </p>
        </div>
        <div className="mt-4">
          <Meter value={result.progress} tone="emerald" />
        </div>
      </div>

      <dl className="grid border-b border-gray-200 sm:grid-cols-3">
        <ResultStat
          label="Still needed"
          value={formatMoney(result.remaining, currency)}
          tone={result.remaining === 0 ? 'emerald' : 'cyan'}
        />
        <ResultStat
          label="Time at current pace"
          value={timelineLabel}
          tone={result.monthsToGoal === Infinity ? 'rose' : 'emerald'}
        />
        <ResultStat
          label="Monthly needed"
          value={formatMoney(result.monthlyNeeded, currency)}
          tone={
            result.monthlyNeeded <= monthlyContribution ? 'emerald' : 'amber'
          }
          helper={`${targetMonths} month target`}
        />
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <PiggyBank className="h-4 w-4" aria-hidden="true" />
            Monthly rhythm
          </div>
          <p className="mt-3 text-sm text-gray-600">
            Save {formatMoney(result.monthlyNeeded, currency)} each month to
            finish in {targetMonths} months.
          </p>
        </section>
        <section>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            Current pace
          </div>
          <p className="mt-3 text-sm text-gray-600">{status}</p>
        </section>
      </div>
    </ToolPanel>
  )
}
