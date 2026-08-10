'use client'

import { Plus, Receipt, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'

import {
  NumberField,
  ResultStat,
  SelectField,
  ToolPanel,
} from '@/components/tools/CalculatorPrimitives'
import {
  currencyOptions,
  formatMoney,
  getCurrencySymbol,
  type CurrencyCode,
} from '@/components/tools/finance'

type BillingCycle = 'monthly' | 'yearly' | 'weekly'

type Subscription = {
  id: number
  name: string
  amount: number
  cycle: BillingCycle
  active: boolean
}

const billingOptions = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'weekly', label: 'Weekly' },
] as const

const defaultSubscriptions: Subscription[] = [
  { id: 1, name: 'Streaming', amount: 15.99, cycle: 'monthly', active: true },
  { id: 2, name: 'Cloud storage', amount: 2.99, cycle: 'monthly', active: true },
  { id: 3, name: 'Gym', amount: 39, cycle: 'monthly', active: true },
  { id: 4, name: 'Annual app', amount: 79, cycle: 'yearly', active: true },
]

function toMonthlyAmount(subscription: Subscription) {
  if (subscription.cycle === 'weekly') {
    return (subscription.amount * 52) / 12
  }

  if (subscription.cycle === 'yearly') {
    return subscription.amount / 12
  }

  return subscription.amount
}

export function SubscriptionCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [subscriptions, setSubscriptions] = useState(defaultSubscriptions)

  const result = useMemo(() => {
    const activeSubscriptions = subscriptions.filter(
      (subscription) => subscription.active,
    )
    const pausedSubscriptions = subscriptions.filter(
      (subscription) => !subscription.active,
    )
    const monthlyTotal = activeSubscriptions.reduce(
      (sum, subscription) => sum + toMonthlyAmount(subscription),
      0,
    )
    const pausedMonthlyTotal = pausedSubscriptions.reduce(
      (sum, subscription) => sum + toMonthlyAmount(subscription),
      0,
    )
    const largest = activeSubscriptions.reduce<Subscription | null>(
      (current, subscription) => {
        if (!current) {
          return subscription
        }

        return toMonthlyAmount(subscription) > toMonthlyAmount(current)
          ? subscription
          : current
      },
      null,
    )

    return {
      activeCount: activeSubscriptions.length,
      monthlyTotal,
      annualTotal: monthlyTotal * 12,
      fiveYearTotal: monthlyTotal * 60,
      pausedAnnualSavings: pausedMonthlyTotal * 12,
      largest,
    }
  }, [subscriptions])

  function updateSubscription(
    id: number,
    updater: (subscription: Subscription) => Subscription,
  ) {
    setSubscriptions((current) =>
      current.map((subscription) =>
        subscription.id === id ? updater(subscription) : subscription,
      ),
    )
  }

  function addSubscription() {
    setSubscriptions((current) => [
      ...current,
      {
        id: Math.max(...current.map((subscription) => subscription.id), 0) + 1,
        name: 'New subscription',
        amount: 9.99,
        cycle: 'monthly',
        active: true,
      },
    ])
  }

  function removeSubscription(id: number) {
    setSubscriptions((current) =>
      current.filter((subscription) => subscription.id !== id),
    )
  }

  return (
    <ToolPanel>
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
            <Receipt className="h-4 w-4" aria-hidden="true" />
            Subscription audit
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Add the recurring charges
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

      <div className="mt-6 space-y-3">
        {subscriptions.map((subscription) => (
          <div
            key={subscription.id}
            className="grid gap-3 border-b border-gray-100 pb-3 last:border-b-0 last:pb-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_auto_auto] lg:items-end"
          >
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Name</span>
              <input
                value={subscription.name}
                onChange={(event) =>
                  updateSubscription(subscription.id, (current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                className="mt-2 min-h-12 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base text-gray-900 shadow-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
              />
            </label>

            <NumberField
              label="Amount"
              value={subscription.amount}
              onChange={(value) =>
                updateSubscription(subscription.id, (current) => ({
                  ...current,
                  amount: value,
                }))
              }
              prefix={getCurrencySymbol(currency)}
              step={0.01}
            />

            <SelectField
              label="Cycle"
              value={subscription.cycle}
              onChange={(value) =>
                updateSubscription(subscription.id, (current) => ({
                  ...current,
                  cycle: value,
                }))
              }
              options={billingOptions}
            />

            <label className="flex min-h-12 items-center gap-2 rounded-lg border border-gray-200 px-3 text-sm font-medium text-gray-700 lg:mb-0">
              <input
                type="checkbox"
                checked={subscription.active}
                onChange={(event) =>
                  updateSubscription(subscription.id, (current) => ({
                    ...current,
                    active: event.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
              />
              Keep
            </label>

            <button
              type="button"
              title="Remove subscription"
              aria-label={`Remove ${subscription.name}`}
              onClick={() => removeSubscription(subscription.id)}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-200 px-3 text-gray-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addSubscription}
        className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add subscription
      </button>

      <dl
        className="mt-7 grid border-y border-gray-200 sm:grid-cols-3"
        aria-live="polite"
      >
        <ResultStat
          label="Monthly total"
          value={formatMoney(result.monthlyTotal, currency)}
          tone="cyan"
          helper={`${result.activeCount} active`}
        />
        <ResultStat
          label="Yearly total"
          value={formatMoney(result.annualTotal, currency)}
          tone="amber"
        />
        <ResultStat
          label="Five year cost"
          value={formatMoney(result.fiveYearTotal, currency)}
          tone="rose"
        />
      </dl>

      <div className="mt-6 grid gap-4 text-sm text-gray-600 sm:grid-cols-2">
        <p className="rounded-lg bg-gray-50 px-4 py-3">
          Your largest active subscription is{' '}
          <span className="font-semibold text-gray-900">
            {result.largest?.name ?? 'none'}
          </span>
          {result.largest
            ? ` at ${formatMoney(toMonthlyAmount(result.largest), currency)} per month.`
            : '.'}
        </p>
        <p className="rounded-lg bg-gray-50 px-4 py-3">
          Paused items would save{' '}
          <span className="font-semibold text-gray-900">
            {formatMoney(result.pausedAnnualSavings, currency)}
          </span>{' '}
          per year.
        </p>
      </div>
    </ToolPanel>
  )
}
