'use client'

import Image from 'next/image'
import { AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { OfferRow } from '@/components/compara/offer-row'
import { CATEGORY_NAMES, OFFERS, PRODUCT_MAP } from '@/lib/data/products'
import { enrichOffer, formatCLP, isCompatible, sortOffers } from '@/lib/search'
import type { Coordinates, Vehicle } from '@/lib/types'

interface ProductPreviewDialogProps {
  productId: string | null
  vehicle: Vehicle | null
  origin: Coordinates | null
  onClose: () => void
}

export function ProductPreviewDialog({ productId, vehicle, origin, onClose }: ProductPreviewDialogProps) {
  const product = productId ? PRODUCT_MAP.get(productId) : null
  const offers = product
    ? sortOffers(
        OFFERS.filter((o) => o.productId === product.id).map((o) => enrichOffer(o, origin)),
        'precio-asc',
      )
    : []
  const best = offers[0]
  const compatible = product ? isCompatible(product, vehicle) : true
  const savings = offers.length > 1 ? offers[offers.length - 1].price - offers[0].price : 0

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border border-border bg-card p-0 sm:max-w-4xl">
        {product && best && (
          <div className="flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-square w-full bg-background md:aspect-auto md:min-h-80">
                <Image src={product.image || '/placeholder.svg'} alt={product.name} fill sizes="(min-width: 768px) 450px, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-info">{CATEGORY_NAMES[product.category]}</span>
                <DialogTitle className="font-display text-3xl font-bold uppercase leading-tight tracking-wide">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed">{product.description}</DialogDescription>

                <div className="flex flex-col gap-1 rounded-lg border border-primary/40 bg-primary/5 p-3">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">Mejor precio</span>
                  <span className="font-display text-4xl font-extrabold leading-none text-primary">{formatCLP(best.price)}</span>
                  <span className="text-xs text-muted-foreground">
                    en {best.store.name}
                    {savings > 0 && <> · ahorras hasta {formatCLP(savings)} comparando</>}
                  </span>
                </div>

                {vehicle && (
                  <p className={`flex items-center gap-2 text-sm ${compatible ? 'text-success' : 'text-deal'}`}>
                    {compatible ? <CheckCircle2 className="size-4" aria-hidden="true" /> : <AlertTriangle className="size-4" aria-hidden="true" />}
                    {compatible
                      ? `Compatible con tu ${vehicle.make} ${vehicle.model} ${vehicle.year}`
                      : `No confirmado para tu ${vehicle.make} ${vehicle.model} ${vehicle.year}`}
                  </p>
                )}

                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex flex-col">
                      <dt className="text-xs text-muted-foreground">{s.label}</dt>
                      <dd className="font-medium">{s.value}</dd>
                    </div>
                  ))}
                  <div className="flex flex-col">
                    <dt className="text-xs text-muted-foreground">Garantía</dt>
                    <dd className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="size-4 text-info" aria-hidden="true" />
                      Desde {Math.min(...offers.map((o) => o.warrantyMonths))} meses
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {!product.universal && (
              <div className="border-t border-border px-6 py-4">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Compatibilidad</h4>
                <ul className="flex flex-wrap gap-2">
                  {product.fitments.map((fit) => (
                    <li key={`${fit.make}-${fit.model}`} className="rounded-md border border-border bg-background/50 px-2 py-1 text-xs">
                      {fit.make} {fit.model} {fit.from}–{fit.to}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-border p-6">
              <h4 className="mb-3 font-display text-xl font-bold uppercase tracking-wide">
                Comparar en {offers.length} tiendas
              </h4>
              <ul className="flex flex-col gap-2">
                {offers.map((offer) => (
                  <OfferRow
                    key={offer.id}
                    offer={offer}
                    productName={product.name}
                    vehicle={vehicle}
                    isBest={offer.price === best.price}
                  />
                ))}
              </ul>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
