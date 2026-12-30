'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AlertTriangle, CheckCircle2, ChevronDown, Eye, Hash, Store } from 'lucide-react'
import { OfferRow } from '@/components/compara/offer-row'
import { CATEGORY_NAMES } from '@/lib/data/products'
import { formatCLP, getCompatibility, type ProductResult } from '@/lib/search'
import type { Vehicle } from '@/lib/types'

const VISIBLE_OFFERS = 4

interface ProductComparisonCardProps {
  result: ProductResult
  vehicle: Vehicle | null
  onPreview: (productId: string) => void
}

export function ProductComparisonCard({ result, vehicle, onPreview }: ProductComparisonCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { product, offers, minPrice, bestDiscount, codeMatch } = result
  const maxPrice = Math.max(...offers.map((o) => o.price))
  const visible = expanded ? offers : offers.slice(0, VISIBLE_OFFERS)
  const hidden = offers.length - VISIBLE_OFFERS

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row">
        <button
          type="button"
          onClick={() => onPreview(product.id)}
          className="group relative aspect-square w-full shrink-0 overflow-hidden rounded-lg bg-background sm:size-32"
          aria-label={`Ver vista previa de ${product.name}`}
        >
          <Image
            src={product.image || '/placeholder.svg'}
            alt={product.name}
            fill
            sizes="(min-width: 640px) 128px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {bestDiscount > 0 && (
            <span className="absolute left-2 top-2 rounded bg-deal px-1.5 py-0.5 text-xs font-bold text-deal-foreground">
              hasta -{bestDiscount}%
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-info">{CATEGORY_NAMES[product.category]}</span>
          <h3 className="text-lg font-semibold leading-snug text-balance">{product.name}</h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Store className="size-4" aria-hidden="true" />
              {offers.length} {offers.length === 1 ? 'tienda' : 'tiendas'}
            </span>
            {vehicle &&
              (getCompatibility(product, vehicle) === 'por-confirmar' ? (
                <span className="flex items-center gap-1 font-medium text-deal">
                  <AlertTriangle className="size-4" aria-hidden="true" />
                  Compatibilidad por confirmar
                </span>
              ) : (
                <span className="flex items-center gap-1 text-success">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  {product.universal ? 'Universal' : `Compatible según catálogo: ${vehicle.model} ${vehicle.year}`}
                </span>
              ))}
            {(product.side || product.condition) && (
              <span>
                {product.side && <>Lado: <span className="font-medium text-foreground">{product.side}</span></>}
                {product.side && product.condition && ' · '}
                {product.condition}
              </span>
            )}
          </div>
          {codeMatch && (
            <span className="flex w-fit items-center gap-1 rounded border border-success/50 bg-success/10 px-2 py-0.5 font-mono text-xs text-success">
              <Hash className="size-3 shrink-0" aria-hidden="true" />
              Coincide con tu búsqueda: {codeMatch.code} ({codeMatch.brand})
            </span>
          )}
          <button
            type="button"
            onClick={() => onPreview(product.id)}
            className="mt-auto flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            <Eye className="size-4" aria-hidden="true" />
            Vista previa del producto
          </button>
        </div>

        <div className="flex flex-row items-end justify-between gap-1 sm:flex-col sm:items-end sm:justify-start">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Desde</span>
          <span className="font-display text-3xl font-extrabold leading-none text-primary">{formatCLP(minPrice)}</span>
          {offers.length > 1 && (
            <span className="text-xs text-muted-foreground">hasta {formatCLP(maxPrice)}</span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2 hidden grid-cols-[1.5fr_1fr_1.1fr_auto] gap-4 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground md:grid">
          <span>Tienda y ubicación</span>
          <span>Tipo / marca</span>
          <span>Precio y stock</span>
          <span className="w-56 text-right lg:w-64">Acción</span>
        </div>
        <ul className="flex flex-col gap-2">
          {visible.map((offer) => (
            <OfferRow
              key={offer.id}
              offer={offer}
              productName={product.name}
              vehicle={vehicle}
              side={product.side}
              condition={product.condition}
              isBest={offer.price === minPrice}
            />
          ))}
        </ul>
        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-border py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            {expanded ? 'Mostrar menos' : `Ver ${hidden} ${hidden === 1 ? 'tienda' : 'tiendas'} más`}
            <ChevronDown className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  )
}
