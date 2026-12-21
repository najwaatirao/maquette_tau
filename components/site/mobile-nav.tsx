'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Phone, X } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/config'
import { UNIVERSES, categoryHref } from '@/lib/catalog'
import { BRANDS, type BrandId } from '@/lib/products'

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [level, setLevel] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      setLevel(null)
    }
  }, [open, onClose])

  if (!open) return null
  const universe = UNIVERSES.find((u) => u.slug === level)
  const linkCls = 'flex min-h-12 items-center justify-between border-b border-border px-5 text-[15px] font-semibold'

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button type="button" className="absolute inset-0 bg-navy/50" aria-label="Fermer le menu" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Menu" className="absolute inset-y-0 left-0 flex w-[88vw] max-w-sm flex-col bg-background animate-in slide-in-from-left duration-200">
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {universe ? (
            <button type="button" onClick={() => setLevel(null)} className="flex min-h-11 items-center gap-1 px-2 text-sm font-bold">
              <ChevronLeft className="size-4" aria-hidden /> Retour
            </button>
          ) : (
            <span className="px-2 text-base font-extrabold">Menu</span>
          )}
          <button type="button" onClick={onClose} className="flex size-11 items-center justify-center" aria-label="Fermer le menu" autoFocus>
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto" aria-label="Navigation mobile">
          {universe ? (
            <div>
              <Link href={categoryHref(universe.slug)} onClick={onClose} className={`${linkCls} text-primary`}>
                Tout l’univers {universe.label}
              </Link>
              {universe.groups.map((group) => (
                <div key={group.slug}>
                  <p className="bg-secondary px-5 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{group.label}</p>
                  {group.children.map((leaf) => (
                    <Link key={leaf.slug} href={categoryHref(leaf.slug)} onClick={onClose} className={linkCls}>
                      {leaf.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div>
              <Link href="/offres-ramadan" onClick={onClose} className={`${linkCls} text-promo`}>
                Offres Ramadan
              </Link>
              {UNIVERSES.map((u) => (
                <button key={u.slug} type="button" onClick={() => setLevel(u.slug)} className={`${linkCls} w-full text-left`}>
                  {u.label}
                  <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                </button>
              ))}
              <Link href="/packs" onClick={onClose} className={linkCls}>
                Packs
              </Link>
              <p className="bg-secondary px-5 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Nos marques</p>
              {(Object.keys(BRANDS) as BrandId[]).map((id) => (
                <Link key={id} href={`/marque/${id}`} onClick={onClose} className={linkCls}>
                  {BRANDS[id].name}
                </Link>
              ))}
              <p className="bg-secondary px-5 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Aide</p>
              <Link href="/suivi-commande" onClick={onClose} className={linkCls}>Suivre ma commande</Link>
              <Link href="/compte" onClick={onClose} className={linkCls}>Mon compte</Link>
              <Link href="/aide" onClick={onClose} className={linkCls}>Livraison, retours et garantie</Link>
            </div>
          )}
        </nav>
        <a href={STORE_CONFIG.supportPhoneHref} className="flex min-h-12 items-center gap-2 border-t border-border px-5 text-sm font-bold text-primary">
          <Phone className="size-4" aria-hidden /> {STORE_CONFIG.supportPhone}
        </a>
      </div>
    </div>
  )
}
