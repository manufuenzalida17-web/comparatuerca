import { Cog } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Cog className="size-5 text-primary" aria-hidden="true" />
          <span className="font-display text-xl font-bold uppercase tracking-wide">
            Compara<span className="text-primary">Tuerca</span>
          </span>
        </div>
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
          Cotiza directamente con cada local: los precios mostrados vienen del sitio de cada tienda y pueden cambiar; confírmalos antes de comprar. La búsqueda por patente usa datos de ejemplo.
        </p>
        <div className="flex h-1.5 w-24 overflow-hidden rounded-full" aria-hidden="true">
          <span className="flex-1 bg-primary" />
          <span className="flex-1 bg-deal" />
          <span className="flex-1 bg-info" />
        </div>
      </div>
    </footer>
  )
}
