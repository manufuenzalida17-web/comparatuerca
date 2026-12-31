'use client'

import { useEffect, useState } from 'react'

// El robot actualiza este archivo en GitHub, así la página ve precios nuevos sin volver a publicarse
const URL = 'https://raw.githubusercontent.com/manufuenzalida17-web/comparatuerca/main/public/precios.json'
const MAX_AGE = 48 * 60 * 60 * 1000 // no mostrar precios con más de 48 h

interface Item { tienda: string; nombre: string; medida: string; precio: number; url: string; actualizado: string }
interface Data { tiendas: Record<string, { actualizado: string; productos: Omit<Item, 'actualizado'>[] }> }

export function TirePrices({ measure }: { measure: string }) {
  const [items, setItems] = useState<Item[] | null>(null)

  useEffect(() => {
    fetch(URL, { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: Data) =>
        setItems(
          Object.values(data.tiendas)
            .filter((t) => Date.now() - Date.parse(t.actualizado) < MAX_AGE)
            .flatMap((t) => t.productos.map((p) => ({ ...p, actualizado: t.actualizado }))),
        ),
      )
      .catch(() => setItems([]))
  }, [])

  const found = (items ?? []).filter((i) => i.medida === measure).sort((a, b) => a.precio - b.precio)

  return (
    <div className="mb-4 rounded-xl border border-border bg-card p-4">
      <h3 className="font-semibold">Precios publicados {measure}</h3>
      {items === null ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : found.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sin precios recientes para esta medida. Cotiza con los locales.</p>
      ) : (
        <ul className="divide-y divide-border">
          {found.map((i) => (
            <li key={i.url} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <div className="min-w-0 flex-1">
                <a href={i.url} target="_blank" rel="noreferrer" className="break-words text-sm underline underline-offset-4">{i.nombre}</a>
                <p className="text-xs text-muted-foreground">
                  {i.tienda} · {new Date(i.actualizado).toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' })}
                </p>
              </div>
              <strong>${i.precio.toLocaleString('es-CL')}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
