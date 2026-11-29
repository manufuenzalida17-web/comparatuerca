import { BadgeCheck, PackageCheck, Shuffle, Truck } from 'lucide-react'
import type { Availability, PartType } from '@/lib/types'
import { cn } from '@/lib/utils'

export function TypeBadge({ type }: { type: PartType }) {
  const isOriginal = type === 'original'
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold',
        isOriginal ? 'border-primary/40 bg-primary/10 text-primary' : 'border-info/40 bg-info/10 text-info',
      )}
    >
      {isOriginal ? <BadgeCheck className="size-3.5" aria-hidden="true" /> : <Shuffle className="size-3.5" aria-hidden="true" />}
      {isOriginal ? 'Original' : 'Alternativo'}
    </span>
  )
}

export function AvailabilityBadge({
  availability,
  stockQty,
  deliveryDays,
}: {
  availability: Availability
  stockQty: number
  deliveryDays: number
}) {
  if (availability === 'stock') {
    return (
      <span className="inline-flex w-fit items-center gap-1 text-xs font-medium text-success">
        <PackageCheck className="size-3.5" aria-hidden="true" />
        En stock{stockQty <= 3 ? ` · últimas ${stockQty}` : ''}
      </span>
    )
  }
  return (
    <span className="inline-flex w-fit items-center gap-1 text-xs font-medium text-primary/90">
      <Truck className="size-3.5" aria-hidden="true" />A pedido · {deliveryDays} días
    </span>
  )
}
