import type { Vehicle } from '@/lib/types'

export const VEHICLE_CATALOG: Record<string, string[]> = {
  // Japonesas
  Toyota: ['Avalon', 'Camry', 'Corolla', 'Corolla Cross', 'Etios', 'GR Supra', 'Hiace', 'Hilux', 'Innova', 'Land Cruiser', 'Prius', 'RAV4', 'Rush', 'Yaris', 'Yaris Sedan'],
  Nissan: ['370Z', 'Altima', 'Arena', 'Cabstar', 'Evalia', 'Frontier', 'GT-R', 'Juke', 'Kicks', 'Leaf', 'March', 'Micra', 'Murano', 'Navara', 'NP300', 'Pathfinder', 'Patrol', 'Qashqai', 'Sentra', 'Sunny', 'Terrano', 'Tiida', 'Urvan', 'V-Drive', 'Versa', 'X-Trail'],
  Honda: ['Accord', 'City', 'Civic', 'CR-V', 'Fit', 'HR-V', 'Pilot', 'Ridgeline'],
  Mazda: ['BT-50', 'CX-3', 'CX-30', 'CX-5', 'CX-7', 'CX-9', 'Mazda 2', 'Mazda 3', 'Mazda 6', 'MX-5'],
  Mitsubishi: ['ASX', 'Eclipse Cross', 'L200', 'Lancer', 'Montero', 'Outlander', 'Triton'],
  Subaru: ['Forester', 'Impreza', 'Levorg', 'Outback', 'XV'],
  Suzuki: ['APV', 'Baleno', 'Celerio', 'Ciaz', 'Grand Vitara', 'Jimny', 'Kizashi', 'S-Cross', 'Swift', 'Swift DZire', 'Vitara'],
  Isuzu: ['D-Max', 'MU-X'],
  Daihatsu: ['Terios'],
  // Coreanas
  Hyundai: ['Accent', 'Cresta', 'Creta', 'Elantra', 'Grand i10', 'H1', 'HD35', 'Hd78', 'ix35', 'Santa Fe', 'Staria', 'Tiburon', 'Tucson', 'Veloster', 'Venue'],
  Kia: ['Carens', 'Carnival', 'Cerato', 'EV6', 'K2700', 'Mohave', 'Morning', 'Niro', 'Optima', 'Picanto', 'Rio', 'Seltos', 'Sephia', 'Sephia II', 'Sonet', 'Sorento', 'Sportage', 'Stonic'],
  SsangYong: ['Actyon', 'Korando', 'Musso', 'Rexton', 'Tivoli'],
  // Americanas
  Chevrolet: ['Aveo', 'Aveo Emotion', 'Blazer', 'Camaro', 'Captiva', 'Corsa', 'Cobalt', 'Cruze', 'D-Max', 'Equinox', 'Express', 'Onix', 'Optra', 'Sail', 'S10', 'Silverado', 'Sonic', 'Spark', 'Spark GT', 'Suburban', 'Tahoe', 'Tracker', 'Trailblazer'],
  Ford: ['Bronco', 'EcoSport', 'Edge', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'Focus', 'Fiesta', 'Fusion', 'Kuga', 'Maverick', 'Mustang', 'Ranger', 'S-Max', 'Territory', 'Transit'],
  Jeep: ['Cherokee', 'Compass', 'Gladiator', 'Grand Cherokee', 'Renegade', 'Wrangler'],
  Dodge: ['Durango', 'Journey', 'Neon', 'Ram 1500', 'Ram 2500'],
  RAM: ['1500', '2500', '700'],
  GMC: ['Acadia', 'Sierra', 'Terrain', 'Yukon'],
  Chrysler: ['300C', 'Pacific', 'Town & Country', 'Voyager'],
  Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y'],
  // Europeas
  Volkswagen: ['Amarok', 'Golf', 'Jetta', 'Nivus', 'Passat', 'Polo', 'Saveiro', 'T-Cross', 'Taos', 'Tiguan', 'Touareg', 'Virtus', 'Voyage'],
  Renault: ['Captur', 'Clio', 'Duster', 'Fluence', 'Kangoo', 'Koleos', 'Laguna', 'Logan', 'Megane', 'Oroch', 'Sandero', 'Symbol', 'Twingo'],
  Peugeot: ['2008', '208', '3008', '301', '308', '408', '5008', 'Boxer', 'Expert', 'Partner', 'Rifter', 'Van'],
  Citroën: ['Berlingo', 'C3', 'C3 Aircross', 'C4', 'C4 Cactus', 'C5 Aircross', 'Jumpy', 'SpaceTourer'],
  Fiat: ['500', 'Argo', 'Cronos', 'Ducato', 'Fiorino', 'Freemont', 'Ideas', 'Mobi', 'Palio', 'Panda', 'Punto', 'Siena', 'Strada', 'Toro', 'Uno', 'Uno Way'],
  Opel: ['Astra', 'Corsa', 'Grandland', 'Mokka', 'Vivaro', 'Zafira'],
  Dacia: ['Duster', 'Logan', 'Sandero'],
  Volvo: ['XC40', 'XC60', 'XC90'],
  BMW: ['Serie 1', 'Serie 3', 'Serie 5', 'X1', 'X3', 'X5'],
  'Mercedes-Benz': ['Clase A', 'Clase C', 'Clase E', 'Clase GLA', 'Clase GLC', 'Sprinter'],
  Audi: ['A1', 'A3', 'A4', 'Q3', 'Q5', 'Q7'],
  'Land Rover': ['Defender', 'Discovery', 'Discovery Sport', 'Evoque', 'Range Rover Evoque'],
  Mini: ['Cooper', 'Countryman'],
  // Chinas
  MG: ['MG 3', 'MG 5', 'MG 6', 'MG GT', 'MG HS', 'MG One', 'MG RX5', 'MG ZS', 'MG ZS EV', 'Wuling Conferr', 'Wuling Kai Wei'],
  Chery: ['Arrizo 5', 'Arrizo 6', 'Chery QQ', 'Omoda 5', 'Tiggo 2', 'Tiggo 2 Pro', 'Tiggo 3', 'Tiggo 4', 'Tiggo 4 Pro', 'Tiggo 5', 'Tiggo 7', 'Tiggo 8', 'Tiggo 9'],
  'Great Wall': ['Haval H6', 'Haval Jolion', 'Poer', 'Wingle 5', 'Wingle 7'],
  BYD: ['Dolphin', 'Seal', 'Song Plus', 'Tang', 'Yuan Plus'],
  GAC: ['GS3', 'GS4', 'GS8', 'Empow'],
  JAC: ['e-JS1', 'JS2', 'JS4', 'Sei 7', 'Sunray', 'T6', 'T8', 'Tucson T8'],
  BAIC: ['BJ40', 'X25', 'X55', 'X7'],
  Changan: ['CS35', 'CS55', 'CS75', 'Hunter', 'Star Truck'],
  DFSK: ['C35', 'Cargo Van', 'Dominer', 'Fengon 500', 'Fengon 580', 'Mini Truck'],
  Foton: ['Sauvana', 'Terracota', 'Thunder', 'Tuner'],
  Haval: ['H2', 'H6', 'H6 HEV', 'Jolion'],
  JMC: ['Vigus'],
  Lifan: ['Maiwei', 'Myway', 'X50', 'X60'],
  Maxus: ['EUNIQ 5', 'T60', 'V80'],
  Zotye: ['Z100', 'T200'],
  Brilliance: ['V3', 'V5'],
  Haima: ['7X', 'S5'],
  Soueast: ['DX3', 'DX7'],
  Wuling: ['Conferr', 'Kai Wei'],
  // Otras asiáticas
  Proton: ['X50', 'X70'],
  VinFast: ['VF 6', 'VF 7', 'VF 8', 'VF e34'],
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
