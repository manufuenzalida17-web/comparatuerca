'use client'

import { useMemo, useRef, useState } from 'react'
import { SearchX } from 'lucide-react'
import { SiteHeader } from '@/components/compara/site-header'
import { HeroSearch } from '@/components/compara/hero-search'
import { CategoryGrid } from '@/components/compara/category-grid'
import { DealsSection } from '@/components/compara/deals-section'
import { FiltersPanel } from '@/components/compara/filters-panel'
import { ProductComparisonCard } from '@/components/compara/product-comparison-card'
import { ProductPreviewDialog } from '@/components/compara/product-preview-dialog'
import { SiteFooter } from '@/components/compara/site-footer'
import { CATEGORY_NAMES } from '@/lib/data/products'
import { DEFAULT_COORDS, getComunaCoords } from '@/lib/data/locations'
import { searchCatalog } from '@/lib/search'
import type { CategoryId, Coordinates, Filters, Vehicle } from '@/lib/types'

const INITIAL_FILTERS: Filters = {
  region: '',
  comuna: '',
  types: [],
  availability: [],
  onlyDeals: false,
  sort: 'precio-asc',
  group: null,
  scale: null,
  tires: { widths: [], profiles: [], rims: [], usages: [], standards: [] },
}

export function CompareApp() {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | null>(null)
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS)
  const [geo, setGeo] = useState<Coordinates | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationMessage, setLocationMessage] = useState<string | null>(null)
  const [previewId, setPreviewId] = useState<string | null>(null)
  const resultsRef = useRef<HTMLElement>(null)

  const origin = geo ?? getComunaCoords(filters.comuna)
  const showResults = query.trim().length > 0 || category !== null || vehicle !== null || filters.group !== null

  const results = useMemo(
    () => searchCatalog({ query, category, group: filters.group, vehicle, filters, origin }),
    [query, category, filters, vehicle, origin],
  )

  const locationLabel = geo
    ? locationMessage?.includes('Santiago') ? 'Santiago Centro' : 'Tu ubicación'
    : filters.comuna || filters.region || 'Todo Chile'

  const scrollToResults = () =>
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))

  const handleSearch = (value: string) => {
    setQuery(value)
    scrollToResults()
  }

  const handleCategory = (value: CategoryId | null) => {
    setCategory(value)
    if (value) scrollToResults()
  }

  const handleLocate = () => {
    const useFallback = (reason: string) => {
      setGeo(DEFAULT_COORDS)
      setLocationMessage(`${reason} Usamos Santiago Centro como referencia.`)
      setFilters((f) => ({ ...f, sort: 'cercania' }))
      setLocating(false)
    }
    if (!('geolocation' in navigator)) return useFallback('Tu navegador no soporta geolocalización.')
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setLocationMessage('Ordenando por las tiendas más cercanas a tu ubicación.')
        setFilters((f) => ({ ...f, sort: 'cercania', region: '', comuna: '' }))
        setLocating(false)
      },
      () => useFallback('No pudimos acceder a tu ubicación.'),
      { timeout: 8000 },
    )
  }

  const heading = query
    ? `Resultados para “${query}”`
    : category
      ? CATEGORY_NAMES[category]
      : vehicle
        ? `Productos para tu ${vehicle.make} ${vehicle.model}`
        : 'Compara productos'
  return (
    <>
      <SiteHeader locationLabel={locationLabel} />
      <main>
        <HeroSearch
          vehicle={vehicle}
          onVehicleChange={setVehicle}
          onSearch={handleSearch}
          group={filters.group}
          onGroupChange={(g) => {
            setFilters((f) => ({ ...f, group: g }))
            if (g) scrollToResults()
          }}
        />
        <CategoryGrid active={category} onSelect={handleCategory} />

        {showResults && (
          <section
            id="resultados"
            ref={resultsRef}
            aria-labelledby="resultados-title"
            className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-14"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="resultados-title" className="font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
                  {heading}
                </h2>
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  {results.length} {results.length === 1 ? 'producto' : 'productos'} ·{' '}
                  {results.reduce((n, r) => n + r.offers.length, 0)} ofertas comparadas
                  {vehicle && ` · ${vehicle.make} ${vehicle.model} ${vehicle.year}`}
                </p>
              </div>
              {(query || category) && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setCategory(null)
                    setFilters((f) => ({ ...INITIAL_FILTERS, sort: f.sort }))
                  }}
                  className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
              <FiltersPanel
                filters={filters}
                activeCategory={category}
                onChange={(f) => {
                  if (f.comuna !== filters.comuna || f.region !== filters.region) setGeo(null)
                  setFilters(f)
                }}
                onLocate={handleLocate}
                locating={locating}
                locationMessage={locationMessage}
              />

              <div className="flex flex-col gap-4">
                {results.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
                    <SearchX className="size-10 text-muted-foreground" aria-hidden="true" />
                    <p className="font-semibold">No encontramos ofertas con esos filtros</p>
                    <p className="max-w-md text-sm text-muted-foreground">
                      Prueba otra región, quita filtros o busca por nombre (“pastillas”, “radio android”) o por código OEM / número de parte (ej. “04465-0D120”, “GDB3604”).
                    </p>
                    <button
                      type="button"
                      onClick={() => setFilters(INITIAL_FILTERS)}
                      className="mt-2 rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10"
                    >
                      Restablecer filtros
                    </button>
                  </div>
                ) : (
                  results.map((r) => (
                    <ProductComparisonCard key={r.product.id} result={r} vehicle={vehicle} onPreview={setPreviewId} />
                  ))
                )}
              </div>
            </div>
          </section>
        )}

        <DealsSection onPreview={setPreviewId} />
      </main>
      <SiteFooter />

      <ProductPreviewDialog productId={previewId} vehicle={vehicle} origin={origin} onClose={() => setPreviewId(null)} />
    </>
  )
}
