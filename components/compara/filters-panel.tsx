'use client'

import { useState } from 'react'
import { ChevronDown, Loader2, LocateFixed, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FieldSelect } from '@/components/compara/field-select'
import { REGIONS } from '@/lib/data/locations'
import { TIRE_FILTER_OPTIONS, TIRE_STANDARD_LABELS } from '@/lib/search'
import type { Availability, CategoryId, Filters, PartType, SortOption } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FiltersPanelProps {
  filters: Filters
  activeCategory: CategoryId | null
  onChange: (filters: Filters) => void
  onLocate: () => void
  locating: boolean
  locationMessage: string | null
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'precio-asc', label: 'Menor precio' },
  { value: 'precio-desc', label: 'Mayor precio' },
  { value: 'descuento', label: 'Mayor descuento' },
  { value: 'cercania', label: 'Más cercana' },
]

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function Chip({ active, onClick, children, tone }: { active: boolean; onClick: () => void; children: React.ReactNode; tone: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
        active ? tone : 'border-border bg-background/50 text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function FiltersPanel({ filters, activeCategory, onChange, onLocate, locating, locationMessage }: FiltersPanelProps) {
  const [open, setOpen] = useState(false)
  const comunas = REGIONS.find((r) => r.name === filters.region)?.comunas ?? []
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch })
  const setTires = (patch: Partial<Filters['tires']>) => onChange({ ...filters, tires: { ...filters.tires, ...patch } })
  const tireActive =
    filters.tires.widths.length > 0 || filters.tires.profiles.length > 0 || filters.tires.rims.length > 0 || filters.tires.usages.length > 0 || filters.tires.standards.length > 0
  const activeCount =
    (filters.region || filters.comuna ? 1 : 0) +
    (filters.scale ? 1 : 0) +
    filters.types.length +
    filters.availability.length +
    (filters.onlyDeals ? 1 : 0)

  return (
    <aside aria-label="Filtros" className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 lg:sticky lg:top-20">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 px-4 py-3 text-left transition-colors hover:border-primary"
      >
        <span className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filtros
          {activeCount > 0 && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDown className={cn('size-4 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <>
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">Ubicación</h3>
            <FieldSelect
              id="region"
              label="Región"
              placeholder="Todas las regiones"
              value={filters.region}
              options={REGIONS.map((r) => ({ value: r.name, label: r.name }))}
              onChange={(v) => set({ region: v, comuna: '' })}
            />
            <FieldSelect
              id="comuna"
              label="Comuna"
              placeholder={filters.region ? 'Todas las comunas' : 'Elige una región'}
              value={filters.comuna}
              disabled={!filters.region}
              options={comunas.map((c) => ({ value: c.name, label: c.name }))}
              onChange={(v) => set({ comuna: v })}
            />
            <Button
              type="button"
              variant="outline"
              onClick={onLocate}
              disabled={locating}
              className="h-11 border-info/50 text-info hover:bg-info/10 hover:text-info"
            >
              {locating ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="size-4" aria-hidden="true" />}
              Tiendas más cercanas
            </Button>
            {locationMessage && (
              <p role="status" className="text-xs leading-relaxed text-muted-foreground">
                {locationMessage}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">Tipo de tienda</h3>
            <div className="flex flex-wrap gap-2">
              <Chip
                active={filters.scale === 'cadena'}
                onClick={() => set({ scale: filters.scale === 'cadena' ? null : 'cadena' })}
                tone="border-primary bg-primary/15 text-primary"
              >
                Gran cadena
              </Chip>
              <Chip
                active={filters.scale === 'pyme'}
                onClick={() => set({ scale: filters.scale === 'pyme' ? null : 'pyme' })}
                tone="border-info bg-info/15 text-info"
              >
                Pyme / Local especializado
              </Chip>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">Tipo de repuesto</h3>
            <div className="flex flex-wrap gap-2">
              {(['original', 'alternativo'] as PartType[]).map((t) => (
                <Chip
                  key={t}
                  active={filters.types.includes(t)}
                  onClick={() => set({ types: toggle(filters.types, t) })}
                  tone={t === 'original' ? 'border-primary bg-primary/15 text-primary' : 'border-info bg-info/15 text-info'}
                >
                  {t === 'original' ? 'Original' : 'Alternativo'}
                </Chip>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">Disponibilidad</h3>
            <div className="flex flex-wrap gap-2">
              {(['stock', 'pedido'] as Availability[]).map((a) => (
                <Chip
                  key={a}
                  active={filters.availability.includes(a)}
                  onClick={() => set({ availability: toggle(filters.availability, a) })}
                  tone="border-success bg-success/15 text-success"
                >
                  {a === 'stock' ? 'En stock' : 'A pedido'}
                </Chip>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-deal/40 bg-deal/10 p-3">
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-deal">Solo ofertas</span>
              <span className="text-xs text-muted-foreground">Productos con descuento</span>
            </span>
            <input
              type="checkbox"
              checked={filters.onlyDeals}
              onChange={(e) => set({ onlyDeals: e.target.checked })}
              className="size-5 accent-[var(--deal)]"
            />
          </label>

          <FieldSelect
            id="orden"
            label="Ordenar por"
            placeholder="Relevancia"
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(v) => set({ sort: (v || 'precio-asc') as SortOption })}
          />
        </>
      )}

      {(filters.group === 'neumaticos' || activeCategory === 'neumaticos') && (
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-background/40 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Medidas de neumáticos</h3>
            {tireActive && (
              <button
                type="button"
                onClick={() => setTires({ widths: [], profiles: [], rims: [], usages: [], standards: [] })}
                className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Limpiar
              </button>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Medida en formato ancho/perfil/aro. Se combina con la búsqueda y las categorías rápidas.
          </p>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Ancho</span>
            <div className="flex flex-wrap gap-1.5">
              {TIRE_FILTER_OPTIONS.widths.map((w) => (
                <Chip
                  key={w}
                  active={filters.tires.widths.includes(w)}
                  onClick={() => setTires({ widths: toggle(filters.tires.widths, w) })}
                  tone="border-primary bg-primary/15 text-primary"
                >
                  {w}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Perfil</span>
            <div className="flex flex-wrap gap-1.5">
              {TIRE_FILTER_OPTIONS.profiles.map((p) => (
                <Chip
                  key={p}
                  active={filters.tires.profiles.includes(p)}
                  onClick={() => setTires({ profiles: toggle(filters.tires.profiles, p) })}
                  tone="border-primary bg-primary/15 text-primary"
                >
                  {p}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Aro</span>
            <div className="flex flex-wrap gap-1.5">
              {TIRE_FILTER_OPTIONS.rims.map((r) => (
                <Chip
                  key={r}
                  active={filters.tires.rims.includes(r)}
                  onClick={() => setTires({ rims: toggle(filters.tires.rims, r) })}
                  tone="border-primary bg-primary/15 text-primary"
                >
                  R{r}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Normas y certificación</span>
            <div className="flex flex-wrap gap-1.5">
              {TIRE_STANDARD_LABELS.map((s) => (
                <Chip
                  key={s}
                  active={filters.tires.standards.includes(s)}
                  onClick={() => setTires({ standards: toggle(filters.tires.standards, s) })}
                  tone="border-info bg-info/15 text-info"
                >
                  {s}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tipo de uso</span>
            <div className="flex flex-wrap gap-1.5">
              {TIRE_FILTER_OPTIONS.usages.map((u) => (
                <Chip
                  key={u}
                  active={filters.tires.usages.includes(u)}
                  onClick={() => setTires({ usages: toggle(filters.tires.usages, u) })}
                  tone="border-success bg-success/15 text-success"
                >
                  {u}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
