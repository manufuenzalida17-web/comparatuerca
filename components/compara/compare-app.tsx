'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/compara/site-header'
import { HeroSearch } from '@/components/compara/hero-search'
import { StoreDirectory } from '@/components/compara/store-directory'
import { SiteFooter } from '@/components/compara/site-footer'
import type { Service } from '@/lib/data/real-stores'
import type { GroupId, Vehicle } from '@/lib/types'

// Palabras que llevan a cada tipo de local; si nada calza se muestran todos
const KEYWORDS: [RegExp, Service][] = [
  [/detail|cer[aá]mic|pulido|lavado/i, 'Detailing'],
  [/audio|radio|parlante|subwoofer/i, 'Audio'],
  [/luz|luces|led|foco|neblinero/i, 'Luces'],
  [/neum[aá]tico|llanta/i, 'Neumáticos'],
  [/accesorio/i, 'Accesorios'],
  [/mecanica|carroceria|repuesto|filtro|freno|pastilla|embrague|buj[ií]a|bater[ií]a|amortiguador|correa/i, 'Repuestos'],
]
const toService = (text: string) => KEYWORDS.find(([re]) => re.test(text))?.[1] ?? null

export function CompareApp() {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [query, setQuery] = useState('')
  const [service, setService] = useState<Service | null>(null)
  const [group, setGroup] = useState<GroupId | null>(null)

  const show = (next: Service | null) => {
    setService(next)
    requestAnimationFrame(() => document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <>
      <SiteHeader locationLabel="Todo Chile" />
      <main>
        <HeroSearch
          vehicle={vehicle}
          onVehicleChange={setVehicle}
          onSearch={(value) => {
            setQuery(value.trim())
            show(toService(value))
          }}
          group={group}
          onGroupChange={(g) => {
            setGroup(g)
            if (g) show(toService(g))
          }}
        />
        <StoreDirectory service={service} onService={setService} vehicle={vehicle} query={query} />
      </main>
      <SiteFooter />
    </>
  )
}
