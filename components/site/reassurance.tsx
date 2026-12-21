import { Banknote, Headset, ShieldCheck, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'

const ITEMS = [
  { icon: Truck, title: 'Livraison partout au Maroc', text: 'Offerte dès 700 MAD selon votre zone' },
  { icon: Banknote, title: 'Paiement à la livraison', text: 'Réglez en espèces à la réception' },
  { icon: ShieldCheck, title: 'Garantie 2 ans', text: 'Sur tous nos appareils' },
  { icon: Headset, title: 'Service client', text: 'Du lundi au samedi, 9h - 18h' },
]

export function ReassuranceStrip({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <ul className={cn('mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 lg:grid-cols-4', className)}>
      {ITEMS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3">
          <Icon className={cn('mt-0.5 size-6 shrink-0', tone === 'dark' ? 'text-navy-foreground' : 'text-primary')} aria-hidden />
          <div>
            <p className="text-sm font-bold leading-snug">{title}</p>
            <p className={cn('text-xs leading-relaxed', tone === 'dark' ? 'text-navy-foreground/70' : 'text-muted-foreground')}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
