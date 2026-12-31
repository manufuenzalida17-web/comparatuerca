import { REAL_STORES, SERVICES, type Service } from '@/lib/data/real-stores'
import type { Vehicle } from '@/lib/types'

interface Props {
  service: Service | null
  onService: (service: Service | null) => void
  vehicle: Vehicle | null
  query: string
}

export function StoreDirectory({ service, onService, vehicle, query }: Props) {
  const stores = REAL_STORES.filter((s) => !service || s.services.includes(service))
  const car = vehicle ? ` para mi ${vehicle.make} ${vehicle.model} ${vehicle.year} ${vehicle.engine ?? ''}`.trimEnd() : ''
  const message = `Hola, quiero cotizar ${query || service || 'un producto o servicio'}${car}. Los vi en Compara Tuerca.`
  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 py-2 text-sm ${active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card'}`
  const button = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground'

  return (
    <section id="resultados" aria-label="Locales" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10">
      <h2 className="font-display text-3xl font-bold uppercase tracking-wide">Locales {service ? `de ${service}` : ''}</h2>
      <div className="my-4 flex flex-wrap gap-2 rounded-xl border border-border bg-card/50 p-3">
        <button type="button" className={chip(!service)} onClick={() => onService(null)}>Todos</button>
        {SERVICES.map((s) => (
          <button key={s} type="button" className={chip(service === s)} onClick={() => onService(s)}>{s}</button>
        ))}
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stores.map((s) => (
          <li key={`${s.name}-${s.comuna}`} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-sm text-muted-foreground">{s.services.join(' · ')}</p>
            <a
              className="break-words py-2 text-sm underline underline-offset-4"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name}, ${s.address}, ${s.comuna}, Chile`)}`}
              target="_blank"
              rel="noreferrer"
            >
              {s.address}, {s.comuna}
            </a>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              {s.whatsapp ? (
                <a className={button} href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
                  Cotizar por WhatsApp
                </a>
              ) : (
                <a className={button} href={`tel:+${s.phone}`}>Cotizar por teléfono</a>
              )}
              <a className="inline-flex min-h-11 items-center px-2 text-sm underline underline-offset-4" href={s.source} target="_blank" rel="noreferrer">Fuente</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
