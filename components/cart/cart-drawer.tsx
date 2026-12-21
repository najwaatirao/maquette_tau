'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useUI } from '@/components/providers'
import { formatMAD, pluralize } from '@/lib/format'
import { getProducts, isPurchasable } from '@/lib/products'
import { actions, useCartTotals } from '@/lib/store'
import { FreeShippingProgress, QtyStepper } from './cart-parts'

export function CartDrawer() {
  const { cartOpen, closeCart, lastAddedKey, openCart, notify } = useUI()
  const totals = useCartTotals()
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!cartOpen) return
    returnFocus.current = document.activeElement as HTMLElement
    const scrollY = window.scrollY
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      window.scrollTo({ top: scrollY })
      returnFocus.current?.focus?.()
    }
  }, [cartOpen, closeCart])

  if (!cartOpen) return null

  const added = totals.lines.find((line) => line.key === lastAddedKey)
  const inCart = new Set(totals.lines.map((line) => line.id))
  const bundleIds = new Set(totals.lines.flatMap((line) => line.bundleProducts?.map((p) => p.id) ?? []))
  const suggestion = getProducts(totals.lines.flatMap((line) => line.product?.complements ?? []))
    .filter((item) => !inCart.has(item.id) && !bundleIds.has(item.id) && isPurchasable(item))[0]

  return (
    <div className="fixed inset-0 z-[60]">
      <button type="button" aria-label="Fermer le panier" className="absolute inset-0 bg-navy/50 animate-in fade-in duration-200" onClick={closeCart} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        tabIndex={-1}
        className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-2xl bg-background shadow-2xl outline-none animate-in slide-in-from-bottom duration-200 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[440px] md:rounded-none md:slide-in-from-right md:slide-in-from-bottom-0"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <h2 id="cart-drawer-title" className="text-lg font-extrabold">
            Mon panier{' '}
            {totals.hydrated && <span className="font-semibold text-muted-foreground">({pluralize(totals.itemCount, 'article', 'articles')})</span>}
          </h2>
          <button type="button" onClick={closeCart} className="flex size-11 items-center justify-center rounded-lg hover:bg-secondary -mr-2" aria-label="Fermer le panier">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {!totals.hydrated ? (
          <DrawerFallback onRetry={() => openCart(lastAddedKey)} />
        ) : totals.itemCount === 0 ? (
          <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" aria-hidden />
            <p className="text-base font-bold">Votre panier est vide</p>
            <Link href="/categorie/tous" onClick={closeCart} className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover">
              Découvrir nos produits
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {added && (
                <p className="mb-4 flex items-center gap-2 rounded-lg bg-success-soft px-3 py-2.5 text-sm font-bold text-success" role="status">
                  <CheckCircle2 className="size-4" aria-hidden />
                  {added.type === 'bundle' ? 'Pack ajouté au panier' : 'Produit ajouté au panier'}
                </p>
              )}
              <FreeShippingProgress subtotal={totals.subtotal} eligible={totals.freeShippingEligible} />
              <ul className="mt-4 flex flex-col divide-y divide-border">
                {totals.lines.map((line) => (
                  <li key={line.key} className="flex gap-3 py-4">
                    <Link href={line.href} onClick={closeCart} className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image src={line.image || '/placeholder.svg'} alt={line.name} fill sizes="80px" className="object-contain p-2 mix-blend-multiply" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <Link href={line.href} onClick={closeCart} className="line-clamp-2 text-sm font-semibold leading-snug hover:underline">
                        {line.name}
                      </Link>
                      {line.bundleProducts && (
                        <p className="text-xs text-muted-foreground">{line.bundleProducts.map((p) => p.shortName).join(' + ')}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Prix unitaire : {formatMAD(line.unitPrice)}</p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <QtyStepper size="sm" value={line.qty} label={line.name} onChange={(qty) => actions.setQty(line, qty)} />
                        <span className="text-sm font-extrabold tabular-nums">{formatMAD(line.lineTotal)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const removed = actions.remove(line)
                        if (removed) notify({ message: 'Article retiré du panier', action: { label: 'Annuler', onClick: () => actions.restore(removed) } })
                      }}
                      className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground -mr-2 -mt-2"
                      aria-label={`Retirer ${line.name} du panier`}
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              {suggestion && suggestion.price !== null && (
                <div className="mt-2 rounded-lg border border-border p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Pour compléter votre achat</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-secondary">
                      <Image src={suggestion.images[0] || '/placeholder.svg'} alt="" fill sizes="56px" className="object-contain p-1.5 mix-blend-multiply" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold">{suggestion.name}</p>
                      <p className="text-sm font-bold">{formatMAD(suggestion.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => actions.addProduct(suggestion.id)}
                      className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary text-primary hover:bg-accent"
                      aria-label={`Ajouter ${suggestion.name} au panier`}
                    >
                      <Plus className="size-4" aria-hidden />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="border-t border-border bg-background px-5 pb-5 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold">Sous-total</span>
                <span className="text-xl font-extrabold tabular-nums">{formatMAD(totals.subtotal)}</span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">Frais de livraison calculés à l’étape suivante.</p>
              <div className="mt-4 flex flex-col gap-2">
                <Link href="/panier" onClick={closeCart} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground transition-colors duration-200 hover:bg-primary-hover">
                  Voir mon panier
                </Link>
                <button type="button" onClick={closeCart} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-input text-sm font-bold hover:bg-secondary">
                  Continuer mes achats
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function DrawerFallback({ onRetry }: { onRetry: () => void }) {
  const timedOut = useTimeout(2500)
  if (!timedOut)
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground" role="status">
        <Loader2 className="size-4 animate-spin" aria-hidden /> Chargement de votre panier…
      </div>
    )
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center" role="alert">
      <p className="font-bold">Le panier n’a pas pu être chargé.</p>
      <div className="flex gap-2">
        <button type="button" onClick={onRetry} className="min-h-11 rounded-lg border border-input px-4 text-sm font-bold">
          Réessayer
        </button>
        <a href="/panier" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">
          Accéder à mon panier
        </a>
      </div>
    </div>
  )
}

function useTimeout(ms: number) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), ms)
    return () => window.clearTimeout(id)
  }, [ms])
  return done
}
