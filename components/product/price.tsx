import { cn } from '@/lib/utils'
import { formatMAD } from '@/lib/format'
import { discountPercent, type Product, type StockStatus } from '@/lib/products'

export function Price({
  product,
  size = 'md',
  className,
}: {
  product: Product
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  if (product.price === null) {
    return <p className={cn('text-sm font-semibold text-muted-foreground', className)}>Prix bientôt communiqué</p>
  }
  const pct = discountPercent(product)
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-0.5', className)}>
      <span
        className={cn(
          'font-extrabold tracking-tight',
          pct ? 'text-promo' : 'text-foreground',
          size === 'sm' && 'text-base',
          size === 'md' && 'text-xl',
          size === 'lg' && 'text-3xl md:text-4xl',
        )}
      >
        {formatMAD(product.price)}
      </span>
      {pct && product.oldPrice && (
        <>
          <span className={cn('text-muted-foreground line-through', size === 'lg' ? 'text-base' : 'text-sm')}>
            <span className="sr-only">Prix précédent : </span>
            {formatMAD(product.oldPrice)}
          </span>
        </>
      )}
    </div>
  )
}

export function DiscountBadge({ product, className }: { product: Product; className?: string }) {
  const pct = discountPercent(product)
  if (!pct) return null
  return (
    <span className={cn('inline-flex items-center rounded-md bg-promo px-2 py-1 text-xs font-bold text-promo-foreground', className)}>
      -{pct}&nbsp;%
    </span>
  )
}

const STOCK_LABELS: Record<StockStatus, { label: string; dot: string; text: string }> = {
  'en-stock': { label: 'En stock', dot: 'bg-success', text: 'text-success' },
  'stock-limite': { label: 'Stock limité', dot: 'bg-warning', text: 'text-warning' },
  indisponible: { label: 'Indisponible', dot: 'bg-muted-foreground', text: 'text-muted-foreground' },
}

export function StockBadge({ status, className }: { status: StockStatus; className?: string }) {
  const s = STOCK_LABELS[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold', s.text, className)}>
      <span className={cn('size-2 rounded-full', s.dot)} aria-hidden />
      {s.label}
    </span>
  )
}
