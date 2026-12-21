import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/config'
import { UNIVERSES, categoryHref } from '@/lib/catalog'
import { BRANDS, type BrandId } from '@/lib/products'
import { ReassuranceStrip } from './reassurance'

export function Footer() {
  return (
    <footer className="mt-16 bg-navy text-navy-foreground">
      <div className="border-b border-navy-foreground/10">
        <ReassuranceStrip tone="dark" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-lg font-extrabold">Taurus Maroc</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-navy-foreground/75">
            Distributeur des marques Taurus, Solac et Mellerware au Maroc. Électroménager garanti 2 ans, livré dans tout le royaume.
          </p>
          <ul className="mt-4 flex flex-col gap-1 text-sm">
            <li>
              <a href={STORE_CONFIG.supportPhoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
                <Phone className="size-4" aria-hidden /> {STORE_CONFIG.supportPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${STORE_CONFIG.supportEmail}`} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
                <Mail className="size-4" aria-hidden /> {STORE_CONFIG.supportEmail}
              </a>
            </li>
          </ul>
        </div>
        <FooterCol title="Univers" links={UNIVERSES.map((u) => ({ label: u.label, href: categoryHref(u.slug) }))} />
        <FooterCol
          title="Marques et offres"
          links={[
            ...(Object.keys(BRANDS) as BrandId[]).map((id) => ({ label: BRANDS[id].name, href: `/marque/${id}` })),
            { label: 'Offres Ramadan', href: '/offres-ramadan' },
            { label: 'Packs', href: '/packs' },
          ]}
        />
        <FooterCol
          title="Aide"
          links={[
            { label: 'Suivre ma commande', href: '/suivi-commande' },
            { label: 'Livraison', href: '/aide#livraison' },
            { label: 'Retours', href: '/aide#retours' },
            { label: 'Garantie 2 ans', href: '/aide#garantie' },
            { label: 'Mon compte', href: '/compte' },
          ]}
        />
      </div>
      <div className="border-t border-navy-foreground/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-navy-foreground/60">
          © {new Date().getFullYear()} Taurus Maroc. Prix en dirhams marocains (MAD), TVA incluse. Prototype de démonstration.
        </p>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-sm font-extrabold">{title}</p>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-10 items-center text-sm text-navy-foreground/75 hover:text-navy-foreground hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
