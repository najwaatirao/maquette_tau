'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronDown, Heart, Menu, Phone, Search, ShoppingBag, User, X } from 'lucide-react'
import { useUI } from '@/components/providers'
import { STORE_CONFIG } from '@/lib/config'
import { UNIVERSES, categoryHref } from '@/lib/catalog'
import { BRANDS, type BrandId } from '@/lib/products'
import { useCartTotals, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { MobileNav } from './mobile-nav'
import { SearchBox } from './search-box'

const ANNOUNCEMENTS = [
  'Offres Ramadan : jusqu’à -50 % sur une sélection',
  'Paiement à la livraison partout au Maroc',
  'Livraison offerte dès 700 MAD selon votre zone',
]

export function Header() {
  const [compact, setCompact] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  const { openCart } = useUI()
  const { itemCount, hydrated } = useCartTotals()
  const favCount = useStore((s) => s.favorites.length)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[80] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Aller au contenu
      </a>
      <div className="bg-navy text-navy-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs font-semibold md:text-[13px]">
          <p className="truncate md:hidden">{ANNOUNCEMENTS[0]}</p>
          <ul className="hidden items-center gap-6 md:flex">
            {ANNOUNCEMENTS.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <a href={STORE_CONFIG.supportPhoneHref} className="hidden items-center gap-1.5 whitespace-nowrap lg:flex">
            <Phone className="size-3.5" aria-hidden /> {STORE_CONFIG.supportPhone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className={cn('mx-auto flex max-w-7xl items-center gap-3 px-4 transition-[height] duration-200 md:gap-6', compact ? 'h-14' : 'h-16 md:h-[72px]')}>
          <button type="button" className="-ml-2 flex size-11 items-center justify-center rounded-lg hover:bg-secondary lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Ouvrir le menu">
            <Menu className="size-5" aria-hidden />
          </button>
          <Link href="/" className="shrink-0" aria-label="Taurus Maroc, accueil">
            <Image src="/taurus-logo.png" alt="Taurus" width={210} height={43} priority className={cn('w-auto transition-[height] duration-200', compact ? 'h-6' : 'h-7 md:h-8')} />
          </Link>
          <SearchBox className="hidden flex-1 md:block" />
          <nav aria-label="Raccourcis" className="ml-auto flex items-center md:ml-0">
            <button type="button" className="flex size-11 items-center justify-center rounded-lg hover:bg-secondary md:hidden" onClick={() => setSearchOpen((v) => !v)} aria-label="Rechercher" aria-expanded={searchOpen}>
              {searchOpen ? <X className="size-5" aria-hidden /> : <Search className="size-5" aria-hidden />}
            </button>
            <Link href="/compte" className="hidden size-11 items-center justify-center rounded-lg hover:bg-secondary sm:flex" aria-label="Mon compte">
              <User className="size-5" aria-hidden />
            </Link>
            <Link href="/favoris" className="relative flex size-11 items-center justify-center rounded-lg hover:bg-secondary" aria-label={`Favoris${favCount ? `, ${favCount} produits` : ''}`}>
              <Heart className="size-5" aria-hidden />
              {hydrated && favCount > 0 && <CountBubble value={favCount} />}
            </Link>
            <button type="button" onClick={() => openCart()} className="relative flex size-11 items-center justify-center rounded-lg hover:bg-secondary" aria-label={`Panier${hydrated ? `, ${itemCount} articles` : ''}`}>
              <ShoppingBag className="size-5" aria-hidden />
              {hydrated && itemCount > 0 && <CountBubble value={itemCount} tone="primary" />}
            </button>
          </nav>
        </div>
        {searchOpen && (
          <div className="border-t border-border px-4 py-3 md:hidden">
            <SearchBox autoFocus onNavigate={() => setSearchOpen(false)} />
          </div>
        )}

        <nav aria-label="Catégories" className="relative hidden border-t border-border lg:block" onMouseLeave={() => setMenu(null)}>
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {UNIVERSES.map((u) => (
              <li key={u.slug} onMouseEnter={() => setMenu(u.slug)}>
                <button
                  type="button"
                  aria-expanded={menu === u.slug}
                  onClick={() => setMenu((m) => (m === u.slug ? null : u.slug))}
                  onFocus={() => setMenu(null)}
                  className={cn('flex h-11 items-center gap-1 rounded-md px-3 text-sm font-bold transition-colors', menu === u.slug ? 'text-primary' : 'hover:text-primary')}
                >
                  {u.label}
                  <ChevronDown className="size-3.5" aria-hidden />
                </button>
              </li>
            ))}
            <li onMouseEnter={() => setMenu('marques')}>
              <button type="button" aria-expanded={menu === 'marques'} onClick={() => setMenu((m) => (m === 'marques' ? null : 'marques'))} className={cn('flex h-11 items-center gap-1 rounded-md px-3 text-sm font-bold', menu === 'marques' ? 'text-primary' : 'hover:text-primary')}>
                Nos marques <ChevronDown className="size-3.5" aria-hidden />
              </button>
            </li>
            <li className="ml-auto" onMouseEnter={() => setMenu(null)}>
              <Link href="/offres-ramadan" className="flex h-11 items-center rounded-md px-3 text-sm font-extrabold text-promo">
                Offres Ramadan
              </Link>
            </li>
            <li onMouseEnter={() => setMenu(null)}>
              <Link href="/packs" className="flex h-11 items-center rounded-md px-3 text-sm font-bold hover:text-primary">
                Packs
              </Link>
            </li>
          </ul>
          {menu && (
            <div className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg" onKeyDown={(e) => e.key === 'Escape' && setMenu(null)}>
              <div className="mx-auto max-w-7xl px-4 py-6">
                {menu === 'marques' ? (
                  <ul className="grid grid-cols-3 gap-4">
                    {(Object.keys(BRANDS) as BrandId[]).map((id) => (
                      <li key={id}>
                        <Link href={`/marque/${id}`} onClick={() => setMenu(null)} className="block rounded-lg border border-border p-4 hover:border-primary">
                          <span className="block text-base font-extrabold">{BRANDS[id].name}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{BRANDS[id].tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <MegaPanel slug={menu} onNavigate={() => setMenu(null)} />
                )}
              </div>
            </div>
          )}
        </nav>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}

function MegaPanel({ slug, onNavigate }: { slug: string; onNavigate: () => void }) {
  const universe = UNIVERSES.find((u) => u.slug === slug)
  if (!universe) return null
  return (
    <div className="flex gap-8">
      <div className="grid flex-1 grid-cols-4 gap-6">
        {universe.groups.map((group) => (
          <div key={group.slug}>
            <Link href={categoryHref(group.slug)} onClick={onNavigate} className="text-sm font-extrabold hover:text-primary">
              {group.label}
            </Link>
            <ul className="mt-2 flex flex-col">
              {group.children.map((leaf) => (
                <li key={leaf.slug}>
                  <Link href={categoryHref(leaf.slug)} onClick={onNavigate} className="block py-1.5 text-sm text-muted-foreground hover:text-primary">
                    {leaf.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href={categoryHref(universe.slug)} onClick={onNavigate} className="group flex w-56 shrink-0 flex-col rounded-xl bg-secondary p-4">
        <span className="relative aspect-square">
          <Image src={universe.image || '/placeholder.svg'} alt="" fill sizes="224px" className="object-contain mix-blend-multiply" />
        </span>
        <span className="mt-2 text-sm font-extrabold group-hover:text-primary">Tout l’univers {universe.label}</span>
      </Link>
    </div>
  )
}

function CountBubble({ value, tone = 'neutral' }: { value: number; tone?: 'primary' | 'neutral' }) {
  return (
    <span
      aria-hidden
      className={cn(
        'absolute right-0.5 top-0.5 flex min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold leading-5',
        tone === 'primary' ? 'bg-primary text-primary-foreground' : 'bg-navy text-navy-foreground',
      )}
    >
      {value > 99 ? '99+' : value}
    </span>
  )
}
