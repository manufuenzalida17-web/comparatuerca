import { AudioLines, Lightbulb, Radio, Sparkles, Speaker, Wrench, type LucideIcon } from 'lucide-react'
import { CATEGORIES } from '@/lib/data/products'
import type { CategoryId } from '@/lib/types'
import { cn } from '@/lib/utils'

const ICONS: Record<CategoryId, { icon: LucideIcon; tone: string }> = {
  repuestos: { icon: Wrench, tone: 'text-primary bg-primary/10 group-hover:border-primary' },
  radios: { icon: Radio, tone: 'text-info bg-info/10 group-hover:border-info' },
  parlantes: { icon: Speaker, tone: 'text-deal bg-deal/10 group-hover:border-deal' },
  audio: { icon: AudioLines, tone: 'text-primary bg-primary/10 group-hover:border-primary' },
  luces: { icon: Lightbulb, tone: 'text-info bg-info/10 group-hover:border-info' },
  detailing: { icon: Sparkles, tone: 'text-deal bg-deal/10 group-hover:border-deal' },
}

interface CategoryGridProps {
  active: CategoryId | null
  onSelect: (category: CategoryId | null) => void
}

export function CategoryGrid({ active, onSelect }: CategoryGridProps) {
  return (
    <section id="categorias" aria-labelledby="categorias-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 id="categorias-title" className="font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
          Categorías
        </h2>
        {active && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Ver todas
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((cat) => {
          const { icon: Icon, tone } = ICONS[cat.id]
          const isActive = active === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(isActive ? null : cat.id)}
              className={cn(
                'group flex flex-col items-start gap-3 rounded-xl border bg-card p-4 text-left transition-all hover:-translate-y-0.5',
                isActive ? 'border-primary ring-2 ring-primary/30' : 'border-border',
              )}
            >
              <span className={cn('flex size-11 items-center justify-center rounded-lg border border-transparent transition-colors', tone)}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-semibold leading-tight">{cat.name}</span>
                <span className="text-xs leading-snug text-muted-foreground">{cat.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
