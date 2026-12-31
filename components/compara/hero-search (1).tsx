'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Car, CheckCircle2, Hash, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FieldSelect } from '@/components/compara/field-select'
import { POPULAR_SEARCHES } from '@/lib/data/products'
import { EXAMPLE_PLATES, MAKES, VEHICLE_CATALOG, YEARS, lookupVehicle } from '@/lib/data/vehicles'
import { getEngines } from '@/lib/data/vehicle-versions'
import type { Vehicle } from '@/lib/types'
import { cn } from '@/lib/utils'

interface HeroSearchProps {
  vehicle: Vehicle | null
  onVehicleChange: (vehicle: Vehicle | null) => void
  onSearch: (query: string) => void
}

export function HeroSearch({ vehicle, onVehicleChange, onSearch }: HeroSearchProps) {
  const [mode, setMode] = useState<'vehiculo' | 'patente'>('vehiculo')
  const [make, setMake] = useState(vehicle?.make ?? '')
  const [model, setModel] = useState(vehicle?.model ?? '')
  const [year, setYear] = useState(vehicle ? String(vehicle.year) : '')
  const [engine, setEngine] = useState(vehicle?.engine ?? '')
  const [plate, setPlate] = useState('')
  const [plateMessage, setPlateMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [query, setQuery] = useState('')

  const engines = make && model && year ? getEngines(make, model, Number(year)) : []

  // Al cambiar marca, modelo o año se descarta el motor elegido
  const applyVehicle = (m: string, mo: string, y: string) => {
    setEngine('')
    onVehicleChange(m && mo && y ? { make: m, model: mo, year: Number(y) } : null)
  }

  const handleLookup = (value = plate) => {
    const result = lookupVehicle(value)
    if (result.ok) {
      const v = result.vehicle
      setMake(v.make)
      setModel(v.model)
      setYear(String(v.year))
      setEngine('')
      onVehicleChange(v)
      setPlateMessage({
        ok: true,
        text: `${result.source === 'vin' ? 'VIN' : 'Patente'} encontrada: ${v.make} ${v.model} ${v.year}`,
      })
    } else {
      setPlateMessage({ ok: false, text: result.message })
    }
  }

  const clearVehicle = () => {
    setMake('')
    setModel('')
    setYear('')
    setEngine('')
    setPlate('')
    setPlateMessage(null)
    onVehicleChange(null)
  }

  const submit = (value: string) => {
    setQuery(value)
    onSearch(value)
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/80 to-background" />

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-14 pt-12 md:pt-20">
        <div className="flex max-w-3xl flex-col gap-4">
          <span className="w-fit rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Locales en Santiago, Valparaíso y Biobío
          </span>
          <h1 className="font-display text-4xl min-[400px]:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-balance md:text-7xl">
            Compara antes de <span className="text-primary">apretar</span> la{' '}
            <span className="text-deal">tuerca</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
            Repuestos, accesorios, audio, luces LED y detailing en un solo lugar. Elige tu auto y cotiza directo con
            cada local.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/90 p-4 shadow-2xl shadow-black/40 backdrop-blur md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Buscar vehículo por" className="flex flex-wrap rounded-lg bg-background/70 p-1">
              {[
                { id: 'vehiculo' as const, label: 'Marca / modelo', icon: Car },
                { id: 'patente' as const, label: 'Patente o VIN', icon: Hash },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={mode === tab.id}
                  onClick={() => setMode(tab.id)}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    mode === tab.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <tab.icon className="size-4" aria-hidden="true" />
                  {tab.label}
                </button>
              ))}
            </div>
            {vehicle && (
              <div className="flex items-center gap-2 rounded-full border border-success/40 bg-success/10 py-1 pl-3 pr-1 text-sm text-success">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                <span>
                  {vehicle.make} {vehicle.model} {vehicle.year} {vehicle.engine}
                </span>
                <button
                  type="button"
                  onClick={clearVehicle}
                  className="rounded-full p-2 transition-colors hover:bg-success/20"
                  aria-label="Quitar vehículo seleccionado"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {mode === 'vehiculo' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <FieldSelect
                id="marca"
                label="Marca"
                placeholder="Selecciona marca"
                value={make}
                options={MAKES.map((m) => ({ value: m, label: m }))}
                onChange={(v) => {
                  setMake(v)
                  setModel('')
                  applyVehicle(v, '', year)
                }}
              />
              <FieldSelect
                id="modelo"
                label="Modelo"
                placeholder={make ? 'Selecciona modelo' : 'Primero elige marca'}
                value={model}
                disabled={!make}
                options={(VEHICLE_CATALOG[make] ?? []).map((m) => ({ value: m, label: m }))}
                onChange={(v) => {
                  setModel(v)
                  applyVehicle(make, v, year)
                }}
              />
              <FieldSelect
                id="anio"
                label="Año"
                placeholder="Selecciona año"
                value={year}
                options={YEARS.map((y) => ({ value: String(y), label: String(y) }))}
                onChange={(v) => {
                  setYear(v)
                  applyVehicle(make, model, v)
                }}
              />
              <FieldSelect
                id="motor"
                label="Motor (opcional)"
                placeholder={!year || !model ? 'Primero elige modelo y año' : engines.length ? 'Selecciona motor' : 'Sin datos'}
                value={engine}
                disabled={engines.length === 0}
                options={engines.map((e) => ({ value: e, label: e }))}
                onChange={(v) => {
                  setEngine(v)
                  onVehicleChange({ make, model, year: Number(year), engine: v || undefined })
                }}
              />
            </div>
          ) : (
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                handleLookup()
              }}
            >
              <label htmlFor="patente" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Patente o número VIN
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="patente"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                  placeholder="Ej: KJXP21 o JTDBT923X71234567"
                  maxLength={17}
                  autoComplete="off"
                  className="h-11 flex-1 rounded-lg border border-input bg-background/60 px-3 font-mono text-sm uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
                <Button type="submit" className="h-11 px-5 font-semibold">
                  Identificar vehículo
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>Prueba con:</span>
                {EXAMPLE_PLATES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPlate(p)
                      handleLookup(p)
                    }}
                    className="min-h-10 rounded border border-border bg-background/60 px-3 py-2 font-mono tracking-widest text-foreground transition-colors hover:border-primary"
                  >
                    {p}
                  </button>
                ))}
              </div>
              {plateMessage && (
                <p
                  role="status"
                  className={cn('text-sm', plateMessage.ok ? 'text-success' : 'text-deal')}
                >
                  {plateMessage.text}
                </p>
              )}
            </form>
          )}

          <form
            role="search"
            className="mt-5 flex flex-col gap-3 border-t border-border pt-5"
            onSubmit={(e) => {
              e.preventDefault()
              submit(query)
            }}
          >
            <label htmlFor="buscar" className="sr-only">
              Buscar repuesto o accesorio
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="buscar"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="¿Qué buscas?"
                  className="h-14 w-full rounded-xl border border-input bg-background/60 pl-12 pr-4 text-base placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
              </div>
              <Button type="submit" className="h-14 rounded-xl px-8 text-base font-bold uppercase tracking-wide">
                <Search className="size-5" aria-hidden="true" />
                Buscar locales
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Populares:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => submit(term)}
                  className="rounded-full border border-border bg-background/50 min-h-10 px-4 py-2 text-xs text-foreground transition-colors hover:border-info hover:text-info"
                >
                  {term}
                </button>
              ))}
            </div>
          </form>
        </div>

      </div>
    </section>
  )
}
