import type { CategoryId, Certification, GroupId } from '@/lib/types'

export interface GroupDef {
  id: GroupId
  name: string
  shortName: string
  description: string
}

export const GROUPS: GroupDef[] = [
  { id: 'mecanica', name: 'Repuestos mecánicos', shortName: 'Mecánica', description: 'Frenos, suspensión, motor, refrigeración, filtros y encendido' },
  { id: 'carroceria', name: 'Carrocería e iluminación', shortName: 'Carrocería', description: 'Parachoques, focos, espejos, capó, guardafangos, rejillas y manillas' },
  { id: 'neumaticos', name: 'Neumáticos', shortName: 'Neumáticos', description: 'Ciudad, SUV y todo terreno' },
  { id: 'accesorios', name: 'Accesorios y audio', shortName: 'Accesorios y Audio', description: 'Radios, parlantes, amplificadores y cables' },
  { id: 'luces', name: 'Luces LED y neón', shortName: 'Luces LED', description: 'Ampolletas LED, cintas, barras de trabajo y neón underglow' },
  { id: 'detailing', name: 'Detailing', shortName: 'Detailing', description: 'Cerámicos, pulido, lavado premium y limpieza interior' },
]

export const GROUP_MAP = new Map(GROUPS.map((g) => [g.id, g]))

interface CategoryDefaults {
  choose: string[]
  why: string[]
  certifications: Certification[]
}

export interface CategoryDef extends CategoryDefaults {
  id: CategoryId
  group: GroupId
  name: string
}

const IATF: Certification = { code: 'IATF 16949', detail: 'Gestión de calidad exigida a proveedores de la industria automotriz' }
const ISO9001: Certification = { code: 'ISO 9001', detail: 'Sistema de gestión de calidad del fabricante' }
const ISO14001: Certification = { code: 'ISO 14001', detail: 'Gestión ambiental en el proceso productivo' }
const CAPA: Certification = { code: 'CAPA', detail: 'Certified Automotive Parts Association: calce, material y terminación equivalentes al original' }
const NSF: Certification = { code: 'NSF Automotive', detail: 'Programa NSF de certificación de piezas de colisión de reposición' }
const ROHS: Certification = { code: 'RoHS', detail: 'Restricción de sustancias peligrosas (2011/65/UE)' }
const CE: Certification = { code: 'CE', detail: 'Conformidad europea de seguridad y compatibilidad' }

const BODY_DEFAULTS: CategoryDefaults = {
  choose: [
    'Confirma el lado (izquierdo = piloto en Chile) y si tu versión lleva sensores, neblineros o molduras.',
    'Revisa la condición de entrega: imprimado listo para pintar, negro texturado o cromado.',
    'Compara el número de parte OEM con el de tu pieza dañada o el de tu VIN.',
  ],
  why: [
    'Calce de fábrica: puntos de anclaje y separaciones (gaps) parejos con el resto de la carrocería.',
    'Las alternativas certificadas pueden costar 30–50% menos que la pieza de concesionario.',
    'Viene con imprimación e-coat que protege contra la corrosión antes de pintar.',
  ],
  certifications: [CAPA, NSF, ISO9001, IATF],
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'frenos',
    group: 'mecanica',
    name: 'Frenos',
    choose: [
      'Compuesto: cerámico para ciudad (menos polvo y ruido) o semimetálico para carga y ruta.',
      'Eje delantero o trasero, y si tu auto usa sensor de desgaste.',
      'Grosor mínimo del disco: si está bajo el límite, cámbialo junto a las pastillas.',
    ],
    why: [
      'Distancia de frenado estable incluso con el sistema caliente.',
      'Menos vibración y chirrido gracias a láminas antirruido y chaflanes.',
      'Las alternativas homologadas igualan el desempeño OEM a menor precio.',
    ],
    certifications: [
      { code: 'ECE R90', detail: 'Homologación europea obligatoria para pastillas y discos de reposición' },
      { code: 'SAE J2522', detail: 'Ensayo de dinamómetro AK-Master de coeficiente de fricción' },
      IATF,
      ISO9001,
    ],
  },
  {
    id: 'suspension',
    group: 'mecanica',
    name: 'Suspensión',
    choose: [
      'Posición exacta: delantero o trasero, izquierdo o derecho.',
      'Tecnología: hidráulico, bitubo a gas o monotubo según uso.',
      'Cambia siempre en pares por eje para mantener el equilibrio.',
    ],
    why: [
      'Recupera estabilidad en curvas y acorta la distancia de frenado.',
      'Reduce el desgaste irregular de neumáticos.',
      'Menos ruidos y golpes en calles con baches o lomos de toro.',
    ],
    certifications: [IATF, ISO9001, ISO14001],
  },
  {
    id: 'motor',
    group: 'mecanica',
    name: 'Motor',
    choose: [
      'Código de motor exacto (lo encuentras en tu padrón o en la etiqueta del motor).',
      'Kit completo vs. pieza suelta: en distribución conviene cambiar tensores y bomba juntos.',
      'Intervalo recomendado por el fabricante en km o años.',
    ],
    why: [
      'Previene fallas mayores como el corte de correa y daño de válvulas.',
      'Mantiene el rendimiento y el consumo original del motor.',
      'Garantía extendida al instalar en taller certificado.',
    ],
    certifications: [IATF, ISO9001, ISO14001],
  },
  {
    id: 'refrigeracion',
    group: 'mecanica',
    name: 'Refrigeración',
    choose: [
      'Transmisión manual o automática: cambia el tipo de radiador.',
      'Material de los estanques y núcleo (aluminio-plástico o cobre).',
      'Tipo de refrigerante exigido por el fabricante (orgánico OAT / híbrido HOAT).',
    ],
    why: [
      'Evita sobrecalentamientos y daños en la culata.',
      'Protege contra corrosión y congelamiento en zonas frías del sur.',
      'Clima y calefacción funcionan de forma estable.',
    ],
    certifications: [IATF, ISO9001, ISO14001],
  },
  {
    id: 'filtros',
    group: 'mecanica',
    name: 'Filtros',
    choose: [
      'Rosca y diámetro del filtro de aceite, o medidas del filtro de aire.',
      'Medio filtrante: celulosa, sintético o carbón activado (habitáculo).',
      'Intervalo de mantención: 5.000, 10.000 o 15.000 km.',
    ],
    why: [
      'Retiene partículas que desgastan el motor y el turbo.',
      'Mantiene el consumo de combustible y la potencia.',
      'El filtro de habitáculo reduce polvo, polen y olores.',
    ],
    certifications: [
      { code: 'ISO 4548-12', detail: 'Eficiencia de filtración de filtros de aceite' },
      { code: 'ISO 5011', detail: 'Desempeño de filtros de aire de motor' },
      { code: 'ISO/TS 11155-1', detail: 'Ensayo de filtros de aire de habitáculo' },
      IATF,
    ],
  },
  {
    id: 'encendido',
    group: 'mecanica',
    name: 'Encendido y batería',
    choose: [
      'Grado térmico y separación de electrodos (gap) de la bujía.',
      'Material: níquel, platino o iridio según la vida útil que buscas.',
      'Para baterías: Ah, CCA, polaridad y medidas de la bandeja.',
    ],
    why: [
      'Arranque seguro incluso en mañanas frías.',
      'Combustión completa: menos consumo y emisiones.',
      'Evita fallas de encendido (cascabeleo) y daño al catalizador.',
    ],
    certifications: [
      { code: 'SAE J548', detail: 'Norma de diseño y ensayo de bujías de encendido' },
      IATF,
      ISO9001,
    ],
  },
  { id: 'parachoques', group: 'carroceria', name: 'Parachoques', ...BODY_DEFAULTS },
  {
    id: 'focos',
    group: 'carroceria',
    name: 'Focos y faros',
    choose: [
      'Lado (izquierdo o derecho) y si es halógeno, LED o xenón de fábrica.',
      'Si incluye motor de regulación de altura y luz diurna (DRL).',
      'Que el lente sea homologado para circular y pasar la revisión técnica.',
    ],
    why: [
      'Recupera la visibilidad nocturna y la proyección correcta del haz.',
      'Evita el rechazo en la revisión técnica por lente opaco o roto.',
      'Sello hermético que impide la entrada de humedad.',
    ],
    certifications: [
      { code: 'ECE R112', detail: 'Faros con haz asimétrico de cruce y carretera' },
      { code: 'ECE R48', detail: 'Instalación de dispositivos de iluminación y señalización' },
      { code: 'SAE J1383', detail: 'Desempeño de faros para vehículos de motor' },
      { code: 'FMVSS 108', detail: 'Norma DOT de iluminación y reflectantes' },
    ],
  },
  {
    id: 'espejos',
    group: 'carroceria',
    name: 'Espejos',
    choose: [
      'Lado, regulación eléctrica o manual y si es abatible.',
      'Con o sin intermitente integrado y calefacción.',
      'Carcasa negra texturada o lista para pintar.',
    ],
    why: [
      'Campo de visión correcto para cambios de pista seguros.',
      'Conector original: plug & play sin cortar cables.',
      'Requisito para aprobar la revisión técnica.',
    ],
    certifications: [
      { code: 'ECE R46', detail: 'Dispositivos de visión indirecta (espejos retrovisores)' },
      { code: 'FMVSS 111', detail: 'Norma DOT de visibilidad trasera' },
      CAPA,
      ISO9001,
    ],
  },
  { id: 'capo', group: 'carroceria', name: 'Capó', ...BODY_DEFAULTS },
  { id: 'guardafangos', group: 'carroceria', name: 'Guardafangos', ...BODY_DEFAULTS },
  { id: 'rejillas', group: 'carroceria', name: 'Rejillas y parrillas', ...BODY_DEFAULTS },
  { id: 'manillas', group: 'carroceria', name: 'Manillas', ...BODY_DEFAULTS },
  {
    id: 'neumaticos',
    group: 'neumaticos',
    name: 'Neumáticos',
    choose: [
      'Medida exacta (ancho/perfil R aro), índice de carga y de velocidad.',
      'Uso: ciudad (H/T), mixto (A/T) o barro (M/T).',
      'Fecha de fabricación DOT: idealmente menos de 2 años.',
    ],
    why: [
      'Mejor adherencia en mojado: frenadas más cortas en lluvia.',
      'Menor resistencia a la rodadura = menor consumo.',
      'Menos ruido en carretera y mayor duración del dibujo.',
    ],
    certifications: [
      { code: 'ECE R30', detail: 'Homologación de neumáticos para automóviles' },
      { code: 'ECE R117', detail: 'Ruido de rodadura, adherencia en mojado y resistencia' },
      { code: 'DOT · FMVSS 139', detail: 'Norma de neumáticos radiales del Departamento de Transporte' },
      { code: 'UE 2020/740', detail: 'Etiqueta de eficiencia, frenado en mojado y ruido' },
    ],
  },
  {
    id: 'radios',
    group: 'accesorios',
    name: 'Radios',
    choose: [
      'Formato: 1 DIN, 2 DIN o pantalla flotante con marco específico.',
      'RAM y almacenamiento si es Android (mínimo 2 GB / 32 GB).',
      'Compatibilidad con controles al volante y cámara de retroceso.',
    ],
    why: [
      'CarPlay y Android Auto: navegación y música sin tocar el celular.',
      'Manos libres Bluetooth para conducir de forma legal y segura.',
      'Salidas RCA para crecer con amplificador y subwoofer.',
    ],
    certifications: [
      { code: 'SUBTEL', detail: 'Homologación de equipos inalámbricos (Bluetooth/Wi‑Fi) en Chile' },
      { code: 'FCC Part 15', detail: 'Emisiones de radiofrecuencia de dispositivos electrónicos' },
      { code: 'CE · RED 2014/53/UE', detail: 'Directiva europea de equipos radioeléctricos' },
      ROHS,
    ],
  },
  {
    id: 'parlantes',
    group: 'accesorios',
    name: 'Parlantes',
    choose: [
      'Diámetro y profundidad de montaje de tu puerta o bandeja.',
      'Potencia RMS (no solo la máxima) e impedancia compatible con tu radio.',
      'Coaxial (fácil instalación) o componente (mejor imagen sonora).',
    ],
    why: [
      'Voces más claras y bajos definidos sin distorsión.',
      'Mayor sensibilidad: suenan más fuerte con la misma radio.',
      'Materiales resistentes a humedad y temperatura.',
    ],
    certifications: [
      { code: 'IEC 60268-5', detail: 'Método de medición de altavoces' },
      ROHS,
      CE,
    ],
  },
  {
    id: 'audio',
    group: 'accesorios',
    name: 'Accesorios de audio',
    choose: [
      'Potencia RMS por canal a 4 Ω y 2 Ω.',
      'Calibre de cable adecuado al consumo del amplificador.',
      'Filtros HPF/LPF y entradas de alto nivel si usas radio original.',
    ],
    why: [
      'Más potencia limpia sin forzar la radio.',
      'Instalación segura con fusible y cable del calibre correcto.',
      'Permite crecer el sistema por etapas.',
    ],
    certifications: [
      { code: 'CTA-2006', detail: 'Medición estandarizada de potencia RMS en amplificadores de auto' },
      ROHS,
      CE,
    ],
  },
  {
    id: 'luces',
    group: 'luces',
    name: 'Luces LED y neón',
    choose: [
      'Socket exacto (H4, H7, H11, 9005…) y si tu auto requiere Canbus.',
      'Grado de protección IP67/IP68 para exterior.',
      'Uso permitido: el underglow y colores no blancos son solo para exhibición, no para circular.',
    ],
    why: [
      'Menor consumo eléctrico y mayor vida útil que el halógeno.',
      'Encendido instantáneo y luz más blanca.',
      'Personalización estética con control por app.',
    ],
    certifications: [
      { code: 'IEC 60529 · IP68', detail: 'Protección contra polvo e inmersión en agua' },
      { code: 'ECE R10', detail: 'Compatibilidad electromagnética en vehículos' },
      ROHS,
      CE,
    ],
  },
  {
    id: 'detailing',
    group: 'detailing',
    name: 'Detailing',
    choose: [
      'Tipo de protección: cera, sellador o cerámico según duración buscada.',
      'pH neutro para no degradar recubrimientos existentes.',
      'Rendimiento por envase (cantidad de lavados o paños).',
    ],
    why: [
      'Protege la pintura del sol, sal y excremento de aves.',
      'Brillo profundo y efecto hidrofóbico que facilita el lavado.',
      'Mantiene el valor de reventa del vehículo.',
    ],
    certifications: [
      { code: 'SGA / GHS', detail: 'Sistema Globalmente Armonizado de clasificación y etiquetado químico' },
      { code: 'REACH (CE 1907/2006)', detail: 'Registro y control de sustancias químicas' },
      ISO9001,
    ],
  },
]

export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]))

export const CATEGORY_NAMES = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name])) as Record<CategoryId, string>

export const categoryGroup = (id: CategoryId) => CATEGORY_MAP.get(id)!.group
