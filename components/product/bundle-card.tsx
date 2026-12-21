'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus, ShoppingBag } from 'lucide-react'
import { useUI } from '@/components/providers'
import { formatMAD } from '@/lib/format'
import { getBundlePricing } from '@/lib/products'
import { actions } from '@/lib/store'

export function BundleCard({ bundleId }: { bundleId: string }) {
  const { openCart } = useUI()
  const pricing = getBundlePricing(bundleId)
  if (!pricing) return null
  const { bundle, products, price, separateTotal, savings, available } = pricing
  return (
    <article id={bundle.id} className="flex h-full scroll-mt-32 flex-col rounded-xl border border-border bg-card p-4 md:p-5">
      <div className="flex items-center gap-1 rounded-lg bg-sand p-3">
        {products.map((item, i) => (
          <div key={item.id} className="flex flex-1 items-center gap-1">
            {i > 0 && <Plus className="size-4 shrink-0 text-gold" aria-hidden />}
            <Link href={`/produit/${item.id}`} className="relative aspect-square flex-1" aria-label={item.name}>
              <Image src={item.images[0] || '/placeholder.svg'} alt="" fill sizes="120px" className="object-contain mix-blend-multiply" />
            </Link>
          </div>
        ))}
      </div>
      <h3 className="mt-4 text-lg font-extrabold">{bundle.name}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{bundle.description}</p>
      <ul className="mt-3 flex flex-col gap-1 text-sm">
        {products.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span className="line-clamp-1">{item.shortName}</span>
            <span className="shrink-0 tabular-nums text-muted-foreground">{item.price !== null ? formatMAD(item.price) : '—'}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-2xl font-extrabold text-promo">{formatMAD(price)}</span>
          {savings > 0 && (
            <span className="text-sm text-muted-foreground line-through">
              <span className="sr-only">Prix séparé : </span>
              {formatMAD(separateTotal)}
            </span>
          )}
        </div>
        {savings > 0 && <p className="text-sm font-bold text-success">Vous économisez {formatMAD(savings)}</p>}
        <button
          type="button"
          disabled={!available}
          onClick={() => actions.addBundle(bundle.id) && openCart(`bundle:${bundle.id}`)}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover disabled:bg-secondary disabled:text-muted-foreground"
        >
          <ShoppingBag className="size-4" aria-hidden />
          {available ? 'Ajouter le pack au panier' : 'Pack momentanément indisponible'}
        </button>
      </div>
    </article>
  )
}
