'use client'

import clsx from 'clsx'
import type { ReactNode } from 'react'

type NumberFieldProps = {
  label: string
  value: number
  onChange: (value: number) => void
  prefix?: string
  suffix?: string
  min?: number
  max?: number
  step?: number
}

export function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = 1,
}: NumberFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <span className="mt-2 flex min-h-12 items-center rounded-lg border border-gray-200 bg-white px-3 shadow-sm transition focus-within:border-cyan-400 focus-within:ring-4 focus-within:ring-cyan-500/10">
        {prefix ? (
          <span className="mr-2 shrink-0 text-sm font-semibold text-gray-500">
            {prefix}
          </span>
        ) : null}
        <input
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => {
            const nextValue = Number(event.target.value)
            onChange(Number.isFinite(nextValue) ? nextValue : 0)
          }}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-gray-900 outline-none"
        />
        {suffix ? (
          <span className="ml-2 shrink-0 text-sm font-semibold text-gray-500">
            {suffix}
          </span>
        ) : null}
      </span>
    </label>
  )
}

type SelectFieldProps<TValue extends string> = {
  label: string
  value: TValue
  onChange: (value: TValue) => void
  options: readonly { code?: TValue; value?: TValue; label: string }[]
}

export function SelectField<TValue extends string>({
  label,
  value,
  onChange,
  options,
}: SelectFieldProps<TValue>) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as TValue)}
        className="mt-2 min-h-12 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base text-gray-900 shadow-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      >
        {options.map((option) => {
          const optionValue = option.value ?? option.code

          return (
            <option key={optionValue} value={optionValue}>
              {option.label}
            </option>
          )
        })}
      </select>
    </label>
  )
}

export function ResultStat({
  label,
  value,
  tone = 'gray',
  helper,
}: {
  label: string
  value: string
  tone?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'gray'
  helper?: string
}) {
  const toneClasses = {
    cyan: 'text-cyan-700',
    emerald: 'text-emerald-700',
    amber: 'text-amber-700',
    rose: 'text-rose-700',
    gray: 'text-gray-900',
  }

  return (
    <div className="border-t border-gray-200 py-4 first:border-t-0 sm:border-t-0 sm:border-l sm:px-5 sm:first:border-l-0">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd
        className={clsx(
          'mt-1 text-2xl font-semibold tracking-tight',
          toneClasses[tone],
        )}
      >
        {value}
      </dd>
      {helper ? <p className="mt-1 text-sm text-gray-500">{helper}</p> : null}
    </div>
  )
}

export function Meter({
  value,
  tone = 'cyan',
}: {
  value: number
  tone?: 'cyan' | 'emerald' | 'amber' | 'rose'
}) {
  const toneClasses = {
    cyan: 'bg-cyan-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
  }

  return (
    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
      <div
        className={clsx('h-full rounded-full', toneClasses[tone])}
        style={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
      />
    </div>
  )
}

export function ToolPanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}
