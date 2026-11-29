import type { Coordinates } from '@/lib/types'

export const REGIONS: { name: string; comunas: { name: string; lat: number; lng: number }[] }[] = [
  {
    name: 'Antofagasta',
    comunas: [
      { name: 'Antofagasta', lat: -23.6509, lng: -70.3975 },
      { name: 'Calama', lat: -22.4544, lng: -68.9294 },
    ],
  },
  {
    name: 'Coquimbo',
    comunas: [
      { name: 'La Serena', lat: -29.9027, lng: -71.2519 },
      { name: 'Coquimbo', lat: -29.9533, lng: -71.3436 },
    ],
  },
  {
    name: 'Valparaíso',
    comunas: [
      { name: 'Valparaíso', lat: -33.0472, lng: -71.6127 },
      { name: 'Viña del Mar', lat: -33.0245, lng: -71.5518 },
      { name: 'Quilpué', lat: -33.0481, lng: -71.4417 },
    ],
  },
  {
    name: 'Metropolitana',
    comunas: [
      { name: 'Santiago', lat: -33.4489, lng: -70.6693 },
      { name: 'Providencia', lat: -33.4314, lng: -70.6093 },
      { name: 'Las Condes', lat: -33.4116, lng: -70.5667 },
      { name: 'Ñuñoa', lat: -33.4569, lng: -70.5975 },
      { name: 'San Miguel', lat: -33.4969, lng: -70.6514 },
      { name: 'Maipú', lat: -33.5106, lng: -70.7572 },
      { name: 'La Florida', lat: -33.5227, lng: -70.5986 },
      { name: 'Puente Alto', lat: -33.6117, lng: -70.5758 },
    ],
  },
  {
    name: 'Maule',
    comunas: [{ name: 'Talca', lat: -35.4264, lng: -71.6554 }],
  },
  {
    name: 'Biobío',
    comunas: [
      { name: 'Concepción', lat: -36.8201, lng: -73.0444 },
      { name: 'Talcahuano', lat: -36.7249, lng: -73.1168 },
      { name: 'Los Ángeles', lat: -37.4697, lng: -72.3537 },
    ],
  },
  {
    name: 'Araucanía',
    comunas: [{ name: 'Temuco', lat: -38.7359, lng: -72.5904 }],
  },
  {
    name: 'Los Lagos',
    comunas: [
      { name: 'Puerto Montt', lat: -41.4693, lng: -72.9424 },
      { name: 'Osorno', lat: -40.5739, lng: -73.1336 },
    ],
  },
]

export const DEFAULT_COORDS: Coordinates = { lat: -33.4489, lng: -70.6693 }

export function getComunaCoords(comuna: string): Coordinates | null {
  for (const region of REGIONS) {
    const found = region.comunas.find((c) => c.name === comuna)
    if (found) return { lat: found.lat, lng: found.lng }
  }
  return null
}
