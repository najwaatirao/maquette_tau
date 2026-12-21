'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useMemo, useRef, useState } from 'react'
import { Clock, Search, X } from 'lucide-react'
import { track } from '@/lib/analytics'
import { SEARCH_SUGGESTED_CATEGORIES, categoryHref } from '@/lib/catalog'
import { formatMAD } from '@/lib/format'
import { searchProducts } from '@/lib/products'
import { actions, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function SearchBox({ className, autoFocus = false, onNavigate }: { className?: string; autoFocus?: boolean; onNavigate?: () => void }) {
  const router = useRouter()
  const id = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const recent = useStore((s) => s.recentSearches)
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => (query.trim().length >= 2 ? searchProducts(query).slice(0, 5) : []), [query])
  const showRecent = query.trim().length < 2

  const submit = (value: string) => {
    const q = value.trim()
    if (!q) return
    actions.addRecentSearch(q)
    track('search', { search_term: q })
    setOpen(false)
    onNavigate?.()
    router.push(`/recherche?q=${encodeURIComponent(q)}`)
  }

  const goTo = (href: string) => {
    setOpen(false)
    onNavigate?.()
    router.push(href)
  }

  return (
    <div className={cn('relative', className)}>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          if (active >= 0 && results[active]) goTo(`/produit/${results[active].id}`)
          else submit(query)
        }}
      >
        <label htmlFor={`${id}-input`} className="sr-only">
          Rechercher un produit, une marque ou une référence
        </label>
        <div className="flex h-11 items-center rounded-lg border border-input bg-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="ml-3 size-4 shrink-0 text-muted-foreground" aria-hidden />
          <input
            ref={inputRef}
            id={`${id}-input`}
            type="search"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
            autoComplete="off"
            autoFocus={autoFocus}
            value={query}
            placeholder="Rechercher un produit, une marque, une référence…"
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(-1)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 150)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActive((i) => Math.min(i + 1, results.length - 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActive((i) => Math.max(i - 1, -1))
              } else if (event.key === 'Escape') setOpen(false)
            }}
            className="h-full min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className="flex size-10 items-center justify-center text-muted-foreground hover:text-foreground"
              aria-label="Effacer la recherche"
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
      </form>

      {open && (
        <div
          id={`${id}-list`}
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-border bg-popover p-3 shadow-xl"
        >
          {showRecent ? (
            <div className="flex flex-col gap-4">
              {recent.length > 0 && (
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Recherches récentes</p>
                    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => actions.clearRecentSearches()} className="min-h-9 px-1 text-xs font-semibold text-primary">
                      Effacer
                    </button>
                  </div>
                  <ul className="mt-1">
                    {recent.map((item) => (
                      <li key={item}>
                        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => submit(item)} className="flex min-h-10 w-full items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-secondary">
                          <Clock className="size-4 text-muted-foreground" aria-hidden />
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Catégories populaires</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SEARCH_SUGGESTED_CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => goTo(categoryHref(cat.slug))}
                      className="min-h-9 rounded-full border border-border px-3 text-sm font-semibold hover:border-primary hover:text-primary"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length > 0 ? (
            <div>
              <ul role="listbox" aria-label="Suggestions de produits">
                {results.map((product, i) => (
                  <li key={product.id} id={`${id}-opt-${i}`} role="option" aria-selected={active === i}>
                    <Link
                      href={`/produit/${product.id}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setOpen(false)
                        onNavigate?.()
                      }}
                      className={cn('flex items-center gap-3 rounded-md p-2 hover:bg-secondary', active === i && 'bg-secondary')}
                    >
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-secondary">
                        <Image src={product.images[0] || '/placeholder.svg'} alt="" fill sizes="48px" className="object-contain p-1 mix-blend-multiply" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-1 text-sm font-semibold">{product.name}</span>
                        <span className="text-xs text-muted-foreground">Réf. {product.sku}</span>
                      </span>
                      <span className="shrink-0 text-sm font-bold">{product.price !== null ? formatMAD(product.price) : 'Prix à venir'}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => submit(query)} className="mt-2 flex min-h-11 w-full items-center justify-center rounded-lg bg-secondary text-sm font-bold text-primary hover:bg-accent">
                Voir tous les résultats pour « {query.trim()} »
              </button>
            </div>
          ) : (
            <div className="p-2 text-sm">
              <p className="font-semibold">Aucun résultat pour « {query.trim()} »</p>
              <p className="mt-1 text-muted-foreground">Essayez une autre orthographe ou explorez une catégorie :</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SEARCH_SUGGESTED_CATEGORIES.slice(0, 3).map((cat) => (
                  <button key={cat.slug} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => goTo(categoryHref(cat.slug))} className="min-h-9 rounded-full border border-border px-3 font-semibold hover:border-primary">
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
