import { Hash, MapPin, MessageCircle, Navigation, ShoppingCart, Star } from 'lucide-react'
import { AvailabilityBadge, TypeBadge } from '@/components/compara/offer-badges'
import { buildWhatsappLinkWithFolio, formatCLP, formatDistance, type EnrichedOffer } from '@/lib/search'
import type { Vehicle } from '@/lib/types'
import { cn } from '@/lib/utils'

interface OfferRowProps {
  offer: EnrichedOffer
  productName: string
  vehicle: Vehicle | null
  side?: string
  condition?: string
  folio?: string | null
  isBest?: boolean
}

export function OfferRow({ offer, productName, vehicle, side, condition, folio, isBest }: OfferRowProps) {
  const distance = formatDistance(offer.distanceKm)
  const codeMatched = offer.codeMatched
  return (
    <li
      className={cn(
        'grid grid-cols-1 gap-3 rounded-lg border p-3 md:grid-cols-[1.5fr_1fr_1.1fr_auto] md:items-center md:gap-4',
        isBest ? 'border-primary/50 bg-primary/5' : 'border-border bg-background/40',
        codeMatched && 'ring-1 ring-success/60',
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">{offer.store.name}</span>
          {offer.store.scale === 'cadena' ? (
            <span className="rounded border border-primary/50 bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              Gran cadena
            </span>
          ) : (
            <span className="rounded border border-info/50 bg-info/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-info">
              Pyme / Local
            </span>
          )}
          {isBest && (
            <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
              Mejor precio
            </span>
          )}
          {codeMatched && (
            <span className="rounded bg-success px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success-foreground">
              Código buscado
            </span>
          )}
        </div>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0 text-info" aria-hidden="true" />
          {offer.store.address}, {offer.store.comuna} · {offer.store.region}
          {distance && <span className="font-medium text-info"> · a {distance}</span>}
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
          {offer.store.rating.toFixed(1)} ({offer.store.reviews} reseñas)
        </span>
        <span
          className={cn(
            'flex w-fit items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-xs',
            codeMatched ? 'border-success/50 bg-success/10 text-success' : 'border-border bg-background/60 text-muted-foreground',
          )}
        >
          <Hash className="size-3 shrink-0" aria-hidden="true" />
          N° {offer.partNumber} · {offer.brand}
        </span>
        {(side || condition) && (
          <span className="text-xs text-muted-foreground">
            {side && <>Lado: <span className="font-medium text-foreground">{side}</span></>}
            {side && condition && ' · '}
            {condition && <>{condition}</>}
          </span>
        )}
      </div>

      <div className="flex flex-row flex-wrap items-center gap-2 md:flex-col md:items-start">
        <TypeBadge type={offer.type} />
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-display text-2xl font-bold leading-none">{formatCLP(offer.price)}</span>
          {offer.previousPrice && (
            <>
              <span className="text-xs text-muted-foreground line-through">{formatCLP(offer.previousPrice)}</span>
              <span className="rounded bg-deal px-1.5 py-0.5 text-xs font-bold text-deal-foreground">-{offer.discountPct}%</span>
            </>
          )}
        </div>
        <AvailabilityBadge availability={offer.availability} stockQty={offer.stockQty} deliveryDays={offer.deliveryDays} />
      </div>

      <div className="flex gap-2 md:flex-col lg:flex-row lg:flex-wrap">
        <a
          href={offer.store.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <ShoppingCart className="size-4" aria-hidden="true" />
          Comprar
          <span className="sr-only"> en {offer.store.name} (abre en una pestaña nueva)</span>
        </a>
        <a
          href={buildWhatsappLinkWithFolio(offer, productName, vehicle, folio ?? null)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-success/50 bg-success/10 px-4 text-sm font-semibold text-success transition-colors hover:bg-success/20"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
          <span className="sr-only"> a {offer.store.name}</span>
        </a>
        <div className="flex gap-2">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${offer.store.lat},${offer.store.lng}&destination_place_id=${encodeURIComponent(offer.store.name + ' ' + offer.store.address + ', ' + offer.store.comuna + ', Chile')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-info/50 bg-info/10 px-4 text-sm font-semibold text-info transition-colors hover:bg-info/20"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Google Maps
            <span className="sr-only"> cómo llegar a {offer.store.name} (abre en una pestaña nueva)</span>
          </a>
          <a
            href={`https://waze.com/ul?ll=${offer.store.lat},${offer.store.lng}&navigate=yes`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-info/50 bg-info/10 px-4 text-sm font-semibold text-info transition-colors hover:bg-info/20"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Waze
            <span className="sr-only"> cómo llegar a {offer.store.name} (abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </li>
  )
}
