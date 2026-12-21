'use client'

import { Minus, Plus, Truck } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/config'
import { formatMAD } from '@/lib/format'
import { MAX_QTY } from '@/lib/store'
import { cn } from '@/lib/utils'

export function QtyStepper({
  value,
  onChange,
  label,
  size = 'md',
}: {
  value: number
  onChange: (next: number) => void
  label: string
  size?: 'sm' | 'md'
}) {
  const btn = cn(
    'flex items-center justify-center text-foreground transition-colors duration-150 hover:bg-secondary disabled:text-muted-foreground/50 disabled:hover:bg-transparent',
    size === 'sm' ? 'size-9' : 'size-11',
  )
  return (
    <div className="inline-flex items-center rounded-lg border border-input bg-card" role="group" aria-label={`Quantité : ${label}`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Diminuer la quantité">
        <Minus className="size-4" aria-hidden />
      </button>
      <span className={cn('text-center text-sm font-bold tabular-nums', size === 'sm' ? 'w-7' : 'w-9')} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Augmenter la quantité">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  )
}

export function FreeShippingProgress({
  subtotal,
  eligible,
  className,
}: {
  subtotal: number
  /** null = city not chosen yet */
  eligible: boolean | null
  className?: string
}) {
  const threshold = STORE_CONFIG.freeShippingThreshold
  const remaining = Math.max(threshold - subtotal, 0)
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100))
  const reached = remaining === 0
  if (eligible === false) {
    return (
      <div className={cn('rounded-lg bg-secondary p-3 text-sm text-muted-foreground', className)}>
        <p className="flex items-center gap-2">
          <Truck className="size-4 shrink-0" aria-hidden />
          La livraison offerte n’est pas disponible pour votre zone de livraison.
        </p>
      </div>
    )
  }
  return (
    <div className={cn('rounded-lg p-3', reached ? 'bg-success-soft' : 'bg-accent', className)}>
      <p className={cn('flex items-start gap-2 text-sm font-semibold', reached ? 'text-success' : 'text-accent-foreground')} aria-live="polite">
        <Truck className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          {reached
            ? 'Bonne nouvelle, votre livraison est offerte !'
            : `Plus que ${formatMAD(remaining)} pour profiter de la livraison offerte !`}
        </span>
      </p>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-card"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={threshold}
        aria-valuenow={Math.min(subtotal, threshold)}
        aria-label="Progression vers la livraison offerte"
      >
        <div
          className={cn('h-full rounded-full transition-[width] duration-200', reached ? 'bg-success' : 'bg-primary')}
          style={{ width: `${pct}%` }}
        />
      </div>
      {eligible === null && (
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Dès {formatMAD(threshold)} d’achat, selon votre zone de livraison (confirmée à l’étape Livraison).
        </p>
      )}
    </div>
  )
}
