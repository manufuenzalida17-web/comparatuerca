import { CATEGORY_NAMES, categoryGroup } from '@/lib/data/categories'
import { OFFERS, PRODUCTS } from '@/lib/data/products'
import { STORE_MAP } from '@/lib/data/stores'
import type { CategoryId, Coordinates, Filters, GroupId, Offer, PartNumber, Product, Store, TireFilters, Vehicle } from '@/lib/types'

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

export type Compatibility = 'universal' | 'confirmada' | 'por-confirmar' | 'no'

export function getCompatibility(product: Product, vehicle: Vehicle): Compatibility {
  if (product.universal) return 'universal'
  const matches = product.fitments.filter(
    (f) => f.make === vehicle.make && f.model === vehicle.model && vehicle.year >= f.from && vehicle.year <= f.to,
  )
  if (matches.length === 0) return 'no'
  return matches.some((f) => !f.referencial) ? 'confirmada' : 'por-confirmar'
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
    [
      product.name,
      CATEGORY_NAMES[product.category],
      ...product.keywords,
      ...product.partNumbers.map((p) => p.brand),
      ...product.partNumbers.map((p) => p.code),
      ...product.fitments.map((ft) => `${ft.make} ${ft.model}`),
    ].join(' '),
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

export interface TireSpec {
  width: string
  profile: string
  rim: string
  usage: string
}

const TIRE_MEASURE_RE = /(\d{3})\s*\/\s*(\d{2,3})\s*R?(\d{2})/i
const TIRE_USAGES = [
  { keys: ['a/t', 'at', 'todo terreno', 'mixto'], usage: 'A/T (todo terreno)' },
  { keys: ['m/t', 'mt', 'barro'], usage: 'M/T (barro)' },
  { keys: ['h/t', 'ht', 'ciudad', 'carretera', 'suv'], usage: 'H/T (ciudad/ruta)' },
  { keys: ['deportivo', 'alto desempeño', 'alto desempeno'], usage: 'Alto desempeño' },
]

export function parseTireSpec(product: Product): TireSpec | null {
  const text = [product.name, product.description, ...product.keywords].join(' ')
  const match = text.match(TIRE_MEASURE_RE)
  if (!match) return null
  const lowered = text.toLowerCase()
  let usage = 'H/T (ciudad/ruta)'
  for (const u of TIRE_USAGES) {
    if (u.keys.some((k) => lowered.includes(k))) {
      usage = u.usage
      break
    }
  }
  return { width: match[1], profile: match[2], rim: match[3], usage }
}

export const TIRE_FILTER_OPTIONS = {
  widths: ['165', '185', '195', '205', '215', '225', '235', '245', '255', '265'],
  profiles: ['55', '60', '65', '70', '75'],
  rims: ['15', '16', '17', '18', '20'],
  usages: ['H/T (ciudad/ruta)', 'A/T (todo terreno)', 'M/T (barro)', 'Alto desempeño'],
}

export const TIRE_STANDARD_LABELS = ['DOT', 'UTQG', 'IATF'] as const

const TIRE_STANDARDS: Record<string, string[]> = {
  'neumatico-185-65-r15': ['DOT', 'UTQG', 'IATF'],
  'neumatico-205-55-r16': ['DOT', 'UTQG', 'IATF'],
  'neumatico-225-65-r17': ['DOT', 'UTQG', 'IATF'],
  'neumatico-265-65-r17-at': ['DOT', 'IATF'],
}

function matchesTireFilters(product: Product, tire: TireFilters): boolean {
  const spec = parseTireSpec(product)
  if (!spec) return false
  if (tire.widths.length > 0 && !tire.widths.includes(spec.width)) return false
  if (tire.profiles.length > 0 && !tire.profiles.includes(spec.profile)) return false
  if (tire.rims.length > 0 && !tire.rims.includes(spec.rim)) return false
  if (tire.usages.length > 0 && !tire.usages.includes(spec.usage)) return false
  if (tire.standards.length > 0) {
    const productStandards = TIRE_STANDARDS[product.id] ?? []
    if (!tire.standards.every((s) => productStandards.includes(s))) return false
  }
  return true
}

export function countByGroup(results: ProductResult[]) {
  const counts: Record<GroupId, number> = { mecanica: 0, carroceria: 0, neumaticos: 0, accesorios: 0, luces: 0, detailing: 0 }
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
  const tireActive =
    filters.tires.widths.length > 0 ||
    filters.tires.profiles.length > 0 ||
    filters.tires.rims.length > 0 ||
    filters.tires.usages.length > 0 ||
    filters.tires.standards.length > 0

  const results: ProductResult[] = []
    for (const product of PRODUCTS) {
      if (category && product.category !== category) continue
      if (tireActive && product.category === 'neumaticos' && !matchesTireFilters(product, filters.tires)) continue
      const codeMatch = findCodeMatch(product, query)
      if (!codeMatch && !matchesText(product, query)) continue
      if (vehicle && getCompatibility(product, vehicle) === 'no') continue

    const offers = OFFERS.filter((o) => o.productId === product.id)
      .map((o) => enrichOffer(o, origin, codeMatch?.code))
      .filter((o) => !filters.region || o.store.region === filters.region)
      .filter((o) => !filters.comuna || o.store.comuna === filters.comuna)
      .filter((o) => filters.types.length === 0 || filters.types.includes(o.type))
      .filter((o) => filters.availability.length === 0 || filters.availability.includes(o.availability))
      .filter((o) => !filters.onlyDeals || o.previousPrice !== null)
      .filter((o) => !filters.scale || o.store.scale === filters.scale)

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

  // Con vehículo elegido, lo no confirmado va al final (el orden elegido se mantiene dentro de cada grupo)
  const unconfirmed = (r: ProductResult) => Number(!!vehicle && getCompatibility(r.product, vehicle) === 'por-confirmar')
  const rank = (compare: (a: ProductResult, b: ProductResult) => number) =>
    results.sort((a, b) => unconfirmed(a) - unconfirmed(b) || compare(a, b))

  switch (filters.sort) {
    case 'precio-desc':
      return rank((a, b) => b.minPrice - a.minPrice)
    case 'descuento':
      return rank((a, b) => b.bestDiscount - a.bestDiscount)
    case 'cercania':
      return rank((a, b) => (a.nearestKm ?? Infinity) - (b.nearestKm ?? Infinity))
    default:
      return rank((a, b) => a.minPrice - b.minPrice)
  }
}

export function getTopDeals(limit: number): EnrichedOffer[] {
  return OFFERS.filter((o) => o.previousPrice !== null)
    .map((o) => enrichOffer(o, null))
    .sort((a, b) => b.discountPct - a.discountPct)
    .filter((o, i, arr) => arr.findIndex((x) => x.productId === o.productId) === i)
    .slice(0, limit)
}

export function buildFolio(): string {
  const now = new Date()
  const ymd = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('')
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `CT-${ymd}-${suffix}`
}

export function buildWhatsappLink(offer: EnrichedOffer, productName: string, vehicle: Vehicle | null) {
  const vehicleText = vehicle ? ` para mi ${vehicle.make} ${vehicle.model} ${vehicle.year}${vehicle.engine ? ` ${vehicle.engine}` : ''}` : ''
  const ask = vehicle ? ' ¿Me confirman que le sirve? Puedo enviar el VIN.' : ''
  const text = `Hola ${offer.store.name}, vi en Compara Tuerca el producto "${productName}" (${offer.brand}, N° de parte ${offer.partNumber}) a ${formatCLP(offer.price)}${vehicleText}. ¿Está disponible?${ask}`
  return `https://wa.me/${offer.store.whatsapp}?text=${encodeURIComponent(text)}`
}

export function buildWhatsappLinkWithFolio(
  offer: EnrichedOffer,
  productName: string,
  vehicle: Vehicle | null,
  folio: string | null,
) {
  const vehicleText = vehicle ? ` para mi ${vehicle.make} ${vehicle.model} ${vehicle.year}${vehicle.engine ? ` ${vehicle.engine}` : ''}` : ''
  const folioText = folio ? ` Folio de consulta: ${folio}.` : ''
  const ask = vehicle ? ' ¿Me confirman que le sirve? Puedo enviar el VIN.' : ''
  const text = `Hola ${offer.store.name}, vi en Compara Tuerca el producto "${productName}" (${offer.brand}, N° de parte ${offer.partNumber}) a ${formatCLP(offer.price)}${vehicleText}${folioText} ¿Está disponible?${ask}`
  return `https://wa.me/${offer.store.whatsapp}?text=${encodeURIComponent(text)}`
}
