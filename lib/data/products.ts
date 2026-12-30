import { CATEGORY_MAP } from '@/lib/data/categories'
import { VEHICLE_CATALOG } from '@/lib/data/vehicles'
import type { Fitment, Offer, PartNumber, PartType, Product, ProductInsights, Side } from '@/lib/types'

export { CATEGORIES, CATEGORY_NAMES, GROUPS, GROUP_MAP, categoryGroup } from '@/lib/data/categories'

const f = (make: string, model: string, from: number, to: number): Fitment => ({ make, model, from, to })

// Segmento SUV / camioneta: pares marca|modelo del catálogo de vehículos
const SUV_PAIRS = new Set([
  'Toyota|Hilux', 'Toyota|RAV4', 'Toyota|Land Cruiser', 'Toyota|Corolla Cross', 'Toyota|Innova', 'Toyota|Hiace',
  'Nissan|Navara', 'Nissan|NP300', 'Nissan|Frontier', 'Nissan|X-Trail', 'Nissan|Qashqai', 'Nissan|Pathfinder', 'Nissan|Patrol', 'Nissan|Terrano', 'Nissan|Murano',
  'Hyundai|Tucson', 'Hyundai|Santa Fe', 'Hyundai|Creta', 'Hyundai|ix35', 'Hyundai|Venue', 'Hyundai|HD35', 'Hyundai|Hd78', 'Hyundai|H1',
  'Kia|Sportage', 'Kia|Sorento', 'Kia|Seltos', 'Kia|Sonet', 'Kia|Mohave', 'Kia|K2700',
  'Mazda|CX-5', 'Mazda|CX-3', 'Mazda|CX-30', 'Mazda|CX-7', 'Mazda|CX-9', 'Mazda|BT-50',
  'Mitsubishi|L200', 'Mitsubishi|Triton', 'Mitsubishi|Outlander', 'Mitsubishi|ASX', 'Mitsubishi|Montero', 'Mitsubishi|Eclipse Cross',
  'Suzuki|Grand Vitara', 'Suzuki|Vitara', 'Suzuki|Jimny', 'Suzuki|S-Cross', 'Suzuki|APV',
  'Chevrolet|Tracker', 'Chevrolet|Captiva', 'Chevrolet|Equinox', 'Chevrolet|Blazer', 'Chevrolet|Trailblazer', 'Chevrolet|S10', 'Chevrolet|Silverado', 'Chevrolet|Suburban', 'Chevrolet|Tahoe',
  'Ford|Ranger', 'Ford|EcoSport', 'Ford|Escape', 'Ford|Kuga', 'Ford|Explorer', 'Ford|Expedition', 'Ford|F-150', 'Ford|F-250', 'Ford|Bronco', 'Ford|Maverick', 'Ford|Territory',
  'Jeep|Renegade', 'Jeep|Compass', 'Jeep|Cherokee', 'Jeep|Grand Cherokee', 'Jeep|Wrangler', 'Jeep|Gladiator',
  'Isuzu|D-Max', 'Isuzu|MU-X', 'RAM|1500', 'RAM|2500', 'RAM|700', 'Dodge|Ram 1500', 'Dodge|Ram 2500',
  'Volkswagen|Amarok', 'Volkswagen|Tiguan', 'Volkswagen|T-Cross', 'Volkswagen|Taos', 'Volkswagen|Saveiro',
  'Renault|Duster', 'Renault|Oroch', 'Renault|Koleos', 'Renault|Captur',
  'Peugeot|2008', 'Peugeot|3008', 'Peugeot|5008', 'Peugeot|Partner', 'Peugeot|Expert', 'Peugeot|Boxer', 'Peugeot|Rifter',
  'Citroën|C3 Aircross', 'Citroën|C5 Aircross', 'Citroën|Berlingo', 'Citroën|Jumpy', 'Citroën|SpaceTourer',
  'Fiat|Toro', 'Fiat|Strada', 'Fiat|Ducato', 'Fiat|Freemont', 'Fiat|Ideas',
  'SsangYong|Korando', 'SsangYong|Musso', 'SsangYong|Rexton', 'SsangYong|Actyon', 'SsangYong|Tivoli',
  'MG|MG ZS', 'MG|MG HS', 'MG|MG RX5', 'MG|MG One',
  'Chery|Tiggo 2', 'Chery|Tiggo 2 Pro', 'Chery|Tiggo 3', 'Chery|Tiggo 4', 'Chery|Tiggo 4 Pro', 'Chery|Tiggo 5', 'Chery|Tiggo 7', 'Chery|Tiggo 8', 'Chery|Tiggo 9', 'Chery|Omoda 5',
  'Great Wall|Wingle 5', 'Great Wall|Wingle 7', 'Great Wall|Poer', 'Great Wall|Haval H6', 'Great Wall|Haval Jolion',
  'Haval|H2', 'Haval|H6', 'Haval|H6 HEV', 'Haval|Jolion',
  'Changan|CS35', 'Changan|CS55', 'Changan|CS75', 'Changan|Hunter', 'Changan|Star Truck',
  'DFSK|C35', 'DFSK|Fengon 500', 'DFSK|Fengon 580', 'DFSK|Mini Truck', 'DFSK|Cargo Van',
  'JAC|T6', 'JAC|T8', 'JAC|Sei 7', 'JAC|Sunray', 'JAC|JS4', 'JAC|JS2',
  'BAIC|BJ40', 'BAIC|X7', 'Foton|Sauvana', 'Foton|Terracota', 'Foton|Thunder', 'Foton|Tuner',
  'Maxus|T60', 'Maxus|V80', 'Maxus|EUNIQ 5', 'JMC|Vigus', 'GAC|GS3', 'GAC|GS4', 'GAC|GS8',
  'Subaru|Forester', 'Subaru|Outback', 'Subaru|XV', 'Subaru|Impreza', 'Subaru|Levorg',
  'Honda|CR-V', 'Honda|HR-V', 'Honda|Pilot', 'Honda|Ridgeline',
  'SsangYong|Rexton', 'Tesla|Model Y', 'Tesla|Model X',
  'Land Rover|Defender', 'Land Rover|Discovery', 'Land Rover|Discovery Sport', 'Land Rover|Evoque', 'Land Rover|Range Rover Evoque',
  'Volvo|XC40', 'Volvo|XC60', 'Volvo|XC90',
  'BMW|X1', 'BMW|X3', 'BMW|X5', 'Mercedes-Benz|Clase GLA', 'Mercedes-Benz|Clase GLC', 'Mercedes-Benz|Sprinter',
  'Audi|Q3', 'Audi|Q5', 'Audi|Q7', 'Mini|Countryman', 'Opel|Grandland', 'Opel|Mokka',
  'BYD|Song Plus', 'BYD|Tang', 'Lifan|Myway', 'Lifan|Maiwei', 'Lifan|X60', 'Brilliance|V3', 'Brilliance|V5', 'Haima|S5', 'Haima|7X', 'Soueast|DX3', 'Soueast|DX7', 'Zotye|T200', 'VinFast|VF 8', 'Proton|X70',
])

const ALL_FITMENTS: Fitment[] = Object.entries(VEHICLE_CATALOG).flatMap(([make, models]) =>
  models.map((model) => ({ ...f(make, model, 2008, 2026), referencial: true })),
)

const COMPACT_CARS: Fitment[] = ALL_FITMENTS.filter((v) => !SUV_PAIRS.has(`${v.make}|${v.model}`))

const SEDANS: Fitment[] = COMPACT_CARS

const SUV_PICKUP: Fitment[] = ALL_FITMENTS.filter((v) => SUV_PAIRS.has(`${v.make}|${v.model}`))

const PICKUP_PAIRS = new Set([
  'Toyota|Hilux', 'Toyota|Land Cruiser', 'Nissan|Navara', 'Nissan|NP300', 'Nissan|Frontier',
  'Mitsubishi|L200', 'Mitsubishi|Triton', 'Isuzu|D-Max', 'Ford|Ranger', 'Volkswagen|Amarok',
  'Mazda|BT-50', 'Great Wall|Wingle 5', 'Great Wall|Wingle 7', 'Great Wall|Poer', 'Maxus|T60',
  'JAC|T6', 'JAC|T8', 'Changan|Hunter', 'Foton|Thunder', 'Chevrolet|S10', 'Chevrolet|Silverado',
  'SsangYong|Musso', 'RAM|1500', 'RAM|2500', 'Dodge|Ram 1500', 'Dodge|Ram 2500',
])

const PICKUPS: Fitment[] = ALL_FITMENTS.filter((v) => PICKUP_PAIRS.has(`${v.make}|${v.model}`))

const ALL_VEHICLES: Fitment[] = ALL_FITMENTS

/** Piezas que nombran modelos concretos: solo esos modelos, pendientes de confirmar año y motor */
const onlyModels = (...pairs: string[]): Fitment[] => ALL_FITMENTS.filter((v) => pairs.includes(`${v.make}|${v.model}`))

interface Codes {
  oem: string
  alts: [brand: string, code: string][]
}

interface ProductSeed extends Omit<Product, 'partNumbers' | 'insights' | 'side'> {
  solves: string
  insights?: Partial<Omit<ProductInsights, 'solves'>>
  basePrice: number
  originalBrand: string
  codes: Codes
  sides?: Record<Side, Codes>
  storeIds: string[]
}

const PARTS_STORES = ['boston-stgo', 'rahn-stgo', 'acce-stgo', 'boston-vina', 'rahn-valpo', 'acce-serena', 'acce-antof', 'acce-talca', 'rahn-temuco', 'pyme-repu-independencia', 'pyme-frenos-maipu', 'pyme-taller-puentehondo', 'pyme-repu-villalemana', 'pyme-repu-antof', 'pyme-repu-talca', 'pyme-repu-conce']
const BODY_STORES = ['boston-stgo', 'rahn-stgo', 'boston-vina', 'boston-quilpue', 'rahn-valpo', 'acce-vina', 'acce-quilpue', 'acce-valpo', 'acce-serena', 'acce-conce', 'acce-talca', 'pyme-repu-villalemana', 'pyme-repu-independencia', 'pyme-repu-conce', 'pyme-repu-talca']
const TIRE_STORES = ['chileneumaticos-stgo', 'chileneumaticos-valpo', 'zs-motor-stgo', 'zs-motor-vina', 'boston-stgo', 'rahn-stgo', 'boston-vina', 'boston-quilpue', 'pyme-vulca-quilpue', 'pyme-neu-vina', 'pyme-vulca-stgo', 'pyme-neu-serena']
const AUDIO_STORES = ['acce-stgo', 'acce-vina', 'acce-quilpue', 'acce-valpo', 'acce-pmontt', 'acce-conce', 'acce-antof', 'boston-stgo', 'pyme-audio-valpo', 'pyme-led-villalemana', 'pyme-audio-pmontt']
const LIGHT_STORES = ['acce-stgo', 'acce-vina', 'acce-quilpue', 'acce-valpo', 'acce-pmontt', 'boston-stgo', 'boston-vina', 'pyme-led-villalemana', 'pyme-audio-valpo']
const DETAIL_STORES = ['acce-stgo', 'acce-vina', 'acce-valpo', 'acce-conce', 'acce-temuco', 'acce-talca', 'pyme-audio-valpo', 'pyme-led-villalemana', 'detail-pro-nunoa', 'detail-lavpremium-vina', 'detail-interior-valpo', 'detail-ceramico-quilpue', 'detail-studio-conce', 'detail-serena-premium']

const SEEDS: ProductSeed[] = [
  // ───────── Mecánica · Frenos
  {
    id: 'pastillas-delanteras-ceramicas',
    name: 'Pastillas de freno delanteras cerámicas',
    category: 'frenos',
    image: '/images/pastillas-freno.png',
    description: 'Juego de 4 pastillas de freno delanteras con compuesto cerámico de bajo polvo y bajo ruido. Incluye láminas antirruido y sensor de desgaste.',
    keywords: ['pastillas', 'freno', 'frenos', 'balatas', 'delanteras'],
    specs: [
      { label: 'Compuesto', value: 'Cerámico' },
      { label: 'Piezas', value: '4 unidades (eje delantero)' },
      { label: 'Sensor de desgaste', value: 'Incluido' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Elimina el chirrido al frenar, el pedal esponjoso y el polvo negro en las llantas, devolviendo una frenada firme en ciudad.',
    basePrice: 32990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '04465-0D120', alts: [['Bosch', '0 986 BB0 718'], ['Brembo', 'P 83 152'], ['Frasle', 'PD/1529'], ['TRW', 'GDB3604']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'pastillas-delanteras-suv',
    name: 'Pastillas de freno delanteras SUV / Camioneta',
    category: 'frenos',
    image: '/images/pastillas-freno.png',
    description: 'Pastillas semimetálicas reforzadas para SUV y camionetas. Mayor resistencia a temperatura para carga y ruta.',
    keywords: ['pastillas', 'freno', 'frenos', 'camioneta', 'suv', 'balatas'],
    specs: [
      { label: 'Compuesto', value: 'Semimetálico' },
      { label: 'Piezas', value: '4 unidades' },
      { label: 'Uso', value: 'Carga / ruta' },
    ],
    universal: false,
    fitments: SUV_PICKUP,
    solves: 'Evita la pérdida de frenado (fading) al bajar cuestas cargado o en viajes largos por ruta.',
    basePrice: 44990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '04465-0K290', alts: [['Bosch', '0 986 BB0 947'], ['Akebono', 'AN-8186WK'], ['Frasle', 'PD/1643'], ['Jurid', '572593J']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'discos-freno',
    name: 'Par de discos de freno ventilados',
    category: 'frenos',
    image: '/images/discos-freno.png',
    description: 'Par de discos delanteros ventilados con tratamiento anticorrosión. Recomendado cambiar junto a las pastillas.',
    keywords: ['disco', 'discos', 'freno', 'frenos', 'rotor'],
    specs: [
      { label: 'Tipo', value: 'Ventilado' },
      { label: 'Cantidad', value: '2 unidades' },
      { label: 'Recubrimiento', value: 'Anticorrosión' },
    ],
    universal: false,
    fitments: [...COMPACT_CARS, ...SUV_PICKUP],
    solves: 'Corrige la vibración del volante y del pedal al frenar causada por discos cristalizados o bajo el espesor mínimo.',
    basePrice: 58990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '43512-0D130', alts: [['Brembo', '09.B355.11'], ['Fremax', 'BD-5612'], ['Bosch', '0 986 479 R25']] },
    storeIds: PARTS_STORES.slice(0, 7),
  },
  {
    id: 'caliper-delantero',
    name: 'Caliper de freno delantero',
    category: 'frenos',
    image: '/images/caliper.png',
    description: 'Pinza de freno delantera remanufacturada de fábrica, con pistón sellado y probada en presión. Se acepta devolución de la pieza usada.',
    keywords: ['caliper', 'caliper freno', 'pinza', 'pinza freno', 'frenos', 'morning', 'rio'],
    specs: [
      { label: 'Tipo', value: 'Flotante 1 pistón' },
      { label: 'Estado', value: 'Remanufacturado' },
      { label: 'Incluye', value: 'Pistón y sellos nuevos' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Soluciona el caliper mordido o con pistón trabado que recalienta la rueda, gasta pastillas y desalinea el auto.',
    basePrice: 64990,
    originalBrand: 'Kia Genuine Parts',
    codes: {
      oem: '58130-1W000',
      alts: [
        ['Cardone', '19-B3304'],
        ['TRW', 'BHS-912'],
        ['Fte', 'KN210312'],
      ],
    },
    storeIds: PARTS_STORES,
  },
  {
    id: 'kit-embrague',
    name: 'Kit de embrague completo 3 piezas',
    category: 'motor',
    image: '/images/kit-embrague.png',
    description: 'Kit con disco de embrague, prensa (plate) y collarín con rodamiento guiado. Para motor 1.4 / 1.6 manual.',
    keywords: ['embrague', 'clutch', 'prensa', 'plate', 'collarin', 'collarín', 'kit embrague', 'transmision'],
    specs: [
      { label: 'Piezas', value: 'Disco, prensa y collarín' },
      { label: 'Diámetro disco', value: '215 mm' },
      { label: 'Transmisión', value: 'Manual' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Termina con el patinado del embrague, el olor a quemado en subidas y la caja que “entra dura” al poner cambios.',
    basePrice: 159990,
    originalBrand: 'Valeo',
    codes: {
      oem: '826501',
      alts: [
        ['Sachs', 'K70132-01'],
        ['Luk', '620 3168 00'],
        ['Exedy', 'TYK2003'],
      ],
    },
    storeIds: PARTS_STORES,
  },
  {
    id: 'radiador-hilux',
    name: 'Radiador de agua Toyota Hilux diesel',
    category: 'refrigeracion',
    image: '/images/radiador.png',
    description: 'Radiador de alta capacidad para motor diésel 2.4 / 2.8, núcleo de aluminio y estanques reforzados.',
    keywords: ['radiador', 'hilux', 'refrigeracion', 'refrigeración', 'diesel', 'temperatura'],
    specs: [
      { label: 'Núcleo', value: 'Aluminio 26 mm' },
      { label: 'Motor', value: 'Diésel 2.4 / 2.8' },
    ],
    universal: false,
    fitments: onlyModels('Toyota|Hilux'),
    solves: 'Mantiene la temperatura del diésel a raya al remolcar o subir cuestas con carga, evitando el daño de culata.',
    basePrice: 219990,
    originalBrand: 'Denso (equipo original Toyota)',
    codes: {
      oem: '16400-0L160',
      alts: [
        ['Koyorad', 'PL018790'],
        ['Nissens', '65700'],
        ['Valeo', '735821'],
      ],
    },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  {
    id: 'bomba-agua-accent',
    name: 'Bomba de agua Hyundai Accent / Kia Rio',
    category: 'refrigeracion',
    image: '/images/bomba-agua.png',
    description: 'Bomba de agua con cuerpo de aluminio y junta incluida para motores Gamma 1.6.',
    keywords: ['bomba de agua', 'bomba', 'accent', 'rio', 'refrigeracion', 'fuga'],
    specs: [
      { label: 'Impulsor', value: 'Metálico' },
      { label: 'Incluye', value: 'Junta' },
    ],
    universal: false,
    fitments: onlyModels('Hyundai|Accent', 'Kia|Rio'),
    solves: 'Detiene la fuga de refrigerante por sello gastado y el ruido de rodamiento seco en el frente del motor.',
    basePrice: 46990,
    originalBrand: 'Hyundai Mobis',
    codes: {
      oem: '25100-2B000',
      alts: [
        ['Aisin', 'WPT-101'],
        ['GMB', 'GWH-55'],
        ['SKF', 'VKPC 81220'],
      ],
    },
    storeIds: PARTS_STORES.slice(0, 7),
  },
  {
    id: 'kit-distribucion-morning',
    name: 'Kit de distribución Kia Morning 1.0 / 1.1',
    category: 'motor',
    image: '/images/correa.png',
    description: 'Kit de correa dentada, tensor y polea para motores 1.0 / 1.1 de Kia Morning y Picanto.',
    keywords: ['distribucion', 'distribución', 'correa', 'kit', 'tensor', 'morning', 'picanto'],
    specs: [
      { label: 'Incluye', value: 'Correa y tensor' },
      { label: 'Intervalo', value: '90.000 km / 5 años' },
    ],
    universal: false,
    fitments: onlyModels('Kia|Morning', 'Kia|Picanto'),
    solves: 'Previene el corte de correa en el motor 1.0/1.1, que deja el auto detenido y puede doblar válvulas.',
    basePrice: 79990,
    originalBrand: 'Hyundai Mobis',
    codes: {
      oem: '24312-02511',
      alts: [
        ['Gates', 'K015PK975'],
        ['Dayco', 'KTB975'],
        ['Contitech', 'CT 975 K2'],
      ],
    },
    storeIds: PARTS_STORES,
  },
  {
    id: 'amortiguador-trasero-hilux',
    name: 'Amortiguador trasero reforzado Hilux / Navara',
    category: 'suspension',
    image: '/images/amortiguador.png',
    description: 'Amortiguador trasero monotubo a gas de carrera larga para camionetas con carga o alza.',
    keywords: ['amortiguador', 'amortiguadores', 'trasero', 'hilux', 'navara', 'suspension'],
    specs: [
      { label: 'Tecnología', value: 'Monotubo a gas' },
      { label: 'Posición', value: 'Trasero' },
    ],
    universal: false,
    fitments: onlyModels('Toyota|Hilux', 'Nissan|Navara'),
    solves: 'Controla el rebote extra de la camioneta cargada o con alza, manteniendo el neumático pegado al suelo.',
    basePrice: 79990,
    originalBrand: 'Toyota Genuine Parts',
    codes: {
      oem: '48531-0K470',
      alts: [
        ['Monroe', '911541'],
        ['KYB', '349180'],
        ['Sachs', '316 966'],
      ],
    },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  {
    id: 'kit-embrague-l200',
    name: 'Kit de embrague Mitsubishi L200 2.5 diésel',
    category: 'motor',
    image: '/images/kit-embrague.png',
    description: 'Kit de embrague reforzado para motor diésel 2.5 de L200 y Triton, con disco de hacecillo orgánico.',
    keywords: ['embrague', 'clutch', 'l200', 'triton', 'diesel', 'kit'],
    specs: [
      { label: 'Piezas', value: 'Disco, prensa y collarín' },
      { label: 'Diámetro disco', value: '250 mm' },
      { label: 'Motor', value: 'Diésel 2.5' },
    ],
    universal: false,
    fitments: onlyModels('Mitsubishi|L200', 'Mitsubishi|Triton'),
    solves: 'Recupera la tracción real en un 4x4 que patina embrague en subidas con carga o al remolcar.',
    basePrice: 229990,
    originalBrand: 'Exedy (equipo original Mitsubishi)',
    codes: {
      oem: 'MB617014',
      alts: [
        ['Sachs', 'K70428-01'],
        ['LuK', '624 3428 33'],
        ['Valeo', '826905'],
      ],
    },
    storeIds: PARTS_STORES,
  },
  {
    id: 'radiador-accent',
    name: 'Radiador de agua Hyundai Accent / Kia Rio',
    category: 'refrigeracion',
    image: '/images/radiador.png',
    description: 'Radiador de núcleo plástico-aluminio para Accent, Rio y Cerato con motor 1.4 / 1.6 bencinero.',
    keywords: ['radiador', 'accent', 'rio', 'refrigeracion', 'temperatura'],
    specs: [
      { label: 'Núcleo', value: 'Aluminio 16 mm' },
      { label: 'Motor', value: '1.4 / 1.6' },
    ],
    universal: false,
    fitments: onlyModels('Hyundai|Accent', 'Kia|Rio', 'Kia|Cerato'),
    solves: 'Soluciona recalentamiento, pérdida de refrigerante y aguja alta en tacos por radiador tapado o con fisura.',
    basePrice: 94990,
    originalBrand: 'Hyundai Mobis',
    codes: {
      oem: '25310-1R000',
      alts: [
        ['Koyorad', 'PL014405'],
        ['Nissens', '60908'],
        ['Valeo', '734582'],
      ],
    },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  // ───────── Mecánica · Suspensión
  {
    id: 'amortiguador-delantero',
    name: 'Amortiguador delantero a gas',
    category: 'suspension',
    image: '/images/amortiguador.png',
    description: 'Amortiguador delantero bitubo a gas. Mejora estabilidad y frenado. Precio por unidad.',
    keywords: ['amortiguador', 'amortiguadores', 'suspension', 'suspensión', 'strut'],
    specs: [
      { label: 'Tecnología', value: 'Bitubo a gas' },
      { label: 'Posición', value: 'Delantero' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Elimina el rebote excesivo, el “cabeceo” al frenar y la sensación de flotar en carretera.',
    basePrice: 49990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '48510-0DA10', alts: [['Monroe', 'G16585'], ['KYB', '339424'], ['Sachs', '317 581'], ['Cofap', 'GP32852']] },
    sides: {
      Izquierdo: { oem: '48520-0DA10', alts: [['Monroe', 'G16585L'], ['KYB', '339425'], ['Sachs', '317 582'], ['Cofap', 'GP32853']] },
      Derecho: { oem: '48510-0DA10', alts: [['Monroe', 'G16585R'], ['KYB', '339424'], ['Sachs', '317 581'], ['Cofap', 'GP32852']] },
    },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  {
    id: 'bandeja-inferior',
    name: 'Bandeja de suspensión inferior con rótula',
    category: 'suspension',
    image: '/images/bandeja.png',
    description: 'Brazo de control inferior delantero con rótula y bujes instalados. Listo para montar.',
    keywords: ['bandeja', 'brazo', 'rotula', 'rótula', 'suspension', 'parrilla suspension', 'bujes'],
    specs: [
      { label: 'Material', value: 'Acero estampado' },
      { label: 'Incluye', value: 'Rótula y bujes' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Termina con los golpes metálicos en baches, el desalineado constante y el desgaste disparejo del neumático.',
    basePrice: 54990,
    originalBrand: 'Hyundai Mobis',
    codes: { oem: '54500-1R000', alts: [['CTR', 'CQKH-34'], ['555', 'SA-H010'], ['Moog', 'HY-WP-13650']] },
    sides: {
      Izquierdo: { oem: '54500-1R000', alts: [['CTR', 'CQKH-34L'], ['555', 'SA-H010L'], ['Moog', 'HY-WP-13650']] },
      Derecho: { oem: '54501-1R000', alts: [['CTR', 'CQKH-34R'], ['555', 'SA-H010R'], ['Moog', 'HY-WP-13651']] },
    },
    storeIds: PARTS_STORES.slice(1, 9),
  },
  // ───────── Mecánica · Motor
  {
    id: 'kit-distribucion',
    name: 'Kit de distribución con bomba de agua',
    category: 'motor',
    image: '/images/correa.png',
    description: 'Kit completo: correa dentada, tensor, polea loca y bomba de agua. Para motores 1.4 / 1.5 SOHC.',
    keywords: ['distribucion', 'distribución', 'correa', 'kit', 'tensor', 'bomba de agua', 'motor'],
    specs: [
      { label: 'Dientes', value: '111' },
      { label: 'Incluye', value: 'Correa, tensor, polea y bomba' },
      { label: 'Intervalo', value: '60.000 km / 4 años' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Previene el corte de la correa de distribución, que en motores de interferencia dobla válvulas y deja el auto detenido.',
    basePrice: 119990,
    originalBrand: 'GM Genuine Parts',
    codes: { oem: '9025090', alts: [['Gates', 'TCKWP335'], ['Dayco', 'KTBWP7780'], ['Contitech', 'CT1167WP1']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'aceite-5w30',
    name: 'Aceite sintético 5W-30 · 4 litros',
    category: 'motor',
    image: '/images/aceite.png',
    description: 'Lubricante 100% sintético de baja viscosidad para motores bencineros modernos, incluidos turbo de inyección directa.',
    keywords: ['aceite', 'lubricante', '5w30', '5w-30', 'sintetico', 'sintético', 'motor', 'cambio de aceite'],
    specs: [
      { label: 'Viscosidad', value: 'SAE 5W-30' },
      { label: 'Base', value: '100% sintético' },
      { label: 'Contenido', value: '4 litros' },
    ],
    universal: true,
    fitments: [],
    solves: 'Protege el motor en el arranque en frío, reduce depósitos y ayuda a bajar el consumo de combustible.',
    insights: {
      certifications: [
        { code: 'API SP', detail: 'Categoría vigente del American Petroleum Institute para motores bencineros' },
        { code: 'ILSAC GF-6A', detail: 'Ahorro de combustible y protección de cadena de distribución' },
        { code: 'ACEA C3', detail: 'Compatibilidad con filtros de partículas y catalizadores' },
      ],
    },
    basePrice: 39990,
    originalBrand: 'Toyota Motor Oil',
    codes: { oem: '08880-83388', alts: [['Mobil 1', 'ESP 5W-30'], ['Castrol', 'EDGE 5W-30 C3'], ['Shell', 'Helix Ultra ECT C3'], ['Liqui Moly', '20774']] },
    storeIds: PARTS_STORES,
  },
  // ───────── Mecánica · Refrigeración
  {
    id: 'radiador',
    name: 'Radiador de agua transmisión mecánica',
    category: 'refrigeracion',
    image: '/images/radiador.png',
    description: 'Radiador de núcleo de aluminio y estanques plásticos, 16 mm. Para transmisión manual.',
    keywords: ['radiador', 'refrigeracion', 'refrigeración', 'temperatura', 'calentamiento'],
    specs: [
      { label: 'Núcleo', value: 'Aluminio 16 mm' },
      { label: 'Transmisión', value: 'Mecánica' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Soluciona el recalentamiento del motor, la pérdida de refrigerante y la aguja de temperatura subiendo en tacos.',
    basePrice: 89990,
    originalBrand: 'Denso (equipo original Toyota)',
    codes: { oem: '16400-21300', alts: [['Koyorad', 'PL011772'], ['Nissens', '646859'], ['Valeo', '735460']] },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  {
    id: 'bomba-agua',
    name: 'Bomba de agua con empaquetadura',
    category: 'refrigeracion',
    image: '/images/bomba-agua.png',
    description: 'Bomba de agua mecánica con rodamiento sellado y empaquetadura incluida.',
    keywords: ['bomba de agua', 'bomba', 'refrigeracion', 'fuga', 'agua'],
    specs: [
      { label: 'Impulsor', value: 'Metálico' },
      { label: 'Incluye', value: 'Empaquetadura' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Detiene las fugas de refrigerante por el sello y el ruido de rodamiento en la parte frontal del motor.',
    basePrice: 42990,
    originalBrand: 'Suzuki Genuine Parts',
    codes: { oem: '17400-69G00', alts: [['Aisin', 'WPS-034'], ['GMB', 'GWS-38A'], ['SKF', 'VKPC 95860']] },
    storeIds: PARTS_STORES.slice(0, 7),
  },
  {
    id: 'refrigerante-oat',
    name: 'Refrigerante orgánico OAT 50/50 · 4 litros',
    category: 'refrigeracion',
    image: '/images/refrigerante.png',
    description: 'Refrigerante listo para usar, de larga duración, con protección anticorrosión hasta -37 °C.',
    keywords: ['refrigerante', 'anticongelante', 'coolant', 'agua radiador', 'refrigeracion'],
    specs: [
      { label: 'Tecnología', value: 'OAT (orgánico)' },
      { label: 'Mezcla', value: '50/50 lista para usar' },
      { label: 'Protección', value: '-37 °C / +129 °C' },
    ],
    universal: true,
    fitments: [],
    solves: 'Evita la corrosión interna del radiador y que el sistema se congele en invierno en zonas cordilleranas y del sur.',
    insights: {
      certifications: [
        { code: 'ASTM D3306', detail: 'Especificación de refrigerantes a base de glicol para autos' },
        { code: 'SAE J1034', detail: 'Refrigerante concentrado a base de etilenglicol' },
        ISO9001Cert(),
      ],
    },
    basePrice: 14990,
    originalBrand: 'Toyota Super Long Life Coolant',
    codes: { oem: '08889-80140', alts: [['Prestone', 'AF2100'], ['Valvoline', 'Zerex G05'], ['Motorcraft', 'VC-7-B']] },
    storeIds: PARTS_STORES,
  },
  // ───────── Mecánica · Filtros
  {
    id: 'kit-filtros',
    name: 'Kit de filtros aceite + aire + polen',
    category: 'filtros',
    image: '/images/filtro-aceite.png',
    description: 'Kit para mantención de 10.000 km: filtro de aceite, filtro de aire de motor y filtro de habitáculo.',
    keywords: ['filtro', 'filtros', 'aceite', 'aire', 'polen', 'mantencion', 'mantención'],
    specs: [
      { label: 'Incluye', value: '3 filtros' },
      { label: 'Intervalo', value: '10.000 km' },
    ],
    universal: false,
    fitments: [...COMPACT_CARS, ...SUV_PICKUP],
    solves: 'Resuelve la mantención completa de 10.000 km en una sola compra: motor protegido y aire limpio en la cabina.',
    basePrice: 27990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '04151-YZZA1', alts: [['Mann-Filter', 'KIT-W68/3'], ['Wix', 'WK-57045'], ['Mahle', 'OX-KIT-416'], ['Bosch', 'F 026 KIT 10K']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'filtro-aceite',
    name: 'Filtro de aceite roscado',
    category: 'filtros',
    image: '/images/filtro-aceite.png',
    description: 'Filtro de aceite con válvula antirretorno de silicona y medio filtrante de celulosa reforzada.',
    keywords: ['filtro', 'filtro de aceite', 'aceite', 'mantencion'],
    specs: [
      { label: 'Rosca', value: '3/4"-16 UNF' },
      { label: 'Válvula', value: 'Antirretorno de silicona' },
    ],
    universal: false,
    fitments: ALL_VEHICLES,
    solves: 'Mantiene el aceite libre de partículas abrasivas que desgastan metales, cojinetes y turbo.',
    basePrice: 7990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '90915-YZZE1', alts: [['Mann-Filter', 'W 68/3'], ['Wix', '51348'], ['Bosch', '0 986 452 058']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'filtro-aire',
    name: 'Filtro de aire de motor',
    category: 'filtros',
    image: '/images/filtro-aire.png',
    description: 'Filtro de aire panel de alta capacidad de retención de polvo, ideal para caminos de tierra.',
    keywords: ['filtro', 'filtro de aire', 'aire', 'motor', 'mantencion'],
    specs: [
      { label: 'Tipo', value: 'Panel' },
      { label: 'Medio', value: 'Celulosa impregnada' },
    ],
    universal: false,
    fitments: ALL_VEHICLES,
    solves: 'Recupera la respuesta del acelerador y evita el exceso de consumo por un filtro saturado.',
    basePrice: 9990,
    originalBrand: 'Hyundai Mobis',
    codes: { oem: '28113-1R100', alts: [['Mann-Filter', 'C 26 017'], ['Wix', 'WA9763'], ['Mahle', 'LX 3229']] },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  // ───────── Mecánica · Encendido
  {
    id: 'bujias-iridium',
    name: 'Bujías de iridio (juego x4)',
    category: 'encendido',
    image: '/images/bujias.png',
    description: 'Juego de 4 bujías con electrodo central de iridio de 0,4 mm, vida útil de hasta 100.000 km.',
    keywords: ['bujias', 'bujías', 'bujia', 'iridio', 'iridium', 'encendido'],
    specs: [
      { label: 'Electrodo', value: 'Iridio 0,4 mm' },
      { label: 'Gap', value: '1,1 mm' },
      { label: 'Vida útil', value: 'Hasta 100.000 km' },
    ],
    universal: false,
    fitments: ALL_VEHICLES,
    solves: 'Elimina tirones, ralentí inestable y arranques difíciles causados por bujías gastadas.',
    basePrice: 39990,
    originalBrand: 'Denso (equipo original Toyota)',
    codes: { oem: '90919-01253', alts: [['NGK', 'ILKAR7B11'], ['Bosch', 'FR7KII332S'], ['Champion', 'RC10WYPB4']] },
    storeIds: PARTS_STORES,
  },
  {
    id: 'bobina-encendido',
    name: 'Bobina de encendido tipo lápiz',
    category: 'encendido',
    image: '/images/bobina.png',
    description: 'Bobina individual tipo lápiz con conector original. Precio por unidad.',
    keywords: ['bobina', 'bobinas', 'encendido', 'chispa', 'falla cilindro'],
    specs: [
      { label: 'Tipo', value: 'Lápiz (coil on plug)' },
      { label: 'Conector', value: '3 pines' },
    ],
    universal: false,
    fitments: ALL_VEHICLES,
    solves: 'Corrige la falla de cilindro (check engine P0301–P0304) y la pérdida de potencia al acelerar.',
    basePrice: 29990,
    originalBrand: 'Hyundai Mobis',
    codes: { oem: '27301-2B010', alts: [['Delphi', 'GN10443'], ['Bosch', '0 986 221 045'], ['NGK', 'U5055']] },
    storeIds: PARTS_STORES.slice(0, 8),
  },
  {
    id: 'bateria-60ah',
    name: 'Batería 12V 60Ah libre mantención',
    category: 'encendido',
    image: '/images/bateria.png',
    description: 'Batería sellada 12V 60Ah, 540 CCA. Instalación gratuita en tienda con entrega de batería usada.',
    keywords: ['bateria', 'batería', 'acumulador', '12v'],
    specs: [
      { label: 'Capacidad', value: '60 Ah' },
      { label: 'Arranque en frío', value: '540 CCA' },
      { label: 'Polaridad', value: 'Positivo derecho' },
    ],
    universal: true,
    fitments: [],
    solves: 'Asegura el arranque cuando el auto “no parte”, sobre todo en mañanas frías o tras días sin uso.',
    insights: {
      certifications: [
        { code: 'SAE J537', detail: 'Ensayo de baterías de arranque (CCA y capacidad de reserva)' },
        { code: 'EN 50342-1', detail: 'Norma europea de baterías de plomo-ácido de arranque' },
        ISO9001Cert(),
      ],
    },
    basePrice: 79990,
    originalBrand: 'Bosch',
    codes: { oem: '0 092 S4E 050', alts: [['Varta', '560 409 054'], ['Hankook', 'MF56077'], ['Exide', 'EB602'], ['Rocket', 'SMF 56077']] },
    storeIds: PARTS_STORES,
  },

  // ───────── Carrocería e iluminación
  {
    id: 'parachoques-delantero-yaris',
    name: 'Parachoques delantero Toyota Yaris',
    category: 'parachoques',
    image: '/images/parachoques.png',
    description: 'Cubierta de parachoques delantero en polipropileno con imprimación gris, lista para pintar. Sin perforaciones para sensores.',
    keywords: ['parachoques', 'bumper', 'tapabarros', 'delantero', 'yaris', 'carroceria', 'choque'],
    specs: [
      { label: 'Material', value: 'Polipropileno (PP)' },
      { label: 'Posición', value: 'Delantero' },
      { label: 'Sensores', value: 'Sin perforación' },
    ],
    universal: false,
    fitments: [f('Toyota', 'Yaris', 2018, 2023)],
    condition: 'Listo para pintar',
    solves: 'Reemplaza un parachoques trizado o con anclajes cortados después de un choque menor, recuperando la línea original del frontal.',
    basePrice: 89990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '52119-0D912', alts: [['TYG', 'TY04-001-BC'], ['FPI', 'TYB-198A'], ['Gecko', 'GK-YAR18-FB']] },
    storeIds: BODY_STORES,
  },
  {
    id: 'parachoques-trasero-accent',
    name: 'Parachoques trasero Hyundai Accent',
    category: 'parachoques',
    image: '/images/parachoques.png',
    description: 'Parachoques trasero con imprimación, incluye rejillas de reflectante. Versión sedán.',
    keywords: ['parachoques', 'bumper', 'trasero', 'accent', 'carroceria'],
    specs: [
      { label: 'Material', value: 'Polipropileno (PP)' },
      { label: 'Posición', value: 'Trasero' },
      { label: 'Versión', value: 'Sedán' },
    ],
    universal: false,
    fitments: [f('Hyundai', 'Accent', 2018, 2024)],
    condition: 'Listo para pintar',
    solves: 'Repara el daño típico por “topón” en estacionamientos y recupera los soportes de reflectantes.',
    basePrice: 79990,
    originalBrand: 'Hyundai Mobis',
    codes: { oem: '86611-J0000', alts: [['TYG', 'HY04-034-BC'], ['FPI', 'HDB-274B']] },
    storeIds: BODY_STORES.slice(0, 7),
  },
  {
    id: 'foco-delantero-rio',
    name: 'Foco delantero Kia Rio halógeno con DRL',
    category: 'focos',
    image: '/images/foco.png',
    description: 'Óptica delantera completa con luz diurna LED, motor de regulación de altura y ampolletas incluidas.',
    keywords: ['foco', 'focos', 'faro', 'farol', 'optica', 'óptica', 'delantero', 'rio', 'iluminacion'],
    specs: [
      { label: 'Tecnología', value: 'Halógeno + DRL LED' },
      { label: 'Regulación', value: 'Motor eléctrico incluido' },
    ],
    universal: false,
    fitments: [f('Kia', 'Rio', 2017, 2022)],
    condition: 'Nuevo · con ampolletas',
    solves: 'Recupera la iluminación nocturna correcta y evita el rechazo en la revisión técnica por lente roto u opaco.',
    basePrice: 129990,
    originalBrand: 'Kia Genuine Parts',
    codes: { oem: '92101-H8000', alts: [['Depo', '223-1167'], ['TYC', '20-A001-01']] },
    sides: {
      Izquierdo: { oem: '92101-H8000', alts: [['Depo', '223-1167L-AS'], ['TYC', '20-A001-01']] },
      Derecho: { oem: '92102-H8000', alts: [['Depo', '223-1167R-AS'], ['TYC', '20-A002-01']] },
    },
    storeIds: BODY_STORES,
  },
  {
    id: 'foco-trasero-hilux',
    name: 'Foco trasero Toyota Hilux LED',
    category: 'focos',
    image: '/images/foco.png',
    description: 'Farol trasero con freno y posición LED, intermitente y retroceso. Incluye arnés.',
    keywords: ['foco', 'farol', 'trasero', 'stop', 'hilux', 'iluminacion', 'led'],
    specs: [
      { label: 'Tecnología', value: 'LED' },
      { label: 'Incluye', value: 'Arnés y sockets' },
    ],
    universal: false,
    fitments: [f('Toyota', 'Hilux', 2016, 2023)],
    condition: 'Nuevo',
    solves: 'Restablece luz de freno e intermitente visibles para el tráfico de atrás, clave para no recibir partes.',
    basePrice: 94990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '81550-0K270', alts: [['Depo', '312-19A8'], ['TYC', '11-6815-00']] },
    sides: {
      Izquierdo: { oem: '81560-0K270', alts: [['Depo', '312-19A8L-AE'], ['TYC', '11-6816-00']] },
      Derecho: { oem: '81550-0K270', alts: [['Depo', '312-19A8R-AE'], ['TYC', '11-6815-00']] },
    },
    storeIds: BODY_STORES.slice(0, 7),
  },
  {
    id: 'espejo-lateral-sail',
    name: 'Espejo lateral eléctrico con intermitente Chevrolet Sail',
    category: 'espejos',
    image: '/images/espejo.png',
    description: 'Espejo retrovisor exterior con regulación eléctrica, intermitente LED integrado y conector de 7 pines.',
    keywords: ['espejo', 'espejos', 'retrovisor', 'lateral', 'sail', 'carroceria'],
    specs: [
      { label: 'Regulación', value: 'Eléctrica' },
      { label: 'Intermitente', value: 'LED integrado' },
      { label: 'Conector', value: '7 pines' },
    ],
    universal: false,
    fitments: [f('Chevrolet', 'Sail', 2015, 2023)],
    condition: 'Carcasa lista para pintar',
    solves: 'Recupera la visión trasera tras un espejo quebrado o arrancado, requisito para la revisión técnica.',
    basePrice: 69990,
    originalBrand: 'GM Genuine Parts',
    codes: { oem: '9014525', alts: [['Depo', '235-0523'], ['Kassel', 'KS-SAIL-ME']] },
    sides: {
      Izquierdo: { oem: '9014525', alts: [['Depo', '235-0523L-EH'], ['Kassel', 'KS-SAIL-ME-L']] },
      Derecho: { oem: '9014526', alts: [['Depo', '235-0523R-EH'], ['Kassel', 'KS-SAIL-ME-R']] },
    },
    storeIds: BODY_STORES,
  },
  {
    id: 'capo-swift',
    name: 'Capó Suzuki Swift',
    category: 'capo',
    image: '/images/carroceria.png',
    description: 'Capó de acero con imprimación e-coat anticorrosión. Incluye refuerzo interior.',
    keywords: ['capo', 'capó', 'tapa motor', 'swift', 'carroceria', 'hood'],
    specs: [
      { label: 'Material', value: 'Acero' },
      { label: 'Protección', value: 'E-coat anticorrosión' },
    ],
    universal: false,
    fitments: [f('Suzuki', 'Swift', 2017, 2023)],
    condition: 'Listo para pintar',
    solves: 'Reemplaza un capó doblado tras un choque frontal, recuperando el cierre seguro y el sello de agua.',
    basePrice: 159990,
    originalBrand: 'Suzuki Genuine Parts',
    codes: { oem: '57300-52R00', alts: [['TYG', 'SZ01-061-0'], ['Gecko', 'GK-SWF17-HD']] },
    storeIds: BODY_STORES.slice(0, 7),
  },
  {
    id: 'guardafango-hilux',
    name: 'Guardafango delantero Toyota Hilux',
    category: 'guardafangos',
    image: '/images/carroceria.png',
    description: 'Guardafango delantero de acero con perforación para repetidor lateral.',
    keywords: ['guardafango', 'guardafangos', 'tapabarro', 'fender', 'hilux', 'carroceria'],
    specs: [
      { label: 'Material', value: 'Acero' },
      { label: 'Repetidor', value: 'Con perforación' },
    ],
    universal: false,
    fitments: [f('Toyota', 'Hilux', 2016, 2023)],
    condition: 'Listo para pintar',
    solves: 'Repara el daño por roce o impacto lateral delantero sin tener que desabollar y rellenar.',
    basePrice: 79990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '53811-0K140', alts: [['TYG', 'TY10-209'], ['FPI', 'TYF-127']] },
    sides: {
      Izquierdo: { oem: '53812-0K140', alts: [['TYG', 'TY10-209-L'], ['FPI', 'TYF-127L']] },
      Derecho: { oem: '53811-0K140', alts: [['TYG', 'TY10-209-R'], ['FPI', 'TYF-127R']] },
    },
    storeIds: BODY_STORES,
  },
  {
    id: 'rejilla-kicks',
    name: 'Rejilla parrilla frontal Nissan Kicks',
    category: 'rejillas',
    image: '/images/rejilla.png',
    description: 'Parrilla frontal tipo V-Motion en plástico ABS negro texturado, con soporte de emblema.',
    keywords: ['rejilla', 'parrilla', 'grilla', 'frontal', 'kicks', 'carroceria'],
    specs: [
      { label: 'Material', value: 'ABS' },
      { label: 'Acabado', value: 'Negro texturado' },
    ],
    universal: false,
    fitments: [f('Nissan', 'Kicks', 2017, 2021)],
    condition: 'Negro texturado · no requiere pintura',
    solves: 'Reemplaza la parrilla quebrada por piedras o choques leves y protege el radiador de impactos.',
    basePrice: 49990,
    originalBrand: 'Nissan Genuine Parts',
    codes: { oem: '62310-5RB0A', alts: [['TYG', 'NS07-020'], ['FPI', 'NSG-415']] },
    storeIds: BODY_STORES.slice(0, 7),
  },
  {
    id: 'manilla-yaris',
    name: 'Manilla exterior puerta delantera Toyota Yaris',
    category: 'manillas',
    image: '/images/manilla.png',
    description: 'Manilla exterior de puerta delantera con orificio para cilindro de llave.',
    keywords: ['manilla', 'manillas', 'tirador', 'puerta', 'yaris', 'carroceria'],
    specs: [
      { label: 'Posición', value: 'Puerta delantera' },
      { label: 'Cilindro', value: 'Con orificio' },
    ],
    universal: false,
    fitments: [f('Toyota', 'Yaris', 2014, 2023)],
    condition: 'Lista para pintar',
    solves: 'Soluciona la manilla quebrada que impide abrir la puerta desde afuera.',
    basePrice: 14990,
    originalBrand: 'Toyota Genuine Parts',
    codes: { oem: '69211-0D150', alts: [['Dorman', '81238'], ['Gecko', 'GK-YAR-DH']] },
    sides: {
      Izquierdo: { oem: '69220-0D150', alts: [['Dorman', '81239'], ['Gecko', 'GK-YAR-DH-L']] },
      Derecho: { oem: '69210-0D150', alts: [['Dorman', '81238'], ['Gecko', 'GK-YAR-DH-R']] },
    },
    storeIds: BODY_STORES,
  },

  // ───────── Neumáticos
  {
    id: 'neumatico-185-65-r15',
    name: 'Neumático 185/65 R15 88H',
    category: 'neumaticos',
    image: '/images/neumatico.png',
    description: 'Neumático radial de turismo para uso urbano y carretera, con compuesto de sílice para mejor agarre en mojado.',
    keywords: ['neumatico', 'neumático', 'neumaticos', 'rueda', 'llanta', '185/65', 'r15', 'goma'],
    specs: [
      { label: 'Medida', value: '185/65 R15' },
      { label: 'Índice', value: '88H (560 kg · 210 km/h)' },
      { label: 'Uso', value: 'Ciudad / carretera' },
    ],
    universal: false,
    fitments: COMPACT_CARS,
    solves: 'Recupera adherencia y frenado cuando el dibujo está bajo 1,6 mm (mínimo legal en Chile) o el neumático tiene grietas.',
    basePrice: 64990,
    originalBrand: 'Bridgestone Ecopia EP150',
    codes: { oem: 'BS-EP150-1856515', alts: [['Michelin Energy XM2+', 'MI-XM2-1856515'], ['Hankook Kinergy Eco2', 'K435-1856515'], ['Pirelli Cinturato P1', 'PI-P1-1856515']] },
    storeIds: TIRE_STORES,
  },
  {
    id: 'neumatico-205-55-r16',
    name: 'Neumático 205/55 R16 91V',
    category: 'neumaticos',
    image: '/images/neumatico.png',
    description: 'Neumático de alto desempeño para sedanes, bajo nivel de ruido y excelente estabilidad.',
    keywords: ['neumatico', 'neumático', 'neumaticos', '205/55', 'r16', 'sedan'],
    specs: [
      { label: 'Medida', value: '205/55 R16' },
      { label: 'Índice', value: '91V (615 kg · 240 km/h)' },
    ],
    universal: false,
    fitments: SEDANS,
    solves: 'Reduce el ruido de rodadura y mejora la precisión de dirección en autopistas.',
    basePrice: 79990,
    originalBrand: 'Michelin Primacy 4',
    codes: { oem: 'MI-PR4-2055516', alts: [['Continental PremiumContact 6', 'CO-PC6-2055516'], ['Goodyear EfficientGrip', 'GY-EG-2055516'], ['Kumho Ecsta HS52', 'KU-HS52-2055516']] },
    storeIds: TIRE_STORES,
  },
  {
    id: 'neumatico-225-65-r17',
    name: 'Neumático SUV 225/65 R17 102H',
    category: 'neumaticos',
    image: '/images/neumatico.png',
    description: 'Neumático para SUV con estructura reforzada, ideal para ciudad y escapadas por caminos ripiados.',
    keywords: ['neumatico', 'neumático', 'suv', '225/65', 'r17', 'neumaticos'],
    specs: [
      { label: 'Medida', value: '225/65 R17' },
      { label: 'Índice', value: '102H (850 kg · 210 km/h)' },
      { label: 'Uso', value: 'H/T ciudad y ruta' },
    ],
    universal: false,
    fitments: SUV_PICKUP.filter((x) => x.model !== 'Hilux' && x.model !== 'Navara'),
    solves: 'Entrega estabilidad con el auto cargado y resiste mejor los cortes laterales en caminos de ripio.',
    basePrice: 119990,
    originalBrand: 'Bridgestone Dueler H/P',
    codes: { oem: 'BS-DHP-2256517', alts: [['Michelin Primacy SUV', 'MI-PSUV-2256517'], ['Yokohama Geolandar G055', 'YO-G055-2256517'], ['Hankook Dynapro HP2', 'RA33-2256517']] },
    storeIds: TIRE_STORES,
  },
  {
    id: 'neumatico-265-65-r17-at',
    name: 'Neumático todo terreno 265/65 R17 A/T',
    category: 'neumaticos',
    image: '/images/neumatico.png',
    description: 'Neumático All Terrain para camionetas, con hombros reforzados y dibujo autolimpiante.',
    keywords: ['neumatico', 'neumático', 'todo terreno', 'at', 'a/t', '265/65', 'r17', 'camioneta', '4x4'],
    specs: [
      { label: 'Medida', value: '265/65 R17' },
      { label: 'Índice', value: '112T (1.120 kg · 190 km/h)' },
      { label: 'Uso', value: 'A/T mixto' },
    ],
    universal: false,
    fitments: PICKUPS,
    solves: 'Da tracción en barro, ripio y nieve sin sacrificar comodidad en carretera para la camioneta de trabajo.',
    basePrice: 169990,
    originalBrand: 'Bridgestone Dueler A/T 001',
    codes: { oem: 'BS-DAT001-2656517', alts: [['BFGoodrich All-Terrain T/A KO2', 'BF-KO2-2656517'], ['Yokohama Geolandar A/T G015', 'YO-G015-2656517'], ['General Grabber AT3', 'GE-AT3-2656517']] },
    storeIds: TIRE_STORES,
  },

  // ───────── Accesorios y audio
  {
    id: 'radio-android-9',
    name: 'Radio Android 9" 2GB/32GB CarPlay inalámbrico',
    category: 'radios',
    image: '/images/radio-android.png',
    description: 'Radio multimedia Android 13 con pantalla IPS de 9", Apple CarPlay y Android Auto inalámbricos, GPS, Bluetooth y entrada de cámara de retroceso. Requiere marco según modelo.',
    keywords: ['radio', 'android', 'carplay', 'pantalla', 'multimedia', 'estereo', 'estéreo'],
    specs: [
      { label: 'Pantalla', value: '9" IPS táctil' },
      { label: 'Memoria', value: '2 GB RAM / 32 GB' },
      { label: 'Conectividad', value: 'CarPlay, Android Auto, BT 5.0, Wi‑Fi' },
    ],
    universal: true,
    fitments: [],
    solves: 'Moderniza un tablero con radio básica: navegación, música y llamadas en pantalla, sin manipular el celular.',
    basePrice: 89990,
    originalBrand: 'Pioneer',
    codes: { oem: 'DMH-WT3800NEX', alts: [['Hikity', 'HK-9A13-232'], ['Eonon', 'Q09S'], ['Genérico', 'AND-9-232']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'radio-android-10',
    name: 'Radio Android 10" 4GB/64GB Octa Core',
    category: 'radios',
    image: '/images/radio-android.png',
    description: 'Pantalla QLED de 10", procesador de 8 núcleos, DSP integrado de 48 bandas y salida RCA para amplificador.',
    keywords: ['radio', 'android', 'carplay', 'pantalla', '10', 'octa', 'multimedia'],
    specs: [
      { label: 'Pantalla', value: '10" QLED' },
      { label: 'Memoria', value: '4 GB RAM / 64 GB' },
      { label: 'Audio', value: 'DSP 48 bandas, 4 RCA' },
    ],
    universal: true,
    fitments: [],
    solves: 'Pantalla grande y fluida con ecualizador profesional para quienes planean un sistema de audio completo.',
    basePrice: 149990,
    originalBrand: 'Sony',
    codes: { oem: 'XAV-AX6000', alts: [['Teyes', 'CC3-4-64'], ['Joying', 'JY-UQ10-464'], ['Genérico', 'AND-10-464']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'radio-1din-bt',
    name: 'Radio 1 DIN Bluetooth USB',
    category: 'radios',
    image: '/images/radio-android.png',
    description: 'Radio clásica 1 DIN con Bluetooth manos libres, USB, AUX y control desde app.',
    keywords: ['radio', '1 din', 'bluetooth', 'usb', 'estereo'],
    specs: [
      { label: 'Formato', value: '1 DIN' },
      { label: 'Potencia', value: '4 x 50 W' },
    ],
    universal: true,
    fitments: [],
    solves: 'Agrega Bluetooth y manos libres a autos antiguos o de trabajo con el menor presupuesto.',
    basePrice: 39990,
    originalBrand: 'JVC',
    codes: { oem: 'KD-X380BTS', alts: [['Kenwood', 'KMM-BT232U'], ['Genérico', 'BT-1DIN-50']] },
    storeIds: AUDIO_STORES.slice(0, 5),
  },
  {
    id: 'parlantes-coaxiales-65',
    name: 'Parlantes coaxiales 6.5" 300W (par)',
    category: 'parlantes',
    image: '/images/parlantes.png',
    description: 'Par de parlantes coaxiales de 2 vías para puertas. Tweeter de seda y cono de polipropileno.',
    keywords: ['parlantes', 'parlante', 'coaxial', '6.5', 'puertas', 'bocinas'],
    specs: [
      { label: 'Tamaño', value: '6.5" (16 cm)' },
      { label: 'Potencia máx.', value: '300 W' },
      { label: 'Vías', value: '2' },
    ],
    universal: true,
    fitments: [],
    solves: 'Reemplaza parlantes de fábrica de papel que suenan rotos o apagados a volumen alto.',
    basePrice: 34990,
    originalBrand: 'JBL',
    codes: { oem: 'CLUB-6520', alts: [['Pioneer', 'TS-A1680F'], ['Kenwood', 'KFC-1666S'], ['Hertz', 'DCX 165.3']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'parlantes-6x9',
    name: 'Parlantes 6x9" 3 vías 500W (par)',
    category: 'parlantes',
    image: '/images/parlantes.png',
    description: 'Parlantes ovalados 6x9 de 3 vías para bandeja trasera, con gran respuesta en bajos.',
    keywords: ['parlantes', '6x9', 'bandeja', 'ovalados'],
    specs: [
      { label: 'Tamaño', value: '6x9"' },
      { label: 'Potencia máx.', value: '500 W' },
    ],
    universal: true,
    fitments: [],
    solves: 'Suma bajos y cuerpo al sonido sin instalar subwoofer, aprovechando la bandeja trasera.',
    basePrice: 54990,
    originalBrand: 'Pioneer',
    codes: { oem: 'TS-A6970F', alts: [['JBL', 'CLUB-9632'], ['Kicker', '44KSC6934'], ['Genérico', 'SP-69-500']] },
    storeIds: AUDIO_STORES.slice(0, 6),
  },
  {
    id: 'subwoofer-12',
    name: 'Subwoofer 12" con cajón sellado 1000W',
    category: 'parlantes',
    image: '/images/subwoofer.png',
    description: 'Subwoofer de 12" montado en cajón de MDF sellado, alfombrado. Ideal para maletero.',
    keywords: ['subwoofer', 'woofer', 'bajo', 'cajon', 'cajón', '12'],
    specs: [
      { label: 'Diámetro', value: '12"' },
      { label: 'Potencia máx.', value: '1000 W' },
      { label: 'Impedancia', value: '4 Ω' },
    ],
    universal: true,
    fitments: [],
    solves: 'Entrega los bajos profundos que los parlantes de puerta no pueden reproducir.',
    basePrice: 119990,
    originalBrand: 'Rockford Fosgate',
    codes: { oem: 'P1-1X12', alts: [['Kicker', '43CWCS124'], ['Pioneer', 'TS-WX300TA'], ['Hertz', 'DBX 300.3']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'amplificador-4ch',
    name: 'Amplificador 4 canales 1200W clase AB',
    category: 'audio',
    image: '/images/amplificador.png',
    description: 'Amplificador puenteable de 4 canales con filtros HPF/LPF y bass boost.',
    keywords: ['amplificador', 'amplificadores', 'potencia', 'ampli', '4 canales'],
    specs: [
      { label: 'Canales', value: '4 (puenteable)' },
      { label: 'Potencia máx.', value: '1200 W' },
      { label: 'Clase', value: 'AB' },
    ],
    universal: true,
    fitments: [],
    solves: 'Da potencia limpia a parlantes y subwoofer para subir volumen sin distorsión.',
    basePrice: 129990,
    originalBrand: 'Rockford Fosgate',
    codes: { oem: 'R2-500X4', alts: [['Pioneer', 'GM-A6704'], ['Hertz', 'DPower 4'], ['Soundstream', 'AR4.1200']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'kit-cables-ampli',
    name: 'Kit de cables 8 AWG para amplificador',
    category: 'audio',
    image: '/images/amplificador.png',
    description: 'Kit completo: cable de poder, tierra, RCA, remoto, portafusible y terminales.',
    keywords: ['cables', 'kit', 'instalacion', 'instalación', 'awg', 'rca', 'amplificador'],
    specs: [
      { label: 'Calibre', value: '8 AWG' },
      { label: 'Fusible', value: '60 A' },
    ],
    universal: true,
    fitments: [],
    solves: 'Instala el amplificador de forma segura, evitando recalentamiento de cables y cortocircuitos.',
    basePrice: 24990,
    originalBrand: 'Stinger',
    codes: { oem: 'SK4281', alts: [['Genérico', 'AMP-KIT-8'], ['Soundstream', 'AK8']] },
    storeIds: AUDIO_STORES.slice(0, 5),
  },
  {
    id: 'tweeters-domo',
    name: 'Tweeters de domo de seda (par)',
    category: 'audio',
    image: '/images/parlantes.png',
    description: 'Tweeters con crossover incluido para mejorar agudos y claridad de voces.',
    keywords: ['tweeter', 'tweeters', 'agudos', 'domo'],
    specs: [
      { label: 'Domo', value: 'Seda 25 mm' },
      { label: 'Crossover', value: 'Incluido' },
    ],
    universal: true,
    fitments: [],
    solves: 'Aporta agudos nítidos y voces claras, elevando la imagen sonora al nivel de los ojos.',
    basePrice: 29990,
    originalBrand: 'Hertz',
    codes: { oem: 'DT 24.3', alts: [['Pioneer', 'TS-T110'], ['JBL', 'CLUB-750T']] },
    storeIds: AUDIO_STORES.slice(0, 5),
  },
  {
    id: 'led-h4',
    name: 'Ampolletas LED H4 alta/baja 20.000 lm',
    category: 'luces',
    image: '/images/ampolletas-led.png',
    description: 'Kit de 2 ampolletas LED H4 con ventilador, 6500K luz blanca. Plug & play con Canbus.',
    keywords: ['led', 'h4', 'ampolletas', 'focos', 'luces', 'luz', 'faroles'],
    specs: [
      { label: 'Socket', value: 'H4 (alta/baja)' },
      { label: 'Lúmenes', value: '20.000 lm (par)' },
      { label: 'Temperatura', value: '6500K' },
    ],
    universal: true,
    fitments: [],
    solves: 'Mejora la visibilidad nocturna de focos halógenos amarillentos, con menor consumo eléctrico.',
    basePrice: 29990,
    originalBrand: 'Philips Ultinon',
    codes: { oem: '11342UPSX2', alts: [['Osram', '9726CW'], ['Genérico', 'LED-H4-20K'], ['Novsight', 'N11-H4']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'led-h7',
    name: 'Ampolletas LED H7 Canbus (par)',
    category: 'luces',
    image: '/images/ampolletas-led.png',
    description: 'Ampolletas LED H7 sin error de tablero, chip CSP de alta eficiencia.',
    keywords: ['led', 'h7', 'ampolletas', 'focos', 'luces', 'canbus'],
    specs: [
      { label: 'Socket', value: 'H7' },
      { label: 'Lúmenes', value: '16.000 lm (par)' },
    ],
    universal: true,
    fitments: [],
    solves: 'Reemplaza halógenos H7 sin generar el error de “ampolleta quemada” en el tablero.',
    basePrice: 26990,
    originalBrand: 'Osram',
    codes: { oem: '67210CW', alts: [['Philips', '11972UE2X2'], ['Genérico', 'LED-H7-CB']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'neon-underglow',
    name: 'Kit neón underglow RGB con app',
    category: 'luces',
    image: '/images/neon-underglow.png',
    description: 'Kit de 4 tiras neón flexibles RGB para bajo chasis, control por app y modo música.',
    keywords: ['neon', 'neón', 'underglow', 'rgb', 'tiras', 'chasis', 'luces'],
    specs: [
      { label: 'Tiras', value: '2 x 120 cm + 2 x 90 cm' },
      { label: 'Control', value: 'App Bluetooth + control remoto' },
      { label: 'Resistencia', value: 'IP68' },
    ],
    universal: true,
    fitments: [],
    solves: 'Personaliza tu auto para juntas, eventos y exhibiciones con efectos sincronizados a la música.',
    basePrice: 44990,
    originalBrand: 'OPT7',
    codes: { oem: 'AURA-PRO-4', alts: [['Genérico', 'UG-RGB-4P'], ['Xprite', 'UG-VC-4']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'led-interior',
    name: 'Tira LED ambiental interior RGB',
    category: 'luces',
    image: '/images/neon-underglow.png',
    description: 'Luz ambiental para piso y tablero con conexión USB/encendedor y 16 millones de colores.',
    keywords: ['led', 'interior', 'ambiental', 'rgb', 'tira', 'luces'],
    specs: [
      { label: 'Largo', value: '4 x 22 cm' },
      { label: 'Alimentación', value: 'USB / 12V' },
    ],
    universal: true,
    fitments: [],
    solves: 'Da ambiente a la cabina de noche y ayuda a encontrar objetos sin encender la luz de techo.',
    basePrice: 14990,
    originalBrand: 'Govee',
    codes: { oem: 'H6188', alts: [['Genérico', 'INT-RGB-4']] },
    storeIds: LIGHT_STORES.slice(0, 5),
  },
  {
    id: 'cinta-led-rigida',
    name: 'Cinta LED rígida 60 cm blanca 12V',
    category: 'luces',
    image: '/images/neon-underglow.png',
    description: 'Barra rígida LED de alta luminosidad para uso en carga, patente o interior de bodega.',
    keywords: ['cinta', 'led', 'rigida', 'barra', 'blanca', '12v', 'luces', 'carga'],
    specs: [
      { label: 'Largo', value: '60 cm' },
      { label: 'LEDs', value: '36 SMD 5730' },
      { label: 'Voltaje', value: '12V' },
    ],
    universal: true,
    fitments: [],
    solves: 'Ilumina la bolsa de carga o la patente de forma fija y potente sin consumo excesivo.',
    basePrice: 9990,
    originalBrand: 'Philips',
    codes: { oem: '12833REVB2', alts: [['Genérico', 'LED-BAR-60']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'tira-led-neon-exterior',
    name: 'Tira LED neón flexible exterior 1m IP68',
    category: 'luces',
    image: '/images/neon-underglow.png',
    description: 'Tira neón LED flexible siliconada para contornos de carrocería, resistente al agua.',
    keywords: ['tira', 'neon', 'neón', 'led', 'flexible', 'exterior', 'silicona', 'ip68', 'contorno'],
    specs: [
      { label: 'Largo', value: '1 metro' },
      { label: 'Resistencia', value: 'IP68' },
      { label: 'Colores', value: 'RGB con control' },
    ],
    universal: true,
    fitments: [],
    solves: 'Perfila la carrocería con luz continua sin puntos visibles, resistente a lavado y lluvia.',
    basePrice: 15990,
    originalBrand: 'OPT7',
    codes: { oem: 'AURA-STRIP-1M', alts: [['Genérico', 'NEON-STRIP-1M']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'foco-trabajo-led',
    name: 'Barra de trabajo LED 72W para parrilla',
    category: 'luces',
    image: '/images/ampolletas-led.png',
    description: 'Barra LED de trabajo de 72W para parrilla o techo de camioneta, ideal para ruta y campo.',
    keywords: ['barra', 'led', 'trabajo', 'parrilla', 'camioneta', '4x4', '72w', 'auxiliar'],
    specs: [
      { label: 'Potencia', value: '72 W' },
      { label: 'Lúmenes', value: '7.200 lm' },
      { label: 'Largo', value: '50 cm' },
    ],
    universal: true,
    fitments: [],
    solves: 'Amplía la visibilidad nocturna en ruta rural o trabajo nocturno con luz de alcance amplio.',
    basePrice: 54990,
    originalBrand: 'Rigid Industries',
    codes: { oem: 'E-SERIES-50', alts: [['Genérico', 'BAR-72-50CM']] },
    storeIds: LIGHT_STORES,
  },
  {
    id: 'subwoofer-10',
    name: 'Subwoofer 10" slim 600W bajo asiento',
    category: 'parlantes',
    image: '/images/subwoofer.png',
    description: 'Subwoofer plano de 10" para instalar bajo asiento o en maletero compacto, 600W.',
    keywords: ['subwoofer', 'slim', 'bajo asiento', '10', 'compacto', 'bajo'],
    specs: [
      { label: 'Diámetro', value: '10"' },
      { label: 'Potencia máx.', value: '600 W' },
      { label: 'Altura', value: '8 cm (slim)' },
    ],
    universal: true,
    fitments: [],
    solves: 'Agrega bajos potentes sin sacrificar el maletero, ideal para hatchbacks y sedanes.',
    basePrice: 94990,
    originalBrand: 'Pioneer',
    codes: { oem: 'TS-WX1010A', alts: [['JBL', 'BassPro SL2'], ['Genérico', 'SUB-SLIM-10']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'amplificador-mono',
    name: 'Amplificador mono clase D 1500W',
    category: 'audio',
    image: '/images/amplificador.png',
    description: 'Monoblock clase D de alta eficiencia para subwoofer, con filtro subsonic y bass boost.',
    keywords: ['amplificador', 'mono', 'clase d', '1500w', 'subwoofer', 'monoblock'],
    specs: [
      { label: 'Canales', value: '1 (mono)' },
      { label: 'Potencia máx.', value: '1500 W' },
      { label: 'Clase', value: 'D' },
    ],
    universal: true,
    fitments: [],
    solves: 'Alimenta un subwoofer con potencia real y estabilidad a 2 Ω sin recalentamiento.',
    basePrice: 109990,
    originalBrand: 'Rockford Fosgate',
    codes: { oem: 'R2-1200X1', alts: [['Kicker', '43CXA8001'], ['Genérico', 'AMP-MONO-1500']] },
    storeIds: AUDIO_STORES,
  },
  {
    id: 'kit-cables-4awg',
    name: 'Kit de cables 4 AWG con portafusible',
    category: 'audio',
    image: '/images/amplificador.png',
    description: 'Kit OFC de 4 AWG para amplificadores de hasta 1000W: poder, tierra, RCA y remoto.',
    keywords: ['kit', 'cables', '4 awg', 'ofc', 'rca', 'amplificador', 'potencia'],
    specs: [
      { label: 'Calibre', value: '4 AWG OFC' },
      { label: 'Fusible', value: '120 A' },
    ],
    universal: true,
    fitments: [],
    solves: 'Permite instalar amplificadores de alta potencia con seguridad y mínima caída de voltaje.',
    basePrice: 39990,
    originalBrand: 'Stinger',
    codes: { oem: 'SK4481', alts: [['Genérico', 'AMP-KIT-4']] },
    storeIds: AUDIO_STORES.slice(0, 6),
  },
  {
    id: 'kit-ceramico',
    name: 'Kit recubrimiento cerámico 9H 50 ml',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Recubrimiento cerámico profesional con hasta 3 años de protección. Incluye aplicador y microfibras.',
    keywords: ['ceramico', 'cerámico', 'detailing', 'coating', 'proteccion', 'pintura'],
    specs: [
      { label: 'Dureza', value: '9H' },
      { label: 'Duración', value: 'Hasta 3 años' },
      { label: 'Contenido', value: '50 ml + aplicador' },
    ],
    universal: true,
    fitments: [],
    solves: 'Protege la pintura del sol intenso, la lluvia ácida y los rayones finos del lavado.',
    basePrice: 49990,
    originalBrand: 'Gyeon',
    codes: { oem: 'Q2 Pure EVO 50ml', alts: [['Adam’s', 'UV-CER-60'], ['Genérico', 'CER-9H-50'], ['Meguiar’s', 'G230512']] },
    storeIds: DETAIL_STORES,
  },
  {
    id: 'shampoo-ph',
    name: 'Shampoo pH neutro 1L + 3 microfibras',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Shampoo concentrado pH neutro seguro para ceras y cerámicos, con pack de microfibras 400 GSM.',
    keywords: ['shampoo', 'lavado', 'detailing', 'microfibra', 'microfibras'],
    specs: [
      { label: 'Contenido', value: '1 litro' },
      { label: 'Microfibras', value: '3 x 400 GSM' },
    ],
    universal: true,
    fitments: [],
    solves: 'Lava sin quitar la cera o el cerámico y sin dejar marcas de agua.',
    basePrice: 16990,
    originalBrand: 'Meguiar’s',
    codes: { oem: 'G7164', alts: [['Chemical Guys', 'CWS_110'], ['Genérico', 'SH-PH-1L']] },
    storeIds: DETAIL_STORES,
  },
  {
    id: 'pulidora-orbital',
    name: 'Pulidora roto-orbital 900W',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Pulidora de doble acción con 6 velocidades y plato de 125 mm, ideal para corrección de pintura.',
    keywords: ['pulidora', 'pulir', 'detailing', 'orbital', 'pulido'],
    specs: [
      { label: 'Potencia', value: '900 W' },
      { label: 'Plato', value: '125 mm' },
    ],
    universal: true,
    fitments: [],
    solves: 'Corrige rayas, marcas de lavado y pintura opaca en casa, sin riesgo de quemar el barniz.',
    insights: {
      certifications: [
        { code: 'IEC 62841', detail: 'Seguridad de herramientas eléctricas portátiles' },
        { code: 'CE', detail: 'Conformidad europea de seguridad eléctrica' },
        { code: 'RoHS', detail: 'Restricción de sustancias peligrosas (2011/65/UE)' },
      ],
    },
    basePrice: 89990,
    originalBrand: 'Rupes',
    codes: { oem: 'LHR15 MARK III', alts: [['Maxshine', 'M15 PRO II'], ['Genérico', 'DA-900-125']] },
    storeIds: DETAIL_STORES.slice(0, 4),
  },
  {
    id: 'cera-pasta',
    name: 'Cera de pasta premium con carnauba',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Cera líquida con cera de carnauba para brillo profundo y protección de 3 a 6 meses.',
    keywords: ['cera', 'pasta', 'carnela', 'carnauba', 'brillo', 'detailing', 'encerado'],
    specs: [
      { label: 'Contenido', value: '473 ml' },
      { label: 'Protección', value: '3 a 6 meses' },
    ],
    universal: true,
    fitments: [],
    solves: 'Devuelve el brillo espejo a pinturas opacas y protege de sol, lluvia y contaminación.',
    basePrice: 21990,
    originalBrand: 'Meguiar’s',
    codes: { oem: 'G7014J', alts: [['Turtle Wax', 'T-222'], ['Genérico', 'CERA-CB-473']] },
    storeIds: DETAIL_STORES,
  },
  {
    id: 'aspiradora-auto',
    name: 'Aspiradora de mano para auto 12V',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Aspiradora portátil de 12V con boquillas para rincones, alfombras y asientos.',
    keywords: ['aspiradora', 'limpieza', 'interior', '12v', 'detailing', 'alfombra'],
    specs: [
      { label: 'Potencia', value: '106 W' },
      { label: 'Cable', value: '4.5 m para 12V' },
    ],
    universal: true,
    fitments: [],
    solves: 'Mantiene el interior limpio de migas, polvo y pelo de mascota sin salir de casa.',
    basePrice: 24990,
    originalBrand: 'Black+Decker',
    codes: { oem: 'AV1210', alts: [['Genérico', 'ASP-12V-106']] },
    storeIds: DETAIL_STORES.slice(0, 6),
  },
  {
    id: 'limpia-tapizados',
    name: 'Limpiador de tapizados y alfombras 750 ml',
    category: 'detailing',
    image: '/images/detailing.png',
    description: 'Limpiador en espuma activa para tapices, alfombras y plásticos del interior.',
    keywords: ['limpiador', 'tapizados', 'tapices', 'alfombras', 'interior', 'detailing', 'espuma'],
    specs: [
      { label: 'Contenido', value: '750 ml' },
      { label: 'Tipo', value: 'Espuma activa' },
    ],
    universal: true,
    fitments: [],
    solves: 'Elimina manchas de café, barro y grasa de asientos y alfombras sin dejar residuo pegajoso.',
    basePrice: 12990,
    originalBrand: 'Sonax',
    codes: { oem: '316400', alts: [['Chemical Guys', 'SPI_191_16'], ['Genérico', 'LIMP-TAP-750']] },
    storeIds: DETAIL_STORES,
  },
]

function ISO9001Cert() {
  return { code: 'ISO 9001', detail: 'Sistema de gestión de calidad del fabricante' }
}

const SIDE_LABEL: Record<Side, string> = { Izquierdo: 'lado izquierdo', Derecho: 'lado derecho' }

function expandSides(seed: ProductSeed): ProductSeed[] {
  if (!seed.sides) return [seed]
  return (Object.keys(seed.sides) as Side[]).map((side) => ({
    ...seed,
    id: `${seed.id}-${side === 'Izquierdo' ? 'izq' : 'der'}`,
    name: `${seed.name} · ${SIDE_LABEL[side]}`,
    keywords: [...seed.keywords, side.toLowerCase(), side === 'Izquierdo' ? 'piloto' : 'copiloto'],
    codes: seed.sides![side],
    sides: undefined,
    side,
  })) as (ProductSeed & { side: Side })[]
}

function seeded(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10000) / 10000
}

const roundCLP = (value: number) => Math.max(990, Math.round(value / 1000) * 1000 - 10)

function buildOffers(seed: ProductSeed): Offer[] {
  const alts = seed.codes.alts
  return seed.storeIds.map((storeId, index) => {
    const r1 = seeded(`${seed.id}-${storeId}-price`)
    const r2 = seeded(`${seed.id}-${storeId}-stock`)
    const r3 = seeded(`${seed.id}-${storeId}-deal`)
    const isOriginal = index % 3 === 0
    const [altBrand, altCode] = alts[index % alts.length]
    const factor = isOriginal ? 1.25 + r1 * 0.25 : 0.78 + r1 * 0.32
    const price = roundCLP(seed.basePrice * factor)
    const inStock = r2 > 0.3
    const hasDeal = r3 > 0.55

    return {
      id: `${seed.id}__${storeId}`,
      productId: seed.id,
      storeId,
      brand: isOriginal ? seed.originalBrand : altBrand,
      partNumber: isOriginal ? seed.codes.oem : altCode,
      type: isOriginal ? 'original' : 'alternativo',
      availability: inStock ? 'stock' : 'pedido',
      stockQty: inStock ? 1 + Math.floor(r2 * 24) : 0,
      deliveryDays: inStock ? 0 : 3 + Math.floor(r1 * 8),
      price,
      previousPrice: hasDeal ? roundCLP(price * (1.12 + r3 * 0.3)) : null,
      warrantyMonths: isOriginal ? 12 : r1 > 0.5 ? 6 : 3,
    }
  })
}

interface VariantOffer {
  storeId: string
  price: number
  inStock: boolean
  warrantyMonths: number
}

function buildVariantOffers(seed: ProductSeed, brand: string, type: PartType, storeIds: string[]): VariantOffer[] {
  const usable = storeIds
    .map((storeId, index) => {
      const r1 = seeded(`${seed.id}-${storeId}-price`)
      const isOriginal = index % 3 === 0
      const matchesVariant = type === 'original' ? isOriginal : !isOriginal && seed.codes.alts[index % seed.codes.alts.length]?.[0] === brand
      if (!matchesVariant) return null
      const factor = isOriginal ? 1.25 + r1 * 0.25 : 0.78 + r1 * 0.32
      return { storeId, price: roundCLP(seed.basePrice * factor), inStock: seeded(`${seed.id}-${storeId}-stock`) > 0.3, warrantyMonths: isOriginal ? 12 : r1 > 0.5 ? 6 : 3 }
    })
    .filter(Boolean) as VariantOffer[]
  if (usable.length > 0) return usable
  const r1 = seeded(`${seed.id}-${brand}-price`)
  const factor = type === 'original' ? 1.25 + r1 * 0.25 : 0.78 + r1 * 0.32
  return [{ storeId: storeIds[0], price: roundCLP(seed.basePrice * factor), inStock: true, warrantyMonths: type === 'original' ? 12 : 6 }]
}

function describeVariant(brand: string, type: PartType, productName: string, solves: string): string {
  if (type === 'original') {
    return `${productName} en versión de equipo original fabricada por ${brand}. Misma referencia, materiales y tolerancias que instala la planta: calce garantizado y máxima trazabilidad de la pieza.`
  }
  return `${productName} alternativa de ${brand}. Opción de reposición certificada que iguala la función del original a menor precio, ideal cuando la prioridad es relación precio-desempeño.`
}

function toProduct(seed: ProductSeed & { side?: Side }): Product {
  const { basePrice, originalBrand, codes, storeIds, sides: _sd, solves, insights, ...rest } = seed
  const defaults = CATEGORY_MAP.get(seed.category)!
  const allCodes: [string, string, PartType][] = [
    [codes.oem, originalBrand, 'original'],
    ...codes.alts.map(([brand, code]) => [code, brand, 'alternativo' as const] as [string, string, PartType]),
  ]
  const partNumbers: PartNumber[] = allCodes.map(([code, brand, type]) => {
    const usable = buildVariantOffers(seed, brand, type, storeIds)
    const best = usable.reduce((a, b) => (a.price <= b.price ? a : b))
    return {
      code,
      brand,
      type,
      price: best.price,
      storeId: best.storeId,
      description: describeVariant(brand, type, rest.name, solves),
      specs: rest.specs,
      certifications: insights?.certifications ?? defaults.certifications,
    }
  })
  return {
    ...rest,
    partNumbers,
    insights: {
      solves,
      choose: insights?.choose ?? defaults.choose,
      why: insights?.why ?? defaults.why,
      certifications: insights?.certifications ?? defaults.certifications,
    },
  }
}

const EXPANDED = SEEDS.flatMap(expandSides)

export const PRODUCTS: Product[] = EXPANDED.map(toProduct)

export const OFFERS: Offer[] = EXPANDED.flatMap(buildOffers)

export const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.id, p]))

export const POPULAR_SEARCHES = ['Pastillas de freno', 'Radio Android', 'Parachoques Yaris', 'Foco Kia Rio', 'Neumático 185/65 R15', 'Kit distribución']

export const EXAMPLE_PART_CODES = ['04465-0D120', 'GDB3604', '92101-H8000', 'W 68/3', 'ILKAR7B11']
