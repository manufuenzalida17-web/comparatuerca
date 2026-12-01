'use client'

import Image from 'next/image'
import { AlertTriangle, BadgeCheck, CheckCircle2, FileText, ShieldCheck, Wrench } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { OfferRow } from '@/components/compara/offer-row'
import { CATEGORY_NAMES, OFFERS, PRODUCT_MAP } from '@/lib/data/products'
import { buildFolio, enrichOffer, formatCLP, isCompatible, sortOffers } from '@/lib/search'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { Coordinates, Vehicle } from '@/lib/types'

interface ProductPreviewDialogProps {
  productId: string | null
  vehicle: Vehicle | null
  origin: Coordinates | null
  onClose: () => void
}

function InsightBlock({
  icon: Icon,
  title,
  items,
  numbered,
}: {
  icon: typeof Wrench
  title: string
  items: string[]
  numbered?: boolean
}) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-4">
      <h5 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
        <Icon className="size-4 text-primary" aria-hidden="true" />
        {title}
      </h5>
      <ul className="flex flex-col gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-[10px] font-bold text-primary">
              {numbered ? i + 1 : '•'}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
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
  const [folio, setFolio] = useState<string | null>(null)

  useEffect(() => {
    if (productId) setFolio(buildFolio())
    else setFolio(null)
  }, [productId])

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

                {(product.side || product.condition) && (
                  <div className="flex flex-wrap gap-2 text-xs">
                    {product.side && (
                      <span className="rounded-md border border-info/40 bg-info/10 px-2 py-1 font-medium text-info">
                        Lado: {product.side}
                      </span>
                    )}
                    {product.condition && (
                      <span className="rounded-md border border-primary/40 bg-primary/10 px-2 py-1 font-medium text-primary">
                        {product.condition}
                      </span>
                    )}
                  </div>
                )}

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

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Números de parte {vehicle ? `para tu ${vehicle.make} ${vehicle.model} ${vehicle.year}` : 'disponibles'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.partNumbers.map((pn) => (
                      <span
                        key={`${pn.type}-${pn.code}`}
                        className={cn(
                          'flex flex-col rounded-md border px-2 py-1 font-mono text-xs',
                          pn.type === 'original' ? 'border-primary/40 bg-primary/10 text-primary' : 'border-info/40 bg-info/10 text-info',
                        )}
                      >
                        <span className="font-bold">{pn.code}</span>
                        <span className="text-[10px] opacity-80">{pn.brand} · {pn.type === 'original' ? 'OEM' : 'Alternativo'}</span>
                      </span>
                    ))}
                  </div>
                </div>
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

            <div className="flex flex-col gap-4 border-t border-border p-6">
              <h4 className="font-display text-xl font-bold uppercase tracking-wide">Detalles del producto</h4>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InsightBlock icon={Wrench} title="Qué resuelve en tu auto" items={[product.insights.solves]} />
                <InsightBlock icon={FileText} title="Lo que define tu elección" items={product.insights.choose} numbered />
                <InsightBlock icon={BadgeCheck} title="Por qué conviene elegirlo" items={product.insights.why} />
                <div className="rounded-xl border border-border bg-background/40 p-4">
                  <h5 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
                    <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                    Certificaciones y normas que lo avalan
                  </h5>
                  <ul className="flex flex-col gap-2">
                    {product.insights.certifications.map((cert) => (
                      <li key={cert.code} className="flex flex-col rounded-lg border border-border bg-card/60 px-3 py-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-primary">{cert.code}</span>
                        <span className="text-xs leading-relaxed text-muted-foreground">{cert.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-border p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-xl font-bold uppercase tracking-wide">
                  Comparar en {offers.length} tiendas
                </h4>
                {folio && (
                  <span className="flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                    <FileText className="size-3.5" aria-hidden="true" />
                    Folio {folio}
                  </span>
                )}
              </div>
              <ul className="flex flex-col gap-2">
                {offers.map((offer) => (
                  <OfferRow
                    key={offer.id}
                    offer={offer}
                    productName={product.name}
                    vehicle={vehicle}
                    side={product.side}
                    condition={product.condition}
                    folio={folio}
                    isBest={offer.price === best.price}
                  />
                ))}
              </ul>
              <p className="mt-4 rounded-lg border border-info/30 bg-info/10 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
                Cada consulta genera un folio único que se incluye automáticamente en el mensaje de WhatsApp a la tienda.
                Compara Tuerca no procesa pagos: la compra se concreta directamente con la tienda aliada.
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
