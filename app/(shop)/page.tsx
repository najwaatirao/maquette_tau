import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BundleCard } from '@/components/product/bundle-card'
import { ProductCard } from '@/components/product/product-card'
import { ReassuranceStrip } from '@/components/site/reassurance'
import { SectionHeading } from '@/components/site/section'
import { RecentlyViewed } from '@/components/product/recently-viewed'
import { UNIVERSES, categoryHref } from '@/lib/catalog'
import { BRANDS, BUNDLES, PRODUCTS, discountPercent, getProduct, type BrandId } from '@/lib/products'

export default function HomePage() {
  const offers = PRODUCTS.filter((item) => discountPercent(item))
    .sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0))
    .slice(0, 8)
  const bestSellers = PRODUCTS.filter((item) => item.rating && item.price !== null)
    .sort((a, b) => (b.rating?.count ?? 0) - (a.rating?.count ?? 0))
    .slice(0, 4)

  return (
    <>
      <Hero />
      <ReassuranceStrip className="border-b border-border" />

      <section className="mx-auto max-w-7xl px-4 pt-12" aria-labelledby="univers-title">
        <h2 id="univers-title" className="mb-5 text-2xl font-extrabold tracking-tight md:text-3xl">
          Nos univers
        </h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {UNIVERSES.map((u) => (
            <li key={u.slug}>
              <Link href={categoryHref(u.slug)} className="group flex h-full flex-col rounded-xl bg-secondary p-4 transition-colors hover:bg-accent">
                <span className="relative aspect-square">
                  <Image src={u.image || '/placeholder.svg'} alt="" fill sizes="(min-width: 768px) 20vw, 45vw" className="object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105" />
                </span>
                <span className="mt-3 text-sm font-extrabold group-hover:text-primary md:text-base">{u.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14" aria-label="Offres Ramadan">
        <SectionHeading eyebrow="Jusqu’à -50 %" title="Les offres Ramadan" href="/offres-ramadan" />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
          {offers.map((product) => (
            <li key={product.id} className="w-[46vw] shrink-0 snap-start md:w-auto">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 bg-sand py-12" aria-label="Packs">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Plus d’économies" title="Nos packs pour le ftour et la famille" href="/packs" linkLabel="Tous les packs" />
          <ul className="grid gap-4 md:grid-cols-3">
            {BUNDLES.map((bundle) => (
              <li key={bundle.id}>
                <BundleCard bundleId={bundle.id} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14" aria-label="Meilleures ventes">
        <SectionHeading title="Les plus appréciés" href="/categorie/tous" />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {bestSellers.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14" aria-label="Inspiration">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { img: '/images/lifestyle-cuisine.png', title: 'Cuisinez plus vite, partagez plus', href: categoryHref('cuisine'), label: 'Univers Cuisine' },
            { img: '/images/lifestyle-maison.png', title: 'Une maison nette sans effort', href: categoryHref('entretien-maison'), label: 'Entretien maison' },
            { img: '/images/lifestyle-beaute.png', title: 'Votre routine beauté, version salon', href: categoryHref('beaute'), label: 'Beauté et bien-être' },
          ].map((tile) => (
            <Link key={tile.href} href={tile.href} className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-xl md:aspect-[3/4]">
              <Image src={tile.img || '/placeholder.svg'} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" aria-hidden />
              <span className="relative p-5 text-navy-foreground">
                <span className="block text-xs font-bold uppercase tracking-wider opacity-80">{tile.label}</span>
                <span className="mt-1 flex items-center gap-2 text-xl font-extrabold">
                  {tile.title} <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14" aria-labelledby="marques-title">
        <h2 id="marques-title" className="mb-5 text-2xl font-extrabold tracking-tight md:text-3xl">
          Nos marques
        </h2>
        <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
          {(Object.keys(BRANDS) as BrandId[]).map((id) => {
            const hero = getProduct(BRANDS[id].heroProduct)
            return (
              <li key={id}>
                <Link href={`/marque/${id}`} className="group flex items-center gap-4 rounded-xl border border-border p-4 hover:border-primary">
                  <span className="relative size-20 shrink-0 rounded-lg bg-secondary">
                    {hero && <Image src={hero.images[0] || '/placeholder.svg'} alt="" fill sizes="80px" className="object-contain p-2 mix-blend-multiply" />}
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold group-hover:text-primary">{BRANDS[id].name}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{BRANDS[id].tagline}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <RecentlyViewed />
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy" aria-labelledby="hero-title">
      <Image src="/images/hero-ramadan.png" alt="Blender crème, friteuse sans huile et hachoir Taurus sur un plan de travail préparé pour le ftour" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/0 md:via-navy/40" aria-hidden />
      <div className="relative mx-auto flex min-h-[440px] max-w-7xl flex-col justify-center px-4 py-14 md:min-h-[520px]">
        <p className="w-fit rounded-md bg-gold px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">Ramadan Moubarak</p>
        <h1 id="hero-title" className="mt-4 max-w-xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy-foreground md:text-5xl">
          Préparez le ftour en toute sérénité
        </h1>
        <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-navy-foreground/85 md:text-lg">
          Blenders, air fryers et hachoirs jusqu’à -50 %. Paiement à la livraison partout au Maroc.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/offres-ramadan" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover">
            Voir les offres Ramadan
          </Link>
          <Link href="/packs" className="inline-flex min-h-12 items-center rounded-lg bg-background px-6 text-sm font-bold text-foreground transition-colors hover:bg-secondary">
            Découvrir les packs
          </Link>
        </div>
      </div>
    </section>
  )
}
