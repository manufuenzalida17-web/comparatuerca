import type { Vehicle } from '@/lib/types'

export const VEHICLE_CATALOG: Record<string, string[]> = {
  Chevrolet: ['Sail', 'Spark', 'Onix', 'Tracker', 'Captiva'],
  Hyundai: ['Accent', 'Grand i10', 'Creta', 'Tucson', 'Santa Fe'],
  Kia: ['Morning', 'Rio', 'Cerato', 'Sportage', 'Sonet'],
  Mazda: ['Mazda 2', 'Mazda 3', 'CX-3', 'CX-5'],
  MG: ['MG 3', 'MG ZS', 'MG HS'],
  Nissan: ['Versa', 'Kicks', 'Qashqai', 'Navara', 'X-Trail'],
  Peugeot: ['208', '2008', '3008', 'Partner'],
  Suzuki: ['Swift', 'Baleno', 'Celerio', 'Vitara', 'Jimny'],
  Toyota: ['Yaris', 'Corolla', 'RAV4', 'Hilux', 'Rush'],
}

export const MAKES = Object.keys(VEHICLE_CATALOG)

const CURRENT_YEAR = 2026
export const YEARS = Array.from({ length: 22 }, (_, i) => CURRENT_YEAR - i)

const PLATE_REGISTRY: Record<string, Vehicle> = {
  KJXP21: { make: 'Toyota', model: 'Yaris', year: 2019 },
  LTRB45: { make: 'Hyundai', model: 'Accent', year: 2021 },
  GHCS88: { make: 'Chevrolet', model: 'Sail', year: 2016 },
  PFZD12: { make: 'Kia', model: 'Rio', year: 2022 },
  RTWK90: { make: 'Suzuki', model: 'Swift', year: 2023 },
  HYLV33: { make: 'Toyota', model: 'Hilux', year: 2018 },
  JBDS71: { make: 'Nissan', model: 'Kicks', year: 2020 },
}

export const EXAMPLE_PLATES = Object.keys(PLATE_REGISTRY).slice(0, 4)

const VIN_MAKES: Record<string, { make: string; model: string }> = {
  JTD: { make: 'Toyota', model: 'Yaris' },
  MR0: { make: 'Toyota', model: 'Hilux' },
  KMH: { make: 'Hyundai', model: 'Accent' },
  KNA: { make: 'Kia', model: 'Rio' },
  '9BG': { make: 'Chevrolet', model: 'Onix' },
  LSG: { make: 'Chevrolet', model: 'Sail' },
  JS2: { make: 'Suzuki', model: 'Swift' },
  '3N1': { make: 'Nissan', model: 'Versa' },
  JM1: { make: 'Mazda', model: 'Mazda 3' },
  LSJ: { make: 'MG', model: 'MG ZS' },
  VF3: { make: 'Peugeot', model: '208' },
}

const VIN_YEAR_CODES: Record<string, number> = {
  '7': 2007, '8': 2008, '9': 2009, A: 2010, B: 2011, C: 2012, D: 2013,
  E: 2014, F: 2015, G: 2016, H: 2017, J: 2018, K: 2019, L: 2020,
  M: 2021, N: 2022, P: 2023, R: 2024, S: 2025, T: 2026,
}

export type LookupResult =
  | { ok: true; vehicle: Vehicle; source: 'patente' | 'vin' }
  | { ok: false; message: string }

export function lookupVehicle(raw: string): LookupResult {
  const value = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')

  if (value.length === 17) {
    const base = VIN_MAKES[value.slice(0, 3)]
    const year = VIN_YEAR_CODES[value[9]]
    if (base && year) {
      return { ok: true, vehicle: { ...base, year }, source: 'vin' }
    }
    return { ok: false, message: 'No pudimos decodificar este VIN. Selecciona tu vehículo manualmente.' }
  }

  if (/^[A-Z]{4}\d{2}$|^[A-Z]{2}\d{4}$/.test(value)) {
    const vehicle = PLATE_REGISTRY[value]
    if (vehicle) return { ok: true, vehicle, source: 'patente' }
    return { ok: false, message: 'Patente sin registros en nuestra base de ejemplo. Prueba con KJXP21 o LTRB45.' }
  }

  return { ok: false, message: 'Ingresa una patente chilena (ej: KJXP21) o un VIN de 17 caracteres.' }
}
