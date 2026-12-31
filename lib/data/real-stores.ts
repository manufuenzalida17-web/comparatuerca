// Datos tomados de sitios propios, redes o directorios (diciembre 2026). Confirmar llamando antes de publicar.
export const SERVICES = ['Repuestos', 'Neumáticos', 'Accesorios', 'Audio', 'Luces', 'Detailing'] as const
export type Service = (typeof SERVICES)[number]

export interface RealStore {
  name: string
  comuna: string
  address: string
  services: Service[]
  phone?: string
  /** Solo números publicados como WhatsApp */
  whatsapp?: string
  source: string
}

const s = (name: string, comuna: string, address: string, services: Service[], contact: { phone?: string; whatsapp?: string }, source: string): RealStore =>
  ({ name, comuna, address, services, ...contact, source })

export const REAL_STORES: RealStore[] = [
  s('Autoplanet', 'Viña del Mar', 'Av. Quillota 873', ['Repuestos', 'Neumáticos', 'Accesorios'], { phone: '56223461327' }, 'https://www.autoplanet.cl/tiendas-autoplanet'),
  s('Repuestos Boston', 'Santiago', '10 de Julio 475', ['Repuestos'], { phone: '56226355357', whatsapp: '56942755672' }, 'https://www.repuestosboston.cl/sucursales'),
  s('Repuestos Boston', 'Concepción', 'Obispo Hipólito Salas 673', ['Repuestos'], { phone: '56412215410' }, 'https://www.repuestosboston.cl/sucursales'),
  s('Repuestos Rahn', 'Viña del Mar', '6 Oriente 1138', ['Repuestos'], { phone: '56971587116' }, 'http://repuestosrahn.cl/rahn_web/Sucursales'),
  s('Repuestos Rahn', 'Valparaíso', 'Yungay 2262', ['Repuestos'], { phone: '56953337462' }, 'http://repuestosrahn.cl/rahn_web/Sucursales'),
  s('Mercado del Accesorio', 'Valparaíso', 'Av. Colón 2775', ['Accesorios'], { phone: '56322237215' }, 'https://firmania.cl/valparaiso/mercado-del-accesorio-63289'),
  s('LED Studio', 'Las Condes', 'Av. Las Condes 7363', ['Luces'], { phone: '56223853700' }, 'https://www.ledstudio.cl/tiendas'),
  s('LED Studio', 'Viña del Mar', 'Av. Reñaca Norte 25, edificio 2, local 6', ['Luces'], { phone: '56223853550' }, 'https://www.ledstudio.cl/tiendas'),
  s('Ledlights', 'San Joaquín', 'Av. Vicuña Mackenna 5307', ['Luces', 'Accesorios'], { whatsapp: '56992064849' }, 'https://ledlights.cl/'),
  s('Audio Express Chile', 'Estación Central', 'Gaspar de Orense 356', ['Audio', 'Luces'], { phone: '56943441552' }, 'https://audioexpresschile.cl/'),
  s('Fullcar Audio', 'Viña del Mar', '6 Oriente 1493, local A', ['Audio', 'Accesorios'], { phone: '56954211466' }, 'https://www.facebook.com/p/Fullcar-AUDIO-100052544186149/'),
  s('DC Detail', 'Viña del Mar', 'Av. Agua Santa 402', ['Detailing'], { phone: '56945575970' }, 'https://dcdetail.cl/'),
  s('Peregrino Garage', 'Viña del Mar', 'Av. Concón 1576, Santa Inés', ['Detailing'], { whatsapp: '56948178129' }, 'https://www.peregrinogarage.cl/'),
  s('HD Car Detailing', 'Viña del Mar', '1 Norte 1527', ['Detailing'], { whatsapp: '56963441204' }, 'https://hdcardetailing.cl/contacto/'),
  s('HD Car Detailing', 'Recoleta', 'Uruguay 3134', ['Detailing'], { whatsapp: '56953678616' }, 'https://www.threads.com/@hd_car_detailing_santiago'),
  s('Be Detailing (a domicilio)', 'Santiago', 'Región Metropolitana, sin local', ['Detailing'], { whatsapp: '56978023128' }, 'https://www.bedetailing.cl/'),
]
