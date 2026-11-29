import { CATEGORY_NAMES, categoryGroup } from '@/lib/data/categories'
import { OFFERS, PRODUCTS } from '@/lib/data/products'
import { STORE_MAP } from '@/lib/data/stores'
import type { CategoryId, Coordinates, Filters, GroupId, Offer, PartNumber, Product, Store, Vehicle } from '@/lib/types'

export interface EnrichedOffer extends Offer {
  store: Store
  distanceKm: number | null
  discountPct: number
  codeMatched: boolean
}

export interface ProductResult {
  product: Product
  codeMatch: PartNumber | null
  offers: EnrichedOffer[]
  minPrice: number
  bestDiscount: number
  nearestKm: number | null
}

const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })
export const formatCLP = (value: number) => clp.format(value)

export const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

export function distanceKm(a: Coordinates, b: Coordinates): number {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function formatDistance(km: number | null) {
  if (km === null) return null
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`
}

export function isCompatible(product: Product, vehicle: Vehicle | null) {
  if (!vehicle || product.universal) return true
  return product.fitments.some(
    (f) => f.make === vehicle.make && f.model === vehicle.model && vehicle.year >= f.from && vehicle.year <= f.to,
  )
}

export const normalizeCode = (text: string) => normalize(text).replace(/[^a-z0-9]/g, '')

const looksLikeCode = (query: string) => /\d/.test(query) && normalizeCode(query).length >= 4

export function findCodeMatch(product: Product, query: string): PartNumber | null {
  if (!looksLikeCode(query)) return null
  const q = normalizeCode(query)
  return product.partNumbers.find((p) => normalizeCode(p.code).includes(q)) ?? null
}

function matchesText(product: Product, query: string) {
  const tokens = normalize(query).split(/\s+/).filter((t) => t.length > 1)
  if (tokens.length === 0) return true
  const haystack = normalize(
    [product.name, CATEGORY_NAMES[product.category], ...product.keywords, ...product.partNumbers.map((p) => p.brand)].join(' '),
  )
  return tokens.every((t) => haystack.includes(t) || haystack.includes(t.replace(/s$/, '')))
}

export function enrichOffer(offer: Offer, origin: Coordinates | null, matchedCode?: string | null): EnrichedOffer {
  const store = STORE_MAP.get(offer.storeId)!
  return {
    ...offer,
    store,
    distanceKm: origin ? distanceKm(origin, store) : null,
    discountPct: offer.previousPrice ? Math.round((1 - offer.price / offer.previousPrice) * 100) : 0,
    codeMatched: !!matchedCode && normalizeCode(offer.partNumber) === normalizeCode(matchedCode),
  }
}

export function sortOffers(offers: EnrichedOffer[], sort: Filters['sort']) {
  const sorted = [...offers]
  switch (sort) {
    case 'precio-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'descuento':
      return sorted.sort((a, b) => b.discountPct - a.discountPct || a.price - b.price)
    case 'cercania':
      return sorted.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
    default:
      return sorted.sort((a, b) => a.price - b.price)
  }
}

export function searchCatalog(params: {
  query: string
  category: CategoryId | null
  group: GroupId | null
  vehicle: Vehicle | null
  filters: Filters
  origin: Coordinates | null
}): ProductResult[] {
  const { query, category, group, vehicle, filters, origin } = params
  return searchProducts({ query, category, vehicle, filters, origin }).filter(
    (r) => !group || categoryGroup(r.product.category) === group,
  )
}

export function countByGroup(results: ProductResult[]) {
  const counts: Record<GroupId, number> = { mecanica: 0, carroceria: 0, neumaticos: 0, accesorios: 0 }
  for (const r of results) counts[categoryGroup(r.product.category)]++
  return counts
}

export function searchProducts(params: {
  query: string
  category: CategoryId | null
  vehicle: Vehicle | null
  filters: Filters
  origin: Coordinates | null
}): ProductResult[] {
  const { query, category, vehicle, filters, origin } = params

  const results: ProductResult[] = []
  for (const product of PRODUCTS) {
    if (category && product.category !== category) continue
    const codeMatch = findCodeMatch(product, query)
    if (!codeMatch && !matchesText(product, query)) continue
    if (!isCompatible(product, vehicle)) continue

    const offers = OFFERS.filter((o) => o.productId === product.id)
      .map((o) => enrichOffer(o, origin, codeMatch?.code))
      .filter((o) => !filters.region || o.store.region === filters.region)
      .filter((o) => !filters.comuna || o.store.comuna === filters.comuna)
      .filter((o) => filters.types.length === 0 || filters.types.includes(o.type))
      .filter((o) => filters.availability.length === 0 || filters.availability.includes(o.availability))
      .filter((o) => !filters.onlyDeals || o.previousPrice !== null)

    if (offers.length === 0) continue

    const sortedOffers = sortOffers(offers, filters.sort).sort((a, b) => Number(b.codeMatched) - Number(a.codeMatched))
    const distances = offers.map((o) => o.distanceKm).filter((d): d is number => d !== null)
    results.push({
      product,
      codeMatch,
      offers: sortedOffers,
      minPrice: Math.min(...offers.map((o) => o.price)),
      bestDiscount: Math.max(...offers.map((o) => o.discountPct)),
      nearestKm: distances.length ? Math.min(...distances) : null,
    })
  }

  switch (filters.sort) {
    case 'precio-desc':
      return results.sort((a, b) => b.minPrice - a.minPrice)
    case 'descuento':
      return results.sort((a, b) => b.bestDiscount - a.bestDiscount)
    case 'cercania':
      return results.sort((a, b) => (a.nearestKm ?? Infinity) - (b.nearestKm ?? Infinity))
    default:
      return results.sort((a, b) => a.minPrice - b.minPrice)
  }
}

export function getTopDeals(limit: number): EnrichedOffer[] {
  return OFFERS.filter((o) => o.previousPrice !== null)
    .map((o) => enrichOffer(o, null))
    .sort((a, b) => b.discountPct - a.discountPct)
    .filter((o, i, arr) => arr.findIndex((x) => x.productId === o.productId) === i)
    .slice(0, limit)
}

export function buildWhatsappLink(offer: EnrichedOffer, productName: string, vehicle: Vehicle | null) {
  const vehicleText = vehicle ? ` para mi ${vehicle.make} ${vehicle.model} ${vehicle.year}` : ''
  const text = `Hola ${offer.store.name}, vi en Compara Tuerca el producto "${productName}" (${offer.brand}, N° de parte ${offer.partNumber}) a ${formatCLP(offer.price)}${vehicleText}. ¿Está disponible?`
  return `https://wa.me/${offer.store.whatsapp}?text=${encodeURIComponent(text)}`
}
