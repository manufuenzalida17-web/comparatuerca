export type GroupId = 'mecanica' | 'carroceria' | 'neumaticos' | 'accesorios' | 'luces' | 'detailing'

export type CategoryId =
  | 'frenos'
  | 'suspension'
  | 'motor'
  | 'refrigeracion'
  | 'filtros'
  | 'encendido'
  | 'parachoques'
  | 'focos'
  | 'espejos'
  | 'capo'
  | 'guardafangos'
  | 'rejillas'
  | 'manillas'
  | 'neumaticos'
  | 'radios'
  | 'parlantes'
  | 'audio'
  | 'luces'
  | 'detailing'

export type PartType = 'original' | 'alternativo'
export type Availability = 'stock' | 'pedido'
export type Side = 'Izquierdo' | 'Derecho'

export interface Fitment {
  make: string
  model: string
  from: number
  to: number
  /** true: asignación genérica, sin verificar contra un catálogo del fabricante */
  referencial?: boolean
}

export interface PartNumber {
  code: string
  brand: string
  type: PartType
  description?: string
  price?: number
  storeId?: string
  specs?: { label: string; value: string }[]
  certifications?: Certification[]
}

export interface Certification {
  code: string
  detail: string
}

export interface ProductInsights {
  solves: string
  choose: string[]
  why: string[]
  certifications: Certification[]
}

export interface Product {
  id: string
  name: string
  category: CategoryId
  image: string
  description: string
  keywords: string[]
  specs: { label: string; value: string }[]
  universal: boolean
  fitments: Fitment[]
  partNumbers: PartNumber[]
  side?: Side
  condition?: string
  insights: ProductInsights
}

export interface Store {
  id: string
  name: string
  region: string
  comuna: string
  address: string
  lat: number
  lng: number
  whatsapp: string
  website: string
  rating: number
  reviews: number
  hours: string
  scale: 'cadena' | 'pyme'
}

export interface Offer {
  id: string
  productId: string
  storeId: string
  brand: string
  partNumber: string
  type: PartType
  availability: Availability
  stockQty: number
  deliveryDays: number
  price: number
  previousPrice: number | null
  warrantyMonths: number
}

export interface Vehicle {
  make: string
  model: string
  year: number
  /** Cilindrada y combustible, ej: "2.4 L Diésel" (opcional) */
  engine?: string
}

export interface Coordinates {
  lat: number
  lng: number
}

export type SortOption = 'precio-asc' | 'precio-desc' | 'descuento' | 'cercania'

export interface TireFilters {
  widths: string[]
  profiles: string[]
  rims: string[]
  usages: string[]
  standards: string[]
}

export interface Filters {
  region: string
  comuna: string
  types: PartType[]
  availability: Availability[]
  onlyDeals: boolean
  sort: SortOption
  group: GroupId | null
  scale: 'cadena' | 'pyme' | null
  tires: TireFilters
}
