'use client'

import { LocateFixed, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FieldSelect } from '@/components/compara/field-select'
import { REGIONS } from '@/lib/data/locations'
import type { Availability, Filters, PartType, SortOption } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FiltersPanelProps {
  filters: Filters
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

export function FiltersPanel({ filters, onChange, onLocate, locating, locationMessage }: FiltersPanelProps) {
  const comunas = REGIONS.find((r) => r.name === filters.region)?.comunas ?? []
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch })

  return (
    <aside aria-label="Filtros" className="flex flex-col gap-6 rounded-xl border border-border bg-card p-5 lg:sticky lg:top-20">
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-lg font-bold uppercase tracking-wide">Ubicación</h3>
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
        <h3 className="font-display text-lg font-bold uppercase tracking-wide">Tipo de repuesto</h3>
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
        <h3 className="font-display text-lg font-bold uppercase tracking-wide">Disponibilidad</h3>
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
    </aside>
  )
}
