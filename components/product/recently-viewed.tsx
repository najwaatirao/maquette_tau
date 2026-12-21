'use client'

import { useEffect } from 'react'
import { SectionHeading } from '@/components/site/section'
import { track } from '@/lib/analytics'
import { getProduct, getProducts } from '@/lib/products'
import { actions, useStore } from '@/lib/store'
import { ProductCard } from './product-card'

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const recent = useStore((s) => s.recent)
  const products = getProducts(recent.filter((id) => id !== excludeId)).slice(0, 4)
  if (products.length === 0) return null
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14" aria-label="Récemment consultés">
      <SectionHeading title="Récemment consultés" />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TrackProductView({ productId }: { productId: string }) {
  useEffect(() => {
    actions.addRecent(productId)
    const product = getProduct(productId)
    if (product) track('view_item', { value: product.price, items: [{ item_id: product.sku, item_name: product.name, price: product.price }] })
  }, [productId])
  return null
}
