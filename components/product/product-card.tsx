import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { BRANDS, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'
import { DiscountBadge, Price, StockBadge } from './price'
import { AddToCartButton, CompareToggle, FavoriteButton } from './product-actions'

export function ProductCard({ product, priority = false, className }: { product: Product; priority?: boolean; className?: string }) {
  const href = `/produit/${product.id}`
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-xl border border-border bg-card p-3 transition-shadow duration-200 hover:shadow-[0_8px_24px_-12px_rgba(16,42,67,0.25)] md:p-4',
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary">
        <Link href={href} tabIndex={-1} aria-hidden>
          <Image
            src={product.images[0] || '/placeholder.svg'}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 260px, (min-width: 768px) 30vw, 45vw"
            className="object-contain p-4 mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          <DiscountBadge product={product} />
          {product.isNew && (
            <span className="rounded-md bg-navy px-2 py-1 text-xs font-bold text-navy-foreground">Nouveau</span>
          )}
        </div>
        <FavoriteButton productId={product.id} className="absolute right-1 top-1 bg-card/90" />
      </div>
      <div className="mt-3 flex flex-1 flex-col gap-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{BRANDS[product.brand].name}</p>
        <h3 className="text-sm font-semibold leading-snug text-foreground md:text-[15px]">
          <Link href={href} className="line-clamp-2 min-h-10 after:absolute after:inset-0 after:content-[''] focus-visible:underline">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.highlights.join(' · ')}</p>
        {product.rating && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-gold text-gold" aria-hidden />
            <span>
              {product.rating.value.toLocaleString('fr-FR')}/5 ({product.rating.count} avis)
            </span>
          </p>
        )}
        <StockBadge status={product.stock} />
        <div className="mt-auto pt-2">
          <Price product={product} size="md" />
        </div>
        <div className="relative z-10 mt-2 flex flex-col gap-1">
          <AddToCartButton product={product} compact className="w-full" />
          {product.comparables.length > 0 && <CompareToggle productId={product.id} className="self-start" />}
        </div>
      </div>
    </article>
  )
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4', className)}>
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard product={product} priority={i < 2} />
        </li>
      ))}
    </ul>
  )
}
