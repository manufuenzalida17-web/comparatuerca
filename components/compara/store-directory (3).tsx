import { useState } from 'react'
import { TirePrices } from '@/components/compara/tire-prices'
import { REAL_STORES, SERVICES, type Service } from '@/lib/data/real-stores'
import type { Vehicle } from '@/lib/types'

interface Props {
  service: Service | null
  onService: (service: Service | null) => void
  vehicle: Vehicle | null
  query: string
}

export function StoreDirectory({ service, onService, vehicle, query }: Props) {
  const [size, setSize] = useState({ width: '', profile: '', rim: '' })
  const [comuna, setComuna] = useState('')
  const tires = service === 'Neumáticos'
  const byService = REAL_STORES.filter((s) => !service || s.services.includes(service))
  const comunas = [...new Set(byService.map((s) => s.comuna))].sort((a, b) => a.localeCompare(b))
  const stores = byService.filter((s) => !comunas.includes(comuna) || s.comuna === comuna)
  const measure = tires && size.width && size.profile && size.rim ? ` ${size.width}/${size.profile} R${size.rim}` : ''
  const range = (from: number, to: number, step: number) =>
    Array.from({ length: (to - from) / step + 1 }, (_, i) => String(from + i * step))
  const select = 'min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm'
  const fields = [
    { key: 'width', label: 'Ancho', options: range(135, 335, 10) },
    { key: 'profile', label: 'Perfil', options: range(30, 85, 5) },
    { key: 'rim', label: 'Aro', options: range(12, 22, 1) },
  ] as const
  const car = vehicle ? ` para mi ${vehicle.make} ${vehicle.model} ${vehicle.year} ${vehicle.engine ?? ''}`.trimEnd() : ''
  const message = `Hola, quiero cotizar ${measure ? `neumáticos${measure}` : query || service || 'un producto o servicio'}${car}. Los vi en Compara Tuerca.`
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
      <div className="mb-4 flex flex-col gap-3 rounded-xl border border-border bg-card/50 p-3">
        {tires && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {fields.map((f) => (
                <label key={f.key} className="flex flex-col gap-1 text-xs text-muted-foreground">
                  {f.label}
                  <select className={select} value={size[f.key]} onChange={(e) => setSize({ ...size, [f.key]: e.target.value })}>
                    <option value="">–</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {measure ? `Tu medida:${measure}. Se incluye al cotizar por WhatsApp.` : 'Elige tu medida (aparece en el costado del neumático).'}
              {' '}Stock y precio se confirman con cada local.
            </p>
          </>
        )}
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Comuna
          <select className={select} value={comunas.includes(comuna) ? comuna : ''} onChange={(e) => setComuna(e.target.value)}>
            <option value="">Todas</option>
            {comunas.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>
      {measure && <TirePrices measure={measure.trim()} />}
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
              ) : s.phone ? (
                <a className={button} href={`tel:+${s.phone}`}>Cotizar por teléfono</a>
              ) : null}
              {s.catalog && (tires || (!s.phone && !s.whatsapp)) && (
                <a className="inline-flex min-h-11 items-center rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary" href={s.catalog} target="_blank" rel="noreferrer">
                  Ver catálogo
                </a>
              )}
              <a className="inline-flex min-h-11 items-center px-2 text-sm underline underline-offset-4" href={s.source} target="_blank" rel="noreferrer">Fuente</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
