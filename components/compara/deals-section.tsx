import Image from 'next/image'
import { Flame, MapPin } from 'lucide-react'
import { PRODUCT_MAP } from '@/lib/data/products'
import { formatCLP, getTopDeals } from '@/lib/search'

const DEALS = getTopDeals(8)

export function DealsSection({ onPreview }: { onPreview: (productId: string) => void }) {
  return (
    <section id="ofertas" aria-labelledby="ofertas-title" className="scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 id="ofertas-title" className="flex items-center gap-2 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
              <Flame className="size-7 text-deal" aria-hidden="true" />
              Ofertas y descuentos
            </h2>
            <p className="text-sm text-muted-foreground">Los mayores descuentos de la semana en tiendas verificadas.</p>
          </div>
          <span className="rounded-full bg-deal px-3 py-1 text-xs font-bold uppercase tracking-wider text-deal-foreground">
            Cyber Tuerca
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEALS.map((deal) => {
            const product = PRODUCT_MAP.get(deal.productId)!
            return (
              <li key={deal.id}>
                <button
                  type="button"
                  onClick={() => onPreview(product.id)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-all hover:-translate-y-0.5 hover:border-deal/60"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
                    <Image
                      src={product.image || '/placeholder.svg'}
                      alt={product.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-deal px-2 py-1 font-display text-lg font-bold leading-none text-deal-foreground">
                      -{deal.discountPct}%
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <span className="line-clamp-2 font-medium leading-snug">{product.name}</span>
                    <span className="text-xs text-muted-foreground">{deal.brand}</span>
                    <div className="mt-auto flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-primary">{formatCLP(deal.price)}</span>
                      {deal.previousPrice && (
                        <span className="text-sm text-muted-foreground line-through">{formatCLP(deal.previousPrice)}</span>
                      )}
                    </div>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 text-info" aria-hidden="true" />
                      {deal.store.name} · {deal.store.comuna}
                    </span>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
