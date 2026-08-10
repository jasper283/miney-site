'use client'

import { CalendarDays, PieChart, Wallet } from 'lucide-react'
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

const envelopes = [
  { label: 'Groceries', ratio: 0.35, tone: 'cyan' },
  { label: 'Transport', ratio: 0.15, tone: 'emerald' },
  { label: 'Eating out', ratio: 0.15, tone: 'amber' },
  { label: 'Fun', ratio: 0.15, tone: 'cyan' },
  { label: 'Shopping', ratio: 0.1, tone: 'rose' },
  { label: 'Buffer', ratio: 0.1, tone: 'emerald' },
] as const

export function BudgetCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [income, setIncome] = useState(4200)
  const [fixedBills, setFixedBills] = useState(1850)
  const [debtPayments, setDebtPayments] = useState(250)
  const [savingsGoal, setSavingsGoal] = useState(700)
  const [days, setDays] = useState(30)

  const result = useMemo(() => {
    const fixedTotal = fixedBills + debtPayments
    const plannedFuture = savingsGoal + debtPayments
    const spendable = income - fixedBills - debtPayments - savingsGoal
    const dailyLimit = spendable / Math.max(days, 1)
    const savingsRate = income > 0 ? (plannedFuture / income) * 100 : 0
    const fixedLoad = income > 0 ? (fixedTotal / income) * 100 : 0

    return {
      fixedTotal,
      spendable,
      dailyLimit,
      savingsRate,
      fixedLoad,
      needsTarget: income * 0.5,
      wantsTarget: income * 0.3,
      futureTarget: income * 0.2,
    }
  }, [debtPayments, days, fixedBills, income, savingsGoal])

  const status =
    result.spendable < 0
      ? 'Your plan is over budget. Lower fixed costs, reduce the savings target, or raise income.'
      : result.fixedLoad > 65
        ? 'Fixed costs are taking most of the month. Keep flexible spending tight.'
        : 'Your monthly plan leaves room for daily spending and future goals.'

  return (
    <ToolPanel>
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-700">
            <PieChart className="h-4 w-4" aria-hidden="true" />
            Budget plan
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Build a monthly spending plan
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
          label="Monthly take-home income"
          value={income}
          onChange={setIncome}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Fixed bills"
          value={fixedBills}
          onChange={setFixedBills}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Debt payments"
          value={debtPayments}
          onChange={setDebtPayments}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Savings target"
          value={savingsGoal}
          onChange={setSavingsGoal}
          prefix={getCurrencySymbol(currency)}
        />
        <NumberField
          label="Days to budget for"
          value={days}
          onChange={(value) => setDays(clamp(value, 1, 31))}
          suffix="days"
          min={1}
          max={31}
        />
      </div>

      <dl
        className="mt-7 grid border-y border-gray-200 sm:grid-cols-3"
        aria-live="polite"
      >
        <ResultStat
          label="Spendable this month"
          value={formatMoney(result.spendable, currency)}
          tone={result.spendable < 0 ? 'rose' : 'cyan'}
        />
        <ResultStat
          label="Daily spending limit"
          value={formatMoney(result.dailyLimit, currency)}
          tone={result.dailyLimit < 0 ? 'rose' : 'emerald'}
          helper={`${days} day plan`}
        />
        <ResultStat
          label="Savings and debt rate"
          value={formatPercent(result.savingsRate)}
          tone={result.savingsRate >= 20 ? 'emerald' : 'amber'}
        />
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Wallet className="h-4 w-4" aria-hidden="true" />
            50/30/20 reference
          </div>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-gray-600">Needs target</dt>
                <dd className="font-semibold text-gray-900">
                  {formatMoney(result.needsTarget, currency)}
                </dd>
              </div>
              <Meter value={50} tone="cyan" />
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-gray-600">Wants target</dt>
                <dd className="font-semibold text-gray-900">
                  {formatMoney(result.wantsTarget, currency)}
                </dd>
              </div>
              <Meter value={30} tone="amber" />
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-gray-600">Future money target</dt>
                <dd className="font-semibold text-gray-900">
                  {formatMoney(result.futureTarget, currency)}
                </dd>
              </div>
              <Meter value={20} tone="emerald" />
            </div>
          </dl>
        </section>

        <section>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Suggested flexible envelopes
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            {envelopes.map((envelope) => (
              <div key={envelope.label}>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gray-600">{envelope.label}</dt>
                  <dd className="font-semibold text-gray-900">
                    {formatMoney(
                      Math.max(result.spendable, 0) * envelope.ratio,
                      currency,
                    )}
                  </dd>
                </div>
                <Meter value={envelope.ratio * 100} tone={envelope.tone} />
              </div>
            ))}
          </dl>
        </section>
      </div>

      <p className="mt-6 rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-600">
        {status}
      </p>
    </ToolPanel>
  )
}
