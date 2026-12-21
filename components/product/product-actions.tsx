'use client'

import { Check, GitCompareArrows, Heart, ShoppingBag } from 'lucide-react'
import { useUI } from '@/components/providers'
import { lineKey } from '@/lib/cart-math'
import { actions, useStore } from '@/lib/store'
import { getProduct, isPurchasable, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'

export function AddToCartButton({
  product,
  qty = 1,
  label = 'Ajouter au panier',
  compact = false,
  className,
}: {
  product: Product
  qty?: number
  label?: string
  compact?: boolean
  className?: string
}) {
  const { openCart } = useUI()
  const purchasable = isPurchasable(product)
  return (
    <button
      type="button"
      disabled={!purchasable}
      onClick={() => {
        if (actions.addProduct(product.id, qty)) openCart(lineKey({ type: 'product', id: product.id }))
      }}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground',
        className,
      )}
      aria-label={purchasable ? `${label} : ${product.name}` : `${product.name} indisponible`}
    >
      {purchasable ? (
        <>
          <ShoppingBag className="size-4" aria-hidden />
          {compact ? <span className="sm:hidden">Ajouter</span> : null}
          <span className={cn(compact && 'hidden sm:inline')}>{label}</span>
        </>
      ) : (
        <span>Indisponible</span>
      )}
    </button>
  )
}

export function FavoriteButton({ productId, className, withLabel = false }: { productId: string; className?: string; withLabel?: boolean }) {
  const active = useStore((s) => s.favorites.includes(productId))
  const { notify } = useUI()
  const name = getProduct(productId)?.shortName ?? ''
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Retirer ${name} des favoris` : `Ajouter ${name} aux favoris`}
      onClick={() => {
        const added = actions.toggleFavorite(productId)
        notify({ message: added ? 'Ajouté à vos favoris' : 'Retiré de vos favoris', tone: 'info' })
      }}
      className={cn(
        'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors duration-200',
        active ? 'text-promo' : 'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      <Heart className={cn('size-5', active && 'fill-current')} aria-hidden />
      {withLabel && <span>{active ? 'Dans vos favoris' : 'Ajouter aux favoris'}</span>}
    </button>
  )
}

export function CompareToggle({ productId, className, label = 'Comparer' }: { productId: string; className?: string; label?: string }) {
  const active = useStore((s) => s.compare.includes(productId))
  const count = useStore((s) => s.compare.length)
  const { notify } = useUI()
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => {
        const ok = actions.toggleCompare(productId)
        if (!ok) notify({ message: 'Le comparateur accepte 4 produits maximum.', tone: 'info' })
        else
          notify({
            message: active ? 'Retiré du comparateur' : `Ajouté au comparateur (${count + 1}/4)`,
            tone: 'info',
            action: active ? undefined : { label: 'Comparer', onClick: () => (window.location.href = '/comparateur') },
          })
      }}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold transition-colors duration-200',
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {active ? <Check className="size-4" aria-hidden /> : <GitCompareArrows className="size-4" aria-hidden />}
      {active ? 'Dans le comparateur' : label}
    </button>
  )
}
