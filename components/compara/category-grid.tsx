import {
  AudioLines,
  Car,
  CircleDot,
  Disc3,
  DoorOpen,
  Fan,
  Gauge,
  LifeBuoy,
  Lightbulb,
  Radio,
  Sparkles,
  Speaker,
  Square,
  Thermometer,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { CATEGORIES, GROUP_MAP, categoryGroup } from '@/lib/data/products'
import type { CategoryId } from '@/lib/types'
import { cn } from '@/lib/utils'

const MECHANICAL_TONE = 'text-primary bg-primary/10 group-hover:border-primary'
const BODY_TONE = 'text-info bg-info/10 group-hover:border-info'
const ACCESSORY_TONE = 'text-deal bg-deal/10 group-hover:border-deal'

const ICONS: Record<CategoryId, { icon: LucideIcon; tone: string }> = {
  frenos: { icon: Disc3, tone: MECHANICAL_TONE },
  suspension: { icon: LifeBuoy, tone: MECHANICAL_TONE },
  motor: { icon: Wrench, tone: MECHANICAL_TONE },
  refrigeracion: { icon: Thermometer, tone: MECHANICAL_TONE },
  filtros: { icon: Fan, tone: MECHANICAL_TONE },
  encendido: { icon: Zap, tone: MECHANICAL_TONE },
  parachoques: { icon: Car, tone: BODY_TONE },
  focos: { icon: Lightbulb, tone: BODY_TONE },
  espejos: { icon: Square, tone: BODY_TONE },
  capo: { icon: Gauge, tone: BODY_TONE },
  guardafangos: { icon: Square, tone: BODY_TONE },
  rejillas: { icon: Wind, tone: BODY_TONE },
  manillas: { icon: DoorOpen, tone: BODY_TONE },
  neumaticos: { icon: CircleDot, tone: MECHANICAL_TONE },
  radios: { icon: Radio, tone: ACCESSORY_TONE },
  parlantes: { icon: Speaker, tone: ACCESSORY_TONE },
  audio: { icon: AudioLines, tone: ACCESSORY_TONE },
  luces: { icon: Lightbulb, tone: ACCESSORY_TONE },
  detailing: { icon: Sparkles, tone: ACCESSORY_TONE },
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
          const { icon: Icon, tone } = ICONS[cat.id] ?? { icon: Wrench, tone: MECHANICAL_TONE }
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
                <span className="text-xs leading-snug text-muted-foreground">
                  {GROUP_MAP.get(categoryGroup(cat.id))?.shortName}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
