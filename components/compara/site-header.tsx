import { Cog, MapPin } from 'lucide-react'

export function SiteHeader({ locationLabel }: { locationLabel: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <a href="#" className="flex items-center gap-2" aria-label="Compara Tuerca, inicio">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Cog className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide">
            Compara<span className="text-primary">Tuerca</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#categorias" className="transition-colors hover:text-foreground">
            Categorías
          </a>
          <a href="#ofertas" className="transition-colors hover:text-foreground">
            Ofertas
          </a>
          <a href="#resultados" className="transition-colors hover:text-foreground">
            Comparar
          </a>
        </nav>
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-info" aria-hidden="true" />
          <span className="max-w-36 truncate">{locationLabel}</span>
        </div>
      </div>
    </header>
  )
}
