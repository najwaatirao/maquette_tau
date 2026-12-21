import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { Crumb } from '@/lib/catalog'
import { cn } from '@/lib/utils'

export function SectionHeading({
  title,
  eyebrow,
  href,
  linkLabel = 'Tout voir',
  className,
}: {
  title: string
  eyebrow?: string
  href?: string
  linkLabel?: string
  className?: string
}) {
  return (
    <div className={cn('mb-5 flex items-end justify-between gap-4', className)}>
      <div>
        {eyebrow && <p className="text-xs font-bold uppercase tracking-wider text-gold">{eyebrow}</p>}
        <h2 className="text-balance text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline">
          {linkLabel} <ChevronRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Fil d’Ariane" className={cn('overflow-x-auto', className)}>
      <ol className="flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground md:text-sm">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-semibold text-foreground">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-primary hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
